import React, { useEffect, useState } from 'react';
import {
  CreditCard,
  Landmark,
  CalendarClock,
  Award,
  CheckCircle2,
  AlertCircle,
  Lock,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { formatNaira, NIGERIA_STATES } from '../data/storeDefaults';
import { AppRoute } from '../components/Navbar';
import { InstalmentSchedule, PaymentMethod, SavedAddress } from '../types';

async function readApiResponse<T = Record<string, unknown>>(response: Response): Promise<T> {
  const raw = await response.text();
  try {
    return (raw ? JSON.parse(raw) : {}) as T;
  } catch {
    const hint = raw.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 180);
    throw new Error(`The payment service returned an invalid response (HTTP ${response.status}). ${hint || 'Please retry after the latest deployment is ready.'}`);
  }
}

interface CheckoutPageProps {
  navigate: (r: AppRoute) => void;
  onOpenAuthModal: () => void;
}

export function CheckoutPage({ navigate, onOpenAuthModal }: CheckoutPageProps) {
  const { cart, cartSubtotal, settings, gatewayConfig, clearCart, showToast } = useStore();
  const { user, profile, getIdToken } = useAuth();

  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);
  const [customerName, setCustomerName] = useState(profile?.name || user?.displayName || '');
  const [customerEmail, setCustomerEmail] = useState(profile?.email || user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(profile?.phone || '');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [stateName, setStateName] = useState('FCT Abuja');
  const [city, setCity] = useState('Abuja');
  const [lga, setLga] = useState('Abuja Municipal (AMAC)');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [selectedZoneId, setSelectedZoneId] = useState(
    settings.deliveryZones[0]?.id || 'abuja_central'
  );

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('paystack');
  const [depositPercent, setDepositPercent] = useState<number>(30);
  const [schedule, setSchedule] = useState<InstalmentSchedule>('monthly');
  const [instalmentCount, setInstalmentCount] = useState<number>(3);
  const [bankTransferRef, setBankTransferRef] = useState('');
  const [pssDepositGateway, setPssDepositGateway] = useState<'paystack' | 'bank_transfer'>(
    'paystack'
  );

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    orderNumber: string;
    paymentMethod: PaymentMethod;
    paymentStatus: string;
    total: number;
    amountDueNow: number;
    reference: string;
    releaseBlocked: boolean;
  } | null>(null);

  useEffect(() => {
    if (profile || user) {
      setCustomerName((prev) => prev || profile?.name || user?.displayName || '');
      setCustomerEmail((prev) => prev || profile?.email || user?.email || '');
      setCustomerPhone((prev) => prev || profile?.phone || '');
    }
  }, [profile, user]);

  useEffect(() => {
    if (!user) return;
    getDocs(query(collection(db, `users/${user.uid}/addresses`), limit(10)))
      .then((snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SavedAddress, 'id'>) }));
        setSavedAddresses(list);
      })
      .catch(() => {});
  }, [user?.uid]);

  // Handle gateway callback query parameters (?checkout_callback=paystack|credably&orderId=...&reference=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cbGateway = params.get('checkout_callback');
    const cbOrderId = params.get('orderId');
    const cbReference = params.get('reference') || params.get('trxref');
    if (!cbGateway || !cbOrderId || !cbReference || !user) return;

    (async () => {
      setSubmitting(true);
      setErrorMsg(null);
      try {
        const token = await getIdToken();
        if (!token) throw new Error('Please sign in to complete payment verification.');
        if (cbGateway === 'credably') {
          // A Credably redirect is not proof of approval or payment.
          window.history.replaceState({}, '', '/checkout');
          setErrorMsg('Credably has returned you to the showroom. Your financing application remains pending until Credably confirms its status. Please contact the showroom if you need an update.');
          return;
        }
        const endpoint = '/api/payments/paystack/verify';

        const resp = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ reference: cbReference, orderId: cbOrderId }),
        });
        const data = await readApiResponse<{error?:string;verified?:boolean;receipt?:string;amount?:number;authorizationUrl?:string;reference?:string;checkoutUrl?:string;providerMessage?:string;status?:string}>(resp);
        if (!resp.ok || !data.verified) {
          throw new Error(data.error || 'Payment verification failed.');
        }

        await updateDoc(doc(db, 'orders', cbOrderId), {
          paymentStatus: 'paid',
          orderStatus: 'confirmed',
          paymentReference: cbReference,
          verificationReceipt: data.receipt,
          deliveryReleaseBlocked: false,
          updatedAt: serverTimestamp(),
        });

        clearCart();
        showToast('Payment verified! Your order is confirmed.');
        window.history.replaceState({}, '', '/checkout');
        setConfirmedOrder({
          orderId: cbOrderId,
          orderNumber: cbOrderId.slice(0, 12).toUpperCase(),
          paymentMethod: 'paystack',
          paymentStatus: 'paid',
          total: data.amount,
          amountDueNow: data.amount,
          reference: cbReference,
          releaseBlocked: false,
        });
      } catch (err: unknown) {
        setErrorMsg(err instanceof Error ? err.message : 'Unable to verify payment callback.');
      } finally {
        setSubmitting(false);
      }
    })();
  }, [user?.uid]);

  const activeZone =
    settings.deliveryZones.find((z) => z.id === selectedZoneId) || settings.deliveryZones[0];
  const deliveryFee = activeZone ? activeZone.fee : 0;
  const orderTotal = cartSubtotal + deliveryFee;

  const validDepositPercent = Math.max(30, Math.min(90, depositPercent));
  const initialDeposit = Math.ceil((orderTotal * validDepositPercent) / 100);
  const remainingBalance = Math.max(0, orderTotal - initialDeposit);
  const perInstalment = Math.ceil(remainingBalance / Math.max(1, instalmentCount));

  const applySavedAddress = (addr: SavedAddress) => {
    setCustomerName(addr.recipientName);
    setCustomerPhone(addr.phone);
    setDeliveryAddress(addr.street);
    setCity(addr.city);
    setLga(addr.lga);
    setStateName(addr.state);
    if (addr.instructions) setDeliveryInstructions(addr.instructions);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!user) {
      onOpenAuthModal();
      return;
    }
    if (cart.length === 0) {
      setErrorMsg('Your cart is empty.');
      return;
    }
    if (paymentMethod === 'paysmallsmall' && depositPercent < 30) {
      setErrorMsg('PaySmallSmall requires a minimum initial deposit of 30%.');
      return;
    }
    if (
      (paymentMethod === 'bank_transfer' ||
        (paymentMethod === 'paysmallsmall' && pssDepositGateway === 'bank_transfer')) &&
      bankTransferRef.trim().length < 4
    ) {
      setErrorMsg('Please enter your bank transfer sender name or transaction reference.');
      return;
    }

    setSubmitting(true);
    const orderNumber = `TSA-${Date.now().toString().slice(-6)}`;
    const orderId = `ord_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    try {
      const token = await getIdToken();
      if (!token) throw new Error('Authentication session expired. Please sign in again.');

      const itemsSnapshot = cart.map((c) => ({
        productId: c.product.id,
        name: c.product.name.slice(0, 200),
        sku: c.product.sku,
        price: c.product.price,
        quantity: c.quantity,
        image: c.product.images[0] || '',
      }));

      // 1. Create the order document locked (deliveryReleaseBlocked: true) until verified
      const initialPaymentStatus =
        paymentMethod === 'bank_transfer' ||
        (paymentMethod === 'paysmallsmall' && pssDepositGateway === 'bank_transfer')
          ? 'awaiting_verification'
          : 'pending';

      const orderPayload = {
        orderNumber,
        userId: user.uid,
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        deliveryAddress: deliveryAddress.trim(),
        state: stateName,
        city: city.trim(),
        lga: lga.trim(),
        deliveryInstructions: deliveryInstructions.trim(),
        items: itemsSnapshot,
        subtotal: cartSubtotal,
        deliveryFee,
        total: orderTotal,
        paymentMethod,
        paymentStatus: initialPaymentStatus,
        orderStatus: 'pending',
        paymentReference: bankTransferRef.trim() || orderNumber,
        deliveryReleaseBlocked: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'orders', orderId), orderPayload);
      } catch (fsErr) {
        handleFirestoreError(fsErr, OperationType.CREATE, `orders/${orderId}`);
      }

      // 2. Branch by Payment Method
      if (paymentMethod === 'bank_transfer') {
        await addDoc(collection(db, 'transactions'), {
          orderId,
          userId: user.uid,
          customerEmail: customerEmail.trim(),
          gateway: 'bank_transfer',
          reference: bankTransferRef.trim(),
          amount: orderTotal,
          status: 'pending',
          verifiedByServer: false,
          gatewayPayloadSummary: `Bank Transfer submitted by ${customerName.trim()}`,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        clearCart();
        setConfirmedOrder({
          orderId,
          orderNumber,
          paymentMethod: 'bank_transfer',
          paymentStatus: 'awaiting_verification',
          total: orderTotal,
          amountDueNow: orderTotal,
          reference: bankTransferRef.trim(),
          releaseBlocked: true,
        });
        return;
      }

      if (paymentMethod === 'paystack') {
        const resp = await fetch('/api/payments/paystack/initialize', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            email: customerEmail.trim(),
            amountNgn: orderTotal,
            orderId,
            purpose: 'full_order',
          }),
        });
        const data = await readApiResponse<{error?:string;verified?:boolean;receipt?:string;amount?:number;authorizationUrl?:string;reference?:string;checkoutUrl?:string;providerMessage?:string;status?:string}>(resp);
        if (!resp.ok) {
          throw new Error(data.error || 'Paystack initialization failed.');
        }

        await addDoc(collection(db, 'transactions'), {
          orderId,
          userId: user.uid,
          customerEmail: customerEmail.trim(),
          gateway: 'paystack',
          reference: data.reference,
          amount: orderTotal,
          status: 'pending',
          verifiedByServer: false,
          gatewayPayloadSummary: 'Redirected to Paystack Checkout',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        window.location.href = data.authorizationUrl;
        return;
      }

      if (paymentMethod === 'credably') {
        if (itemsSnapshot.length !== 1 || Number(itemsSnapshot[0].quantity) !== 1) {
          throw new Error('Credably applications currently support one product and one unit per application. Please adjust your cart or choose another payment method.');
        }
        const credablyItem = itemsSnapshot[0];
        const resp = await fetch('/api/credably/apply', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            applicationNumber: orderNumber,
            customerName: customerName.trim(),
            customerEmail: customerEmail.trim(),
            customerPhone: customerPhone.trim(),
            items: [{
              productId: credablyItem.productId,
              name: credablyItem.name,
              quantity: credablyItem.quantity,
              unitPriceNgn: credablyItem.price,
              category: 'ELECTRONICS',
              brand: 'Thermocool',
            }],
          }),
        });
        const data = await readApiResponse<{error?:string;verified?:boolean;receipt?:string;amount?:number;authorizationUrl?:string;reference?:string;checkoutUrl?:string;providerMessage?:string;status?:string}>(resp);
        if (!resp.ok) {
          throw new Error(data.error || 'Credably BNPL initialization failed.');
        }

        await addDoc(collection(db, 'transactions'), {
          orderId,
          userId: user.uid,
          customerEmail: customerEmail.trim(),
          gateway: 'credably',
          reference: data.reference || '',
          amount: credablyItem.price,
          status: 'pending',
          verifiedByServer: false,
          gatewayPayloadSummary: String(data.providerMessage || data.status || 'Credably application submitted'),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        if (data.checkoutUrl) {
          window.location.href = data.checkoutUrl;
          return;
        }
        setErrorMsg(data.providerMessage || 'Credably received the application but has not returned a checkout link yet. The order remains pending.');
        setSubmitting(false);
        return;
      }

      if (paymentMethod === 'paysmallsmall') {
        // Server calculation check
        const calcResp = await fetch('/api/payments/paysmallsmall/calculate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            totalAmount: orderTotal,
            depositPercent: validDepositPercent,
            schedule,
            instalmentCount,
          }),
        });
        const calc = await readApiResponse<{error?:string;initialDeposit:number;instalmentAmount:number;nextDueDate:string}>(calcResp);
        if (!calcResp.ok) throw new Error(calc.error || 'Invalid PaySmallSmall terms.');

        const planId = `pss_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        await setDoc(doc(db, 'paySmallSmallPlans', planId), {
          orderId,
          orderNumber,
          userId: user.uid,
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          totalAmount: orderTotal,
          initialDeposit: calc.initialDeposit,
          amountPaid: 0,
          outstandingBalance: orderTotal,
          schedule,
          instalmentCount,
          instalmentAmount: calc.instalmentAmount,
          status: 'pending_deposit',
          releaseEligible: false,
          nextDueDate: calc.nextDueDate,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        if (pssDepositGateway === 'bank_transfer') {
          await addDoc(collection(db, `paySmallSmallPlans/${planId}/payments`), {
            planId,
            userId: user.uid,
            amount: calc.initialDeposit,
            gateway: 'bank_transfer',
            reference: bankTransferRef.trim(),
            status: 'pending',
            createdAt: serverTimestamp(),
          });
          await addDoc(collection(db, 'transactions'), {
            orderId,
            planId,
            userId: user.uid,
            customerEmail: customerEmail.trim(),
            gateway: 'paysmallsmall',
            reference: bankTransferRef.trim(),
            amount: calc.initialDeposit,
            status: 'pending',
            verifiedByServer: false,
            gatewayPayloadSummary: `PaySmallSmall ${validDepositPercent}% deposit via Bank Transfer`,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          clearCart();
          setConfirmedOrder({
            orderId,
            orderNumber,
            paymentMethod: 'paysmallsmall',
            paymentStatus: 'awaiting_verification',
            total: orderTotal,
            amountDueNow: calc.initialDeposit,
            reference: bankTransferRef.trim(),
            releaseBlocked: true,
          });
          return;
        } else {
          const resp = await fetch('/api/payments/paystack/initialize', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              email: customerEmail.trim(),
              amountNgn: calc.initialDeposit,
              orderId,
              planId,
              purpose: 'paysmallsmall_deposit',
            }),
          });
          const data = await readApiResponse<{error?:string;verified?:boolean;receipt?:string;amount?:number;authorizationUrl?:string;reference?:string;checkoutUrl?:string;providerMessage?:string;status?:string}>(resp);
          if (!resp.ok) throw new Error(data.error || 'Paystack initialization failed for deposit.');

          await addDoc(collection(db, 'transactions'), {
            orderId,
            planId,
            userId: user.uid,
            customerEmail: customerEmail.trim(),
            gateway: 'paysmallsmall',
            reference: data.reference,
            amount: calc.initialDeposit,
            status: 'pending',
            verifiedByServer: false,
            gatewayPayloadSummary: `PaySmallSmall ${validDepositPercent}% deposit via Paystack`,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          window.location.href = data.authorizationUrl;
        }
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Checkout error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="w-8 h-8 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider">Order Recorded</p>
              <h1 className="font-display text-2xl font-bold text-slate-900">
                Order #{confirmedOrder.orderNumber}
              </h1>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-slate-500">Payment Method</p>
              <p className="font-semibold text-slate-900 capitalize">
                {confirmedOrder.paymentMethod.replace('_', ' ')}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Payment Status</p>
              <p className="font-semibold text-slate-900 capitalize">
                {confirmedOrder.paymentStatus.replace('_', ' ')}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Order Total</p>
              <p className="font-bold text-slate-900 tabular-nums">
                {formatNaira(confirmedOrder.total)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Reference</p>
              <p className="font-mono text-xs text-slate-900 break-all">
                {confirmedOrder.reference}
              </p>
            </div>
          </div>

          {confirmedOrder.releaseBlocked && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
              <Lock className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold mb-0.5">Delivery & Collection Hold Active</p>
                <p>
                  Items remain securely reserved and will NOT be released, collected, or delivered until 100% payment is verified by our Abuja showroom finance team.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                navigate({
                  page: 'account',
                  tab: confirmedOrder.paymentMethod === 'paysmallsmall' ? 'paysmallsmall' : 'orders',
                })
              }
              className="px-5 py-3 bg-[#0F172A] text-white text-sm font-semibold rounded-xl hover:bg-[#004A99] transition-colors"
            >
              View in My Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="px-5 py-3 border border-slate-200 text-slate-800 text-sm font-semibold rounded-xl hover:border-slate-900"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <button
        type="button"
        onClick={() => navigate({ page: 'shop' })}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#004A99] mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Showroom</span>
      </button>

      <h1 className="font-display text-3xl font-bold text-slate-900 mb-8">Secure Checkout</h1>

      {!user && (
        <div className="mb-6 p-4 bg-white border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-slate-700">
            Sign in to link your order, track delivery, and manage PaySmallSmall instalments.
          </p>
          <button
            type="button"
            onClick={onOpenAuthModal}
            className="px-4 py-2 bg-[#004A99] text-white text-xs font-semibold rounded-lg shrink-0"
          >
            Sign In / Register
          </button>
        </div>
      )}

      {cart.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
          <p className="font-display text-lg font-semibold text-slate-900 mb-2">
            Your shopping cart is empty
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="px-5 py-2.5 bg-[#0F172A] text-white text-sm font-semibold rounded-xl hover:bg-[#004A99]"
          >
            Browse Appliances
          </button>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Customer & Delivery + Payment Method */}
          <div className="lg:col-span-7 space-y-6">
            {/* Saved Addresses Quick Pick */}
            {savedAddresses.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Use Saved Delivery Address
                </p>
                <div className="flex flex-wrap gap-2">
                  {savedAddresses.map((addr) => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => applySavedAddress(addr)}
                      className="px-3.5 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-900 text-left"
                    >
                      <span className="font-semibold text-slate-900 block">{addr.label}</span>
                      <span className="text-slate-500">
                        {addr.city}, {addr.state}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customer & Delivery Details */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900">
                1. Customer & Delivery Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full recipient name"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="0803 000 0000"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Street / Estate Delivery Address *
                </label>
                <input
                  type="text"
                  required
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="House number, street name, estate or landmark"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">State *</label>
                  <select
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-slate-900"
                  >
                    {NIGERIA_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Abuja"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">LGA *</label>
                  <input
                    type="text"
                    required
                    value={lga}
                    onChange={(e) => setLga(e.target.value)}
                    placeholder="AMAC / Bwari / Ikeja"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Delivery Zone & Rate *
                </label>
                <div className="space-y-2">
                  {settings.deliveryZones.map((zone) => (
                    <label
                      key={zone.id}
                      className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                        selectedZoneId === zone.id
                          ? 'border-slate-900 bg-slate-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="deliveryZone"
                          checked={selectedZoneId === zone.id}
                          onChange={() => setSelectedZoneId(zone.id)}
                          className="accent-[#004A99]"
                        />
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-slate-900">{zone.label}</p>
                          <p className="text-[11px] text-slate-500">{zone.etaDays}</p>
                        </div>
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-slate-900 tabular-nums shrink-0">
                        {zone.fee === 0 ? 'Free' : formatNaira(zone.fee)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Delivery Instructions (Optional)
                </label>
                <textarea
                  rows={2}
                  value={deliveryInstructions}
                  onChange={(e) => setDeliveryInstructions(e.target.value)}
                  placeholder="Gate security code, preferred time window, floor access..."
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900">2. Payment Method</h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('paystack')}
                  className={`p-2 sm:p-4 rounded-xl border text-left transition-all ${
                    paymentMethod === 'paystack'
                      ? 'border-[#004A99] bg-blue-50/50'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <CreditCard className="w-5 h-5 text-[#004A99]" />
                    <span className="text-[11px] font-semibold text-slate-500">
                      {gatewayConfig.paystackConfigured ? 'Live' : 'Env Setup Required'}
                    </span>
                  </div>
                  <p className="font-display text-xs sm:text-sm font-bold text-slate-900">Paystack</p>
                  <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">
                    Debit Cards, Bank App, Transfer & USSD
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank_transfer')}
                  className={`p-2 sm:p-4 rounded-xl border text-left transition-all ${
                    paymentMethod === 'bank_transfer'
                      ? 'border-[#004A99] bg-blue-50/50'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <Landmark className="w-5 h-5 text-[#004A99]" />
                    <span className="text-[11px] font-semibold text-emerald-700">Ready</span>
                  </div>
                  <p className="font-display text-sm font-bold text-slate-900">
                    Direct Bank Transfer
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Transfer to Showroom corporate account
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('credably')}
                  className={`p-2 sm:p-4 rounded-xl border text-left transition-all ${
                    paymentMethod === 'credably'
                      ? 'border-[#004A99] bg-blue-50/50'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <Award className="w-5 h-5 text-[#004A99]" />
                    <span className="text-[11px] font-semibold text-slate-500">
                      {gatewayConfig.credablyConfigured ? 'Live BNPL' : 'Merchant API Setup'}
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-slate-900">
                    Credably (Buy Now, Pay Later)
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Instant credit approval & monthly split
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('paysmallsmall')}
                  className={`p-2 sm:p-4 rounded-xl border text-left transition-all ${
                    paymentMethod === 'paysmallsmall'
                      ? 'border-[#004A99] bg-blue-50/50'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <CalendarClock className="w-5 h-5 text-[#004A99]" />
                    <span className="text-[11px] font-semibold text-emerald-700">30% Min. Deposit</span>
                  </div>
                  <p className="font-display text-sm font-bold text-slate-900">
                    PaySmallSmall Instalments
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Pay daily, weekly, or monthly before delivery
                  </p>
                </button>
              </div>

              {/* Paystack Status Notice */}
              {paymentMethod === 'paystack' && !gatewayConfig.paystackConfigured && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                  <p className="font-semibold">Paystack API Credentials Required for Live Charges</p>
                  <p>
                    Set <code className="font-mono">PAYSTACK_SECRET_KEY</code> and{' '}
                    <code className="font-mono">VITE_PAYSTACK_PUBLIC_KEY</code> in environment secrets to enable live Paystack checkout redirection and verification.
                  </p>
                </div>
              )}

              {/* Credably Status Notice */}
              {paymentMethod === 'credably' && !gatewayConfig.credablyConfigured && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                  <p className="font-semibold">Credably Merchant Credentials Required</p>
                  <p>
                    Set <code className="font-mono">CREDIBLY_API_KEY</code> and{' '}
                    <code className="font-mono">CREDIBLY_BASE_URL</code> in Vercel Production to enable Credably's customer and installment application flow.
                  </p>
                </div>
              )}

              {/* Direct Bank Transfer Details */}
              {(paymentMethod === 'bank_transfer' ||
                (paymentMethod === 'paysmallsmall' && pssDepositGateway === 'bank_transfer')) && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Corporate Bank Transfer Details
                  </p>
                  {settings.bankAccounts.map((acct, i) => (
                    <div key={i} className="text-xs text-slate-700 space-y-0.5">
                      <p className="font-semibold text-slate-900">{acct.bankName}</p>
                      <p>Account Name: {acct.accountName}</p>
                      <p className="font-mono font-bold text-slate-900">
                        Account No: {acct.accountNumber}
                      </p>
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Transfer Reference / Sender Account Name *
                    </label>
                    <input
                      type="text"
                      value={bankTransferRef}
                      onChange={(e) => setBankTransferRef(e.target.value)}
                      placeholder="e.g. Chinedu Okafor - NIP Ref 20261209..."
                      className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                    />
                  </div>
                </div>
              )}

              {/* PaySmallSmall Configuration */}
              {paymentMethod === 'paysmallsmall' && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      Initial Deposit Percentage (Min. 30%)
                    </span>
                    <span className="text-sm font-bold text-[#004A99] tabular-nums">
                      {validDepositPercent}% ({formatNaira(initialDeposit)})
                    </span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={90}
                    step={5}
                    value={validDepositPercent}
                    onChange={(e) => setDepositPercent(Number(e.target.value))}
                    className="w-full accent-[#004A99]"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Payment Schedule
                      </label>
                      <select
                        value={schedule}
                        onChange={(e) => setSchedule(e.target.value as InstalmentSchedule)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      >
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Remaining Instalments
                      </label>
                      <select
                        value={instalmentCount}
                        onChange={(e) => setInstalmentCount(Number(e.target.value))}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      >
                        {[2, 3, 4, 6, 8, 12].map((n) => (
                          <option key={n} value={n}>
                            {n} instalments (~{formatNaira(Math.ceil(remainingBalance / n))} each)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      How will you pay today’s {validDepositPercent}% deposit?
                    </label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setPssDepositGateway('paystack')}
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border ${
                          pssDepositGateway === 'paystack'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Paystack ({formatNaira(initialDeposit)})
                      </button>
                      <button
                        type="button"
                        onClick={() => setPssDepositGateway('bank_transfer')}
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border ${
                          pssDepositGateway === 'bank_transfer'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Bank Transfer
                      </button>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <Lock className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      Important: Under PaySmallSmall, products will NOT be released, collected, or delivered until 100% of {formatNaira(orderTotal)} is verified.
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
            <h2 className="font-display text-lg font-bold text-slate-900">Order Summary</h2>

            <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto pr-1">
              {cart.map(({ product, quantity }) => (
                <div key={product.id} className="py-3 flex items-center gap-3">
                  <img
                    src={product.images[0] || '/migrated/brand/logo-dark.png'}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 object-contain bg-white border border-slate-200 rounded-lg p-1 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-900 line-clamp-2">{product.name}</p>
                    <p className="text-[11px] text-slate-500 tabular-nums">Qty: {quantity}</p>
                  </div>
                  <span className="text-xs font-bold text-slate-900 tabular-nums shrink-0">
                    {formatNaira(product.price * quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium">{formatNaira(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery ({activeZone?.label.split('(')[0].trim()})</span>
                <span className="tabular-nums font-medium">
                  {deliveryFee === 0 ? 'Free' : formatNaira(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t border-slate-100">
                <span>Order Total</span>
                <span className="tabular-nums">{formatNaira(orderTotal)}</span>
              </div>
              {paymentMethod === 'paysmallsmall' && (
                <div className="flex justify-between text-sm font-semibold text-[#004A99] pt-1">
                  <span>Initial Deposit Due Now ({validDepositPercent}%)</span>
                  <span className="tabular-nums">{formatNaira(initialDeposit)}</span>
                </div>
              )}
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-6 bg-[#004A99] text-white text-sm font-semibold rounded-xl hover:bg-[#003875] disabled:opacity-50 transition-colors"
            >
              {submitting
                ? 'Processing...'
                : paymentMethod === 'paystack'
                ? `Pay ${formatNaira(orderTotal)} with Paystack`
                : paymentMethod === 'credably'
                ? `Continue to Credably BNPL (${formatNaira(orderTotal)})`
                : paymentMethod === 'paysmallsmall'
                ? `Start PaySmallSmall (${formatNaira(initialDeposit)} Deposit)`
                : `Submit Bank Transfer Order (${formatNaira(orderTotal)})`}
            </button>

            <div className="flex items-center gap-2 text-xs text-slate-500 justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Server-verified transactions · Duplicate payment protection</span>
            </div>
          </aside>
        </form>
      )}
    </main>
  );
}

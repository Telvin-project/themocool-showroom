import React, { useEffect, useState } from 'react';
import {
  Package,
  CalendarClock,
  Heart,
  MapPin,
  CreditCard,
  User,
  Lock,
  CheckCircle2,
  Trash2,
  Plus,
  LogOut,
} from 'lucide-react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { formatNaira, NIGERIA_STATES } from '../data/storeDefaults';
import {
  InstalmentPayment,
  Order,
  PaySmallSmallPlan,
  PaymentTransaction,
  SavedAddress,
} from '../types';
import { AppRoute } from '../components/Navbar';
import { ProductCard } from '../components/ProductCard';

interface CustomerDashboardProps {
  initialTab?: 'profile' | 'orders' | 'paysmallsmall' | 'wishlist' | 'addresses' | 'payments';
  navigate: (r: AppRoute) => void;
  onOpenAuthModal: () => void;
}

export function CustomerDashboard({
  initialTab = 'orders',
  navigate,
  onOpenAuthModal,
}: CustomerDashboardProps) {
  const { user, profile, authReady, isAdmin, logout, refreshProfile, getIdToken, sendPasswordReset } =
    useAuth();
  const { products, wishlistIds, showToast } = useStore();

  const [tab, setTab] = useState(initialTab);
  const [orders, setOrders] = useState<Order[]>([]);
  const [plans, setPlans] = useState<PaySmallSmallPlan[]>([]);
  const [planPayments, setPlanPayments] = useState<Record<string, InstalmentPayment[]>>({});
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([]);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [loading, setLoading] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  // Profile edit
  const [editName, setEditName] = useState(profile?.name || '');
  const [editPhone, setEditPhone] = useState(profile?.phone || '');

  // New Address form
  const [addrForm, setAddrForm] = useState({
    label: 'Home',
    recipientName: '',
    phone: '',
    street: '',
    city: 'Abuja',
    lga: 'AMAC',
    state: 'FCT Abuja',
    instructions: '',
  });

  // Instalment top-up state
  const [payingPlanId, setPayingPlanId] = useState<string | null>(null);
  const [instalmentAmountInput, setInstalmentAmountInput] = useState<string>('');
  const [instalmentBankRef, setInstalmentBankRef] = useState<string>('');

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (profile) {
      setEditName(profile.name || '');
      setEditPhone(profile.phone || '');
    }
  }, [profile]);

  const loadCustomerData = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [ordSnap, planSnap, txSnap, addrSnap] = await Promise.all([
        getDocs(
          query(
            collection(db, 'orders'),
            where('userId', '==', user.uid),
            orderBy('createdAt', 'desc'),
            limit(50)
          )
        ),
        getDocs(
          query(
            collection(db, 'paySmallSmallPlans'),
            where('userId', '==', user.uid),
            orderBy('createdAt', 'desc'),
            limit(30)
          )
        ),
        getDocs(
          query(
            collection(db, 'transactions'),
            where('userId', '==', user.uid),
            orderBy('createdAt', 'desc'),
            limit(50)
          )
        ),
        getDocs(query(collection(db, `users/${user.uid}/addresses`), limit(20))),
      ]);

      const loadedOrders = ordSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Order, 'id'>),
      }));
      const loadedPlans = planSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<PaySmallSmallPlan, 'id'>),
      }));
      setOrders(loadedOrders);
      setPlans(loadedPlans);
      setTransactions(
        txSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PaymentTransaction, 'id'>) }))
      );
      setAddresses(
        addrSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SavedAddress, 'id'>) }))
      );

      // Load instalment payment subcollections
      const paymentMap: Record<string, InstalmentPayment[]> = {};
      for (const pl of loadedPlans) {
        const pSnap = await getDocs(
          query(collection(db, `paySmallSmallPlans/${pl.id}/payments`), limit(50))
        );
        paymentMap[pl.id] = pSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<InstalmentPayment, 'id'>),
        }));
      }
      setPlanPayments(paymentMap);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authReady && user) {
      loadCustomerData();
    }
  }, [authReady, user?.uid]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!editName.trim()) {
      showToast('Please enter your full name.');
      return;
    }
    setSavingProfile(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        name: editName.trim(),
        phone: editPhone.trim(),
        updatedAt: serverTimestamp(),
      });
      await refreshProfile();
      showToast('Profile updated successfully.');
    } catch (err) {
      console.error('Unable to save customer profile:', err);
      showToast(err instanceof Error ? err.message : 'Could not save your profile. Please try again.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      await addDoc(collection(db, `users/${user.uid}/addresses`), {
        ...addrForm,
        isDefault: addresses.length === 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setAddrForm({
        label: 'Home',
        recipientName: '',
        phone: '',
        street: '',
        city: 'Abuja',
        lga: 'AMAC',
        state: 'FCT Abuja',
        instructions: '',
      });
      showToast('Address saved');
      await loadCustomerData();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/addresses`);
    }
  };

  const handleDeleteAddress = async (id: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, `users/${user.uid}/addresses`, id));
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      showToast('Address removed');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `users/${user.uid}/addresses/${id}`);
    }
  };

  const handlePayInstalment = async (
    plan: PaySmallSmallPlan,
    gateway: 'paystack' | 'bank_transfer'
  ) => {
    if (!user) return;
    const rawAmt = Number(instalmentAmountInput || plan.instalmentAmount);
    const amount = Math.min(plan.outstandingBalance, Math.max(1000, rawAmt));
    if (amount <= 0) {
      showToast('This plan has no outstanding balance.');
      return;
    }

    if (gateway === 'bank_transfer') {
      if (instalmentBankRef.trim().length < 4) {
        showToast('Enter your bank transfer reference first.');
        return;
      }
      try {
        await addDoc(collection(db, `paySmallSmallPlans/${plan.id}/payments`), {
          planId: plan.id,
          userId: user.uid,
          amount,
          gateway: 'bank_transfer',
          reference: instalmentBankRef.trim(),
          status: 'pending',
          createdAt: serverTimestamp(),
        });
        await addDoc(collection(db, 'transactions'), {
          orderId: plan.orderId,
          planId: plan.id,
          userId: user.uid,
          customerEmail: plan.customerEmail,
          gateway: 'paysmallsmall',
          reference: instalmentBankRef.trim(),
          amount,
          status: 'pending',
          verifiedByServer: false,
          gatewayPayloadSummary: 'PaySmallSmall instalment transfer submitted for verification',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setPayingPlanId(null);
        setInstalmentBankRef('');
        showToast('Instalment transfer submitted for admin verification.');
        await loadCustomerData();
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `paySmallSmallPlans/${plan.id}/payments`);
      }
      return;
    }

    try {
      const token = await getIdToken();
      const resp = await fetch('/api/payments/paystack/initialize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          email: plan.customerEmail,
          amountNgn: amount,
          orderId: plan.orderId,
          planId: plan.id,
          purpose: 'paysmallsmall_instalment',
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        showToast(data.error || 'Paystack initialization failed.');
        return;
      }
      window.location.href = data.authorizationUrl;
    } catch {
      showToast('Unable to start Paystack payment.');
    }
  };

  if (!authReady) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
        Loading your account...
      </main>
    );
  }

  if (!user) {
    return (
      <main className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-4">
          <User className="w-10 h-10 text-[#004A99] mx-auto" />
          <h1 className="font-display text-2xl font-bold text-slate-900">Customer Dashboard</h1>
          <p className="text-sm text-slate-600">
            Sign in to view your orders, track deliveries, manage PaySmallSmall instalments, and save delivery addresses.
          </p>
          <button
            type="button"
            onClick={onOpenAuthModal}
            className="px-6 py-3 bg-[#004A99] text-white text-sm font-semibold rounded-xl hover:bg-[#003875]"
          >
            Sign In / Create Account
          </button>
        </div>
      </main>
    );
  }

  const wishlistProducts = products.filter((p) => wishlistIds.has(p.id));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6 mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#004A99] mb-1">
            Customer Account
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Welcome, {profile?.name || user.displayName || user.email}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => logout()}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-slate-200 rounded-lg text-slate-700 hover:border-slate-900 self-start"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {isAdmin && (
        <div className="mb-5">
          <button
            type="button"
            onClick={() => navigate({ page: 'admin' })}
            className="inline-flex items-center gap-2 rounded-xl bg-[#004A99] px-5 py-3 text-sm font-semibold text-white hover:bg-[#003875]"
          >
            Open Admin Dashboard
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
        {[
          { id: 'orders', label: 'Orders & Tracking', icon: Package },
          { id: 'paysmallsmall', label: 'PaySmallSmall Plans', icon: CalendarClock },
          { id: 'payments', label: 'Payment History', icon: CreditCard },
          { id: 'wishlist', label: `Wishlist (${wishlistProducts.length})`, icon: Heart },
          { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
          { id: 'profile', label: 'Profile & Security', icon: User },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as typeof tab)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              tab === id
                ? 'bg-[#0F172A] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-900'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {loading && <p className="text-sm text-slate-500 mb-4">Syncing records...</p>}

      {/* ORDERS TAB */}
      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <p className="font-display font-semibold text-slate-900 mb-1">No orders yet</p>
              <p className="text-sm text-slate-500 mb-4">
                Start shopping genuine Haier Thermocool appliances.
              </p>
              <button
                type="button"
                onClick={() => navigate({ page: 'shop' })}
                className="px-5 py-2.5 bg-[#004A99] text-white text-xs font-semibold rounded-lg"
              >
                Browse Shop
              </button>
            </div>
          ) : (
            orders.map((ord) => (
              <div key={ord.id} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <p className="font-display font-bold text-slate-900">
                      Order #{ord.orderNumber}
                    </p>
                    <p className="text-xs text-slate-500">
                      {ord.deliveryAddress}, {ord.city}, {ord.state}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-semibold text-slate-700 capitalize">
                      Order: {ord.orderStatus}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="font-semibold text-slate-700 capitalize">
                      Payment: {ord.paymentStatus.replace('_', ' ')}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="font-bold text-slate-900 tabular-nums">
                      {formatNaira(ord.total)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ord.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs">
                      <img
                        src={item.image || '/migrated/brand/logo-dark.png'}
                        alt={item.name}
                        className="w-12 h-12 object-contain border border-slate-100 rounded-lg p-1"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 truncate">{item.name}</p>
                        <p className="text-slate-500 tabular-nums">
                          {item.quantity} × {formatNaira(item.price)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {ord.deliveryReleaseBlocked ? (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>
                      Delivery & collection held until 100% payment verification is complete.
                    </span>
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Cleared for dispatch / showroom collection.</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* PAYSMALLSMALL TAB */}
      {tab === 'paysmallsmall' && (
        <div className="space-y-5">
          {plans.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <p className="font-display font-semibold text-slate-900 mb-1">
                No active PaySmallSmall plans
              </p>
              <p className="text-sm text-slate-500">
                Select PaySmallSmall at checkout with a 30% minimum deposit to pay flexibly.
              </p>
            </div>
          ) : (
            plans.map((pl) => {
              const pct = Math.min(100, Math.round((pl.amountPaid / pl.totalAmount) * 100));
              const history = planPayments[pl.id] || [];
              return (
                <div key={pl.id} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#004A99]">
                        Plan for Order #{pl.orderNumber} · {pl.schedule} schedule
                      </p>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {pl.releaseEligible
                          ? '100% Paid — Cleared for Release'
                          : 'Instalment Plan In Progress'}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500">Outstanding Balance</p>
                      <p className="text-xl font-bold text-slate-900 tabular-nums">
                        {formatNaira(pl.outstandingBalance)}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-600 tabular-nums">
                      <span>Paid: {formatNaira(pl.amountPaid)} ({pct}%)</span>
                      <span>Total: {formatNaira(pl.totalAmount)}</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#004A99] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  {!pl.releaseEligible && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
                      <Lock className="w-4 h-4 shrink-0" />
                      <span>
                        Item release & delivery locked until 100% ({formatNaira(pl.totalAmount)}) is verified. Next due date: {pl.nextDueDate}
                      </span>
                    </div>
                  )}

                  {pl.outstandingBalance > 0 && (
                    <div className="border-t border-slate-100 pt-4">
                      {payingPlanId === pl.id ? (
                        <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-slate-700 mb-1">
                                Amount to Pay (₦)
                              </label>
                              <input
                                type="number"
                                min={1000}
                                max={pl.outstandingBalance}
                                value={instalmentAmountInput}
                                onChange={(e) => setInstalmentAmountInput(e.target.value)}
                                placeholder={String(pl.instalmentAmount)}
                                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-slate-700 mb-1">
                                Bank Transfer Ref (if paying via Transfer)
                              </label>
                              <input
                                type="text"
                                value={instalmentBankRef}
                                onChange={(e) => setInstalmentBankRef(e.target.value)}
                                placeholder="Sender name / NIP reference"
                                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                              />
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => handlePayInstalment(pl, 'paystack')}
                              className="px-4 py-2 bg-[#004A99] text-white text-xs font-semibold rounded-lg"
                            >
                              Pay via Paystack
                            </button>
                            <button
                              type="button"
                              onClick={() => handlePayInstalment(pl, 'bank_transfer')}
                              className="px-4 py-2 bg-[#0F172A] text-white text-xs font-semibold rounded-lg"
                            >
                              Submit Bank Transfer
                            </button>
                            <button
                              type="button"
                              onClick={() => setPayingPlanId(null)}
                              className="px-4 py-2 border border-slate-200 text-xs font-semibold rounded-lg"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setPayingPlanId(pl.id);
                            setInstalmentAmountInput(String(Math.min(pl.outstandingBalance, pl.instalmentAmount || pl.initialDeposit)));
                          }}
                          className="px-4 py-2.5 bg-[#0F172A] text-white text-xs font-semibold rounded-lg hover:bg-[#004A99]"
                        >
                          Make Instalment Payment
                        </button>
                      )}
                    </div>
                  )}

                  {history.length > 0 && (
                    <div className="border-t border-slate-100 pt-4">
                      <p className="text-xs font-semibold text-slate-700 mb-2">Instalment History</p>
                      <div className="space-y-1.5">
                        {history.map((h) => (
                          <div
                            key={h.id}
                            className="flex items-center justify-between text-xs bg-slate-50 px-3 py-2 rounded-lg"
                          >
                            <span className="font-mono text-slate-600">{h.reference}</span>
                            <span className="capitalize text-slate-600">{h.gateway.replace('_', ' ')}</span>
                            <span className="font-semibold capitalize text-slate-800">{h.status}</span>
                            <span className="font-bold text-slate-900 tabular-nums">
                              {formatNaira(h.amount)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* PAYMENT HISTORY TAB */}
      {tab === 'payments' && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          {transactions.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">No payment transactions recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Reference</th>
                    <th className="py-3 px-4 font-semibold">Gateway</th>
                    <th className="py-3 px-4 font-semibold">Amount</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {transactions.map((tx) => (
                    <tr key={tx.id}>
                      <td className="py-3 px-4 font-mono text-slate-900">{tx.reference}</td>
                      <td className="py-3 px-4 capitalize">{tx.gateway.replace('_', ' ')}</td>
                      <td className="py-3 px-4 font-bold tabular-nums">{formatNaira(tx.amount)}</td>
                      <td className="py-3 px-4 capitalize font-semibold">{tx.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* WISHLIST TAB */}
      {tab === 'wishlist' && (
        <div>
          {wishlistProducts.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <p className="text-sm text-slate-500">No saved items in your wishlist yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {wishlistProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onSelect={(slug) => navigate({ page: 'product', slug })}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ADDRESSES TAB */}
      {tab === 'addresses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-3">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white border border-slate-200 rounded-xl p-4 flex items-start justify-between gap-3"
              >
                <div className="text-xs space-y-1">
                  <p className="font-display text-sm font-bold text-slate-900">{addr.label}</p>
                  <p className="font-semibold text-slate-700">
                    {addr.recipientName} · {addr.phone}
                  </p>
                  <p className="text-slate-600">
                    {addr.street}, {addr.city}, {addr.lga}, {addr.state}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteAddress(addr.id)}
                  className="p-2 text-slate-400 hover:text-[#004A99]"
                  aria-label="Delete address"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddAddress}
            className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-3"
          >
            <h3 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#004A99]" /> Add Delivery Address
            </h3>
            <input
              type="text"
              required
              placeholder="Label (Home, Office)"
              value={addrForm.label}
              onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
            />
            <input
              type="text"
              required
              placeholder="Recipient Name"
              value={addrForm.recipientName}
              onChange={(e) => setAddrForm({ ...addrForm, recipientName: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
            />
            <input
              type="tel"
              required
              placeholder="Phone Number"
              value={addrForm.phone}
              onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
            />
            <input
              type="text"
              required
              placeholder="Street Address"
              value={addrForm.street}
              onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder="City"
                value={addrForm.city}
                onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="LGA"
                value={addrForm.lga}
                onChange={(e) => setAddrForm({ ...addrForm, lga: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>
            <select
              value={addrForm.state}
              onChange={(e) => setAddrForm({ ...addrForm, state: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
            >
              {NIGERIA_STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="w-full py-2.5 bg-[#0F172A] text-white text-xs font-semibold rounded-lg hover:bg-[#004A99]"
            >
              Save Address
            </button>
          </form>
        </div>
      )}

      {/* PROFILE TAB */}
      {tab === 'profile' && (
        <div className="max-w-xl bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <h2 className="font-display text-lg font-bold text-slate-900">Profile & Security</h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                disabled
                value={user.email || ''}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Phone Number</label>
              <input
                type="tel"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                placeholder="0803 000 0000"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={savingProfile}
                className="px-5 py-2.5 bg-[#004A99] text-white text-xs font-semibold rounded-lg disabled:opacity-60"
              >
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </button>
              {user.email && (
                <button
                  type="button"
                  onClick={async () => {
                    await sendPasswordReset(user.email!);
                    showToast('Password reset email sent.');
                  }}
                  className="px-4 py-2.5 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg"
                >
                  Send Password Reset Email
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

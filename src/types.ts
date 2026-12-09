export interface Product {
  id: string;
  wcId?: number;
  name: string;
  slug: string;
  sku: string;
  price: number;
  regularPrice: number;
  salePrice?: number | null;
  onSale: boolean;
  category: string;
  categorySlug: string;
  categories: string[];
  shortDescription: string;
  description: string;
  specifications: string[];
  images: string[];
  inStock: boolean;
  stockQuantity: number;
  featured: boolean;
  bestSeller: boolean;
  latestArrival: boolean;
  sourcePermalink?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  role: 'customer' | 'admin';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SavedAddress {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  street: string;
  city: string;
  lga: string;
  state: string;
  instructions?: string;
  isDefault?: boolean;
}

export type PaymentMethod = 'paystack' | 'bank_transfer' | 'credably' | 'paysmallsmall';
export type PaymentStatus = 'pending' | 'awaiting_verification' | 'partial' | 'paid' | 'failed' | 'refunded';
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'dispatched' | 'delivered' | 'cancelled';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  state: string;
  city: string;
  lga: string;
  deliveryInstructions?: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  paymentReference?: string;
  verificationReceipt?: string;
  deliveryReleaseBlocked: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type InstalmentSchedule = 'daily' | 'weekly' | 'monthly';

export interface PaySmallSmallPlan {
  id: string;
  orderId: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  initialDeposit: number;
  amountPaid: number;
  outstandingBalance: number;
  schedule: InstalmentSchedule;
  instalmentCount: number;
  instalmentAmount: number;
  status: 'pending_deposit' | 'active' | 'completed' | 'cancelled';
  releaseEligible: boolean;
  nextDueDate: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface InstalmentPayment {
  id: string;
  planId: string;
  userId: string;
  amount: number;
  gateway: 'paystack' | 'bank_transfer';
  reference: string;
  status: 'pending' | 'verified' | 'rejected';
  createdAt?: unknown;
}

export interface PaymentTransaction {
  id: string;
  orderId: string;
  planId?: string;
  userId: string;
  customerEmail: string;
  gateway: PaymentMethod;
  reference: string;
  amount: number;
  status: 'pending' | 'verified' | 'failed';
  verifiedByServer: boolean;
  gatewayPayloadSummary?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetCategory: string;
  imageUrl: string;
  badgeText?: string;
}

export interface DeliveryZone {
  id: string;
  state: string;
  label: string;
  fee: number;
  etaDays: string;
}

export interface BankAccountInfo {
  bankName: string;
  accountName: string;
  accountNumber: string;
}

export interface SiteSettings {
  whatsappNumber: string;
  whatsappMessage: string;
  showroomAddress: string;
  supportEmail: string;
  supportPhones: string[];
  deliveryZones: DeliveryZone[];
  banners: HeroBanner[];
  featuredProductIds: string[];
  bankAccounts: BankAccountInfo[];
}

export interface PaymentGatewayConfig {
  paystackConfigured: boolean;
  paystackPublicKey: string | null;
  credablyConfigured: boolean;
  credablyApiUrl: string;
  bankTransferConfigured: boolean;
  paySmallSmallConfigured: boolean;
  minimumDepositPercent: number;
}

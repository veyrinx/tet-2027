export const ORDER_STATUSES = [
  "new",
  "confirmed",
  "shipping",
  "completed",
  "cancelled",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "Mới",
  confirmed: "Đã xác nhận",
  shipping: "Đang giao",
  completed: "Hoàn tất",
  cancelled: "Đã huỷ",
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  imageAlt: string;
  tag?: string;
  inStock: boolean;
  sortOrder: number;
};

export type PaymentMethod = "cod" | "transfer";

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  cod: "Thanh toán khi nhận hàng (COD)",
  transfer: "Chuyển khoản ngân hàng",
};

export type StoredOrder = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customer: {
    fullName: string;
    phone: string;
  };
  product: {
    id: string;
    name: string;
    unitPrice: number;
  };
  quantity: number;
  subtotal: number;
  discount: number;
  shippingFee: number;
  couponCode?: string;
  total: number;
  paymentMethod: PaymentMethod;
  address: string;
  note: string;
};

export type NewOrderInput = Omit<
  StoredOrder,
  "id" | "createdAt" | "status"
>;

export type CouponDiscountType = "percent" | "fixed";

export type Coupon = {
  code: string;
  description: string;
  discountType: CouponDiscountType;
  discountValue: number;
  minSubtotal: number;
  active: boolean;
};

export type AdminRole = "owner" | "staff";

export const ADMIN_ROLE_LABELS: Record<AdminRole, string> = {
  owner: "Chủ sở hữu",
  staff: "Nhân viên",
};

export type AdminAccount = {
  username: string;
  name: string;
  role: AdminRole;
  createdAt: string;
};

export type AuditLogEntry = {
  id: string;
  createdAt: string;
  actor: string;
  action: string;
  target: string;
  detail: string;
};

export type BankInfo = {
  name: string;
  accountNo: string;
  accountName: string;
  bin: string;
};

export type LoginAttempt = {
  ip: string;
  username: string;
  createdAt: string;
};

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
  total: number;
  address: string;
  note: string;
};

export type NewOrderInput = Omit<
  StoredOrder,
  "id" | "createdAt" | "status"
>;

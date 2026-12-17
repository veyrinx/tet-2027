import { formatDateTime } from "@/lib/format";
import {
  ORDER_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
  type StoredOrder,
} from "@/lib/store/types";

export function csvCell(value: string | number | undefined | null): string {
  if (value === undefined || value === null) {
    return "";
  }
  const text = String(value);
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function ordersToCsv(orders: StoredOrder[]): string {
  const header = [
    "Mã đơn",
    "Thời gian",
    "Trạng thái",
    "Khách hàng",
    "Số điện thoại",
    "Sản phẩm",
    "Số lượng",
    "Đơn giá",
    "Tạm tính",
    "Giảm giá",
    "Mã giảm giá",
    "Phí giao hàng",
    "Tổng tiền",
    "Thanh toán",
    "Địa chỉ",
    "Ghi chú",
  ];
  const rows = orders.map((order) => [
    order.id,
    formatDateTime(order.createdAt),
    ORDER_STATUS_LABELS[order.status],
    order.customer.fullName,
    order.customer.phone,
    order.product.name,
    order.quantity,
    order.product.unitPrice,
    order.subtotal,
    order.discount,
    order.couponCode ?? "",
    order.shippingFee,
    order.total,
    PAYMENT_METHOD_LABELS[order.paymentMethod],
    order.address,
    order.note,
  ]);
  return [header, ...rows]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n");
}

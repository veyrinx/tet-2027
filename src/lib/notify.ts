import { formatVnd } from "@/lib/format";
import { PAYMENT_METHOD_LABELS, type StoredOrder } from "@/lib/store/types";

async function sendTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) {
    return;
  }
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      disable_web_page_preview: true,
    }),
    signal: AbortSignal.timeout(5000),
  });
}

async function sendWebhook(order: StoredOrder): Promise<void> {
  const url = process.env.ORDER_WEBHOOK_URL?.trim();
  if (!url) {
    return;
  }
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event: "order.created", order }),
    signal: AbortSignal.timeout(5000),
  });
}

export async function notifyNewOrder(order: StoredOrder): Promise<void> {
  const lines = [
    `🧧 Đơn hàng mới ${order.id}`,
    `Khách: ${order.customer.fullName} — ${order.customer.phone}`,
    `Sản phẩm: ${order.product.name} × ${order.quantity}`,
    `Tổng: ${formatVnd(order.total)}`,
    `Thanh toán: ${PAYMENT_METHOD_LABELS[order.paymentMethod]}`,
    `Địa chỉ: ${order.address}`,
    order.note ? `Ghi chú: ${order.note}` : "",
  ].filter(Boolean);

  await Promise.allSettled([
    sendTelegram(lines.join("\n")).catch((error) => {
      console.error("[notify] telegram failed", error);
    }),
    sendWebhook(order).catch((error) => {
      console.error("[notify] webhook failed", error);
    }),
  ]);
}

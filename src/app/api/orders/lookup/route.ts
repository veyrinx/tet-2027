import { NextResponse } from "next/server";
import { consumeRateLimit } from "@/lib/rate-limit";
import { findOrderForTracking } from "@/lib/store/orders";
import { ORDER_STATUS_LABELS } from "@/lib/store/types";

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "local";
  return ip.slice(0, 64);
}

export async function GET(request: Request) {
  const rate = consumeRateLimit(`order-lookup:${getClientKey(request)}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Bạn đã tra cứu quá nhiều lần. Vui lòng thử lại sau." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
    );
  }

  const { searchParams } = new URL(request.url);
  const id = (searchParams.get("id") ?? "").trim();
  const phone = (searchParams.get("phone") ?? "").trim();
  if (!id || !phone) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng nhập mã đơn hàng và số điện thoại." },
      { status: 400 },
    );
  }

  try {
    const order = await findOrderForTracking(id, phone);
    if (!order) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy đơn hàng khớp với thông tin đã nhập." },
        { status: 404 },
      );
    }
    return NextResponse.json({
      ok: true,
      order: {
        id: order.id,
        createdAt: order.createdAt,
        status: order.status,
        statusLabel: ORDER_STATUS_LABELS[order.status],
        customerName: order.customer.fullName,
        productId: order.product.id,
        productName: order.product.name,
        quantity: order.quantity,
        subtotal: order.subtotal,
        discount: order.discount,
        shippingFee: order.shippingFee,
        total: order.total,
        paymentMethod: order.paymentMethod,
        address: order.address,
        note: order.note,
      },
    });
  } catch (error) {
    console.error("[orders] lookup failed", error);
    return NextResponse.json(
      { ok: false, error: "Không thể tra cứu đơn hàng lúc này. Vui lòng thử lại sau." },
      { status: 500 },
    );
  }
}

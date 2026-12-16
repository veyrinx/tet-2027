import { NextResponse } from "next/server";
import { orderSchema } from "@/lib/order-schema";
import { consumeRateLimit } from "@/lib/rate-limit";
import { saveOrder } from "@/lib/store/orders";
import { findProductById } from "@/lib/store/products";

const MAX_BODY_BYTES = 8_000;

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "local";
  return ip.slice(0, 64);
}

function jsonError(
  error: string,
  status: number,
  extra?: Record<string, unknown>,
  headers?: HeadersInit,
) {
  return NextResponse.json({ ok: false, error, ...extra }, { status, headers });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return jsonError("Định dạng yêu cầu không hợp lệ.", 415);
  }

  const rate = consumeRateLimit(getClientKey(request));
  if (!rate.allowed) {
    return jsonError(
      "Bạn đã gửi quá nhiều đơn trong thời gian ngắn. Vui lòng thử lại sau ít phút.",
      429,
      undefined,
      { "Retry-After": String(rate.retryAfterSeconds) },
    );
  }

  let raw: unknown;
  try {
    const bodyText = await request.text();
    if (bodyText.length > MAX_BODY_BYTES) {
      return jsonError("Nội dung yêu cầu quá lớn.", 413);
    }
    raw = JSON.parse(bodyText);
  } catch {
    return jsonError("Dữ liệu gửi lên không hợp lệ.", 400);
  }

  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return jsonError("Dữ liệu gửi lên không hợp lệ.", 400);
  }

  const record = raw as Record<string, unknown>;

  const honeypot = record.website;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return jsonError("Yêu cầu không hợp lệ.", 400);
  }

  const parsed = orderSchema.safeParse(record);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      if (!(field in fieldErrors)) {
        fieldErrors[field] = issue.message;
      }
    }
    return jsonError("Vui lòng kiểm tra lại thông tin đặt hàng.", 400, {
      fieldErrors,
    });
  }

  let product;
  try {
    product = await findProductById(parsed.data.productId);
  } catch (error) {
    console.error("[orders] failed to load product", error);
    return jsonError(
      "Không thể kiểm tra sản phẩm lúc này. Vui lòng thử lại sau.",
      500,
    );
  }

  if (!product) {
    return jsonError(
      "Sản phẩm bạn chọn không tồn tại.",
      400,
      { fieldErrors: { productId: "Vui lòng chọn sản phẩm trong bộ sưu tập." } },
    );
  }

  if (!product.inStock) {
    return jsonError("Sản phẩm bạn chọn đang tạm hết hàng.", 400, {
      fieldErrors: {
        productId:
          "Sản phẩm này đang tạm hết hàng. Vui lòng chọn sản phẩm khác.",
      },
    });
  }

  try {
    const order = await saveOrder({
      customer: {
        fullName: parsed.data.fullName,
        phone: parsed.data.phone,
      },
      product: {
        id: product.id,
        name: product.name,
        unitPrice: product.price,
      },
      quantity: parsed.data.quantity,
      total: product.price * parsed.data.quantity,
      address: parsed.data.address,
      note: parsed.data.note,
    });

    console.info(
      `[orders] created ${order.id} (${order.quantity} x ${product.id})`,
    );

    return NextResponse.json(
      {
        ok: true,
        order: {
          id: order.id,
          productName: product.name,
          quantity: order.quantity,
          total: order.total,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[orders] failed to persist order", error);
    return jsonError(
      "Không thể ghi nhận đơn hàng lúc này. Vui lòng thử lại sau.",
      500,
    );
  }
}

"use server";

import { z } from "zod";
import { revalidatePath, updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { endAdminSession, isAdminAuthenticated, startAdminSession } from "@/lib/admin-auth";
import { verifyAdminPassword } from "@/lib/admin-session";
import type {
  LoginState,
  OrderActionState,
  ProductFormState,
} from "@/lib/admin-action-state";
import { consumeRateLimit } from "@/lib/rate-limit";
import { parseProductFormData } from "@/lib/product-schema";
import {
  createProduct,
  deleteProduct,
  DuplicateProductError,
  setProductStock,
  updateProduct,
} from "@/lib/store/products";
import { deleteOrder, updateOrderStatus } from "@/lib/store/orders";
import { ORDER_STATUSES } from "@/lib/store/types";

const orderStatusSchema = z.enum(ORDER_STATUSES);

async function getRequestIp(): Promise<string> {
  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    headerStore.get("x-real-ip")?.trim() ||
    "local";
  return ip.slice(0, 64);
}

export async function loginAction(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const ip = await getRequestIp();
  const rate = consumeRateLimit(`admin-login:${ip}`);
  if (!rate.allowed) {
    const minutes = Math.max(1, Math.ceil(rate.retryAfterSeconds / 60));
    return {
      error: `Bạn đã thử đăng nhập quá nhiều lần. Vui lòng thử lại sau ${minutes} phút.`,
    };
  }

  const password = formData.get("password");
  if (typeof password !== "string" || password.length === 0) {
    return { error: "Vui lòng nhập mật khẩu quản trị." };
  }

  const result = await verifyAdminPassword(password);
  if (!result.ok) {
    if (result.reason === "unconfigured") {
      return {
        error:
          "Chưa cấu hình ADMIN_PASSWORD cho môi trường production. Hãy đặt biến môi trường này trước khi đăng nhập.",
      };
    }
    return { error: "Mật khẩu không đúng. Vui lòng thử lại." };
  }

  await startAdminSession();
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await endAdminSession();
  redirect("/admin/login");
}

export async function createProductAction(
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  if (!(await isAdminAuthenticated())) {
    return {
      ok: false,
      error: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
    };
  }

  const parsed = parseProductFormData(formData);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Vui lòng kiểm tra lại thông tin sản phẩm.",
      fieldErrors: parsed.fieldErrors,
    };
  }

  try {
    await createProduct(parsed.data);
  } catch (error) {
    if (error instanceof DuplicateProductError) {
      return {
        ok: false,
        fieldErrors: {
          id: "Mã sản phẩm này đã tồn tại. Vui lòng chọn mã khác.",
        },
      };
    }
    console.error("[admin] createProduct failed", error);
    return {
      ok: false,
      error: "Không thể lưu sản phẩm. Vui lòng thử lại.",
    };
  }

  updateTag("products");
  redirect("/admin/san-pham?created=1");
}

export async function updateProductAction(
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  if (!(await isAdminAuthenticated())) {
    return {
      ok: false,
      error: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
    };
  }

  const parsed = parseProductFormData(formData);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Vui lòng kiểm tra lại thông tin sản phẩm.",
      fieldErrors: parsed.fieldErrors,
    };
  }

  let updated = false;
  try {
    updated = await updateProduct(parsed.data);
  } catch (error) {
    console.error("[admin] updateProduct failed", error);
    return {
      ok: false,
      error: "Không thể lưu sản phẩm. Vui lòng thử lại.",
    };
  }

  if (!updated) {
    return {
      ok: false,
      error: "Không tìm thấy sản phẩm cần cập nhật.",
    };
  }

  updateTag("products");
  redirect("/admin/san-pham?updated=1");
}

export async function deleteProductAction(formData: FormData): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const id = String(formData.get("id") ?? "").trim();
  if (!id) {
    redirect("/admin/san-pham?error=1");
  }

  let deleted = false;
  try {
    deleted = await deleteProduct(id);
  } catch (error) {
    console.error("[admin] deleteProduct failed", error);
  }

  if (!deleted) {
    redirect("/admin/san-pham?error=1");
  }

  updateTag("products");
  redirect("/admin/san-pham?deleted=1");
}

export async function toggleProductStockAction(
  formData: FormData,
): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const id = String(formData.get("id") ?? "").trim();
  const next = String(formData.get("next") ?? "") === "true";
  if (!id) {
    return;
  }

  try {
    await setProductStock(id, next);
    updateTag("products");
  } catch (error) {
    console.error("[admin] toggleProductStock failed", error);
  }
}

export async function updateOrderStatusAction(
  _prevState: OrderActionState,
  formData: FormData,
): Promise<OrderActionState> {
  if (!(await isAdminAuthenticated())) {
    return {
      ok: false,
      error: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
    };
  }

  const orderId = String(formData.get("orderId") ?? "").trim();
  const statusParsed = orderStatusSchema.safeParse(formData.get("status"));
  if (!orderId || !statusParsed.success) {
    return { ok: false, error: "Trạng thái đơn hàng không hợp lệ." };
  }

  try {
    const updated = await updateOrderStatus(orderId, statusParsed.data);
    if (!updated) {
      return { ok: false, error: "Không tìm thấy đơn hàng." };
    }
  } catch (error) {
    console.error("[admin] updateOrderStatus failed", error);
    return {
      ok: false,
      error: "Không thể cập nhật đơn hàng. Vui lòng thử lại.",
    };
  }

  revalidatePath("/admin/don-hang");
  revalidatePath("/admin");
  return { ok: true };
}

export async function deleteOrderAction(formData: FormData): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const id = String(formData.get("id") ?? "").trim();
  let deleted = false;

  if (id) {
    try {
      deleted = await deleteOrder(id);
    } catch (error) {
      console.error("[admin] deleteOrder failed", error);
    }
  }

  if (!deleted) {
    redirect("/admin/don-hang?error=1");
  }

  revalidatePath("/admin/don-hang");
  revalidatePath("/admin");
  redirect("/admin/don-hang?deleted=1");
}

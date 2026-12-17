"use server";

import { z } from "zod";
import { revalidatePath, updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { endAdminSession, getAdminSession, isAdminAuthenticated, startAdminSession } from "@/lib/admin-auth";
import {
  getAdminUsername,
  verifyAdminPassword,
  type AdminSession,
} from "@/lib/admin-session";
import type {
  CouponFormState,
  LoginState,
  OrderActionState,
  ProductFormState,
} from "@/lib/admin-action-state";
import { parseAdminAccountFormData } from "@/lib/admin-schema";
import { parseCouponFormData } from "@/lib/coupon-schema";
import { consumeRateLimit } from "@/lib/rate-limit";
import { parseProductFormData } from "@/lib/product-schema";
import {
  createProduct,
  deleteProduct,
  DuplicateProductError,
  setProductStock,
  updateProduct,
} from "@/lib/store/products";
import {
  createAdmin,
  deleteAdmin,
  DuplicateAdminError,
  listAdmins,
  verifyAdminAccount,
} from "@/lib/store/admins";
import {
  createCoupon,
  deleteCoupon,
  DuplicateCouponError,
  setCouponActive,
} from "@/lib/store/coupons";
import { addAuditLog } from "@/lib/store/audit";
import {
  clearLoginFailures,
  getLoginLockStatus,
  recordLoginFailure,
} from "@/lib/store/login-guard";
import { deleteOrder, updateOrderStatus } from "@/lib/store/orders";
import { ORDER_STATUSES } from "@/lib/store/types";
import { adminHref } from "@/lib/admin-path";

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

  const usernameRaw = formData.get("username");
  const username =
    typeof usernameRaw === "string" && usernameRaw.trim()
      ? usernameRaw.trim().toLowerCase()
      : getAdminUsername();
  const password = formData.get("password");
  if (typeof password !== "string" || password.length === 0) {
    return { error: "Vui lòng nhập mật khẩu quản trị." };
  }

  const lock = await getLoginLockStatus(ip, username);
  if (lock.locked) {
    const minutes = Math.max(1, Math.ceil(lock.retryAfterSeconds / 60));
    await addAuditLog({
      actor: username,
      action: "auth.login_blocked",
      target: lock.scope === "account" ? "account" : "ip",
      detail: `IP ${ip}`,
    });
    return {
      error:
        lock.scope === "account"
          ? `Tài khoản đang tạm khoá do đăng nhập sai quá nhiều lần. Vui lòng thử lại sau ${minutes} phút.`
          : `Địa chỉ của bạn đã thử đăng nhập quá nhiều lần. Vui lòng thử lại sau ${minutes} phút.`,
    };
  }

  let account = null;
  try {
    account = await verifyAdminAccount(username, password);
  } catch (error) {
    console.error("[admin] account login failed", error);
    return { error: "Không thể kiểm tra tài khoản lúc này. Vui lòng thử lại." };
  }

  if (account) {
    await clearLoginFailures(ip, username);
    await startAdminSession({ username: account.username, role: account.role });
    await addAuditLog({
      actor: account.username,
      action: "auth.login",
      target: account.username,
    });
    redirect(adminHref(""));
  }

  if (username === getAdminUsername()) {
    const result = await verifyAdminPassword(password);
    if (result.ok) {
      await clearLoginFailures(ip, username);
      await startAdminSession({ username, role: "owner" });
      await addAuditLog({
        actor: username,
        action: "auth.login",
        target: username,
        detail: "ADMIN_PASSWORD",
      });
      redirect(adminHref(""));
    }
    if (result.reason === "unconfigured" && (await listAdmins()).length === 0) {
      return {
        error:
          "Chưa cấu hình ADMIN_PASSWORD cho môi trường production. Hãy đặt biến môi trường này trước khi đăng nhập.",
      };
    }
  }

  await recordLoginFailure(ip, username);
  await addAuditLog({
    actor: username,
    action: "auth.login_failed",
    target: username,
    detail: `IP ${ip}`,
  });
  return { error: "Tên đăng nhập hoặc mật khẩu không đúng. Vui lòng thử lại." };
}

export async function logoutAction(): Promise<void> {
  const session = await getAdminSession();
  if (session) {
    await addAuditLog({
      actor: session.username,
      action: "auth.logout",
      target: session.username,
    });
  }
  await endAdminSession();
  redirect(adminHref("/login"));
}

async function requireSession(): Promise<AdminSession | null> {
  return getAdminSession();
}

async function requireOwner(): Promise<AdminSession | null> {
  const session = await getAdminSession();
  if (!session || session.role !== "owner") {
    return null;
  }
  return session;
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
    const session = await requireSession();
    await addAuditLog({
      actor: session?.username ?? "unknown",
      action: "product.create",
      target: parsed.data.id,
      detail: parsed.data.name,
    });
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
  redirect(adminHref("/san-pham?created=1"));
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
    if (updated) {
      const session = await requireSession();
      await addAuditLog({
        actor: session?.username ?? "unknown",
        action: "product.update",
        target: parsed.data.id,
        detail: parsed.data.name,
      });
    }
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
  redirect(adminHref("/san-pham?updated=1"));
}

export async function deleteProductAction(formData: FormData): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    redirect(adminHref("/login"));
  }

  const session = await requireOwner();
  if (!session) {
    redirect(adminHref("/san-pham?error=1"));
  }

  const id = String(formData.get("id") ?? "").trim();
  if (!id) {
    redirect(adminHref("/san-pham?error=1"));
  }

  let deleted = false;
  try {
    deleted = await deleteProduct(id);
  } catch (error) {
    console.error("[admin] deleteProduct failed", error);
  }

  if (!deleted) {
    redirect(adminHref("/san-pham?error=1"));
  }

  await addAuditLog({
    actor: session.username,
    action: "product.delete",
    target: id,
  });
  updateTag("products");
  redirect(adminHref("/san-pham?deleted=1"));
}

export async function toggleProductStockAction(
  formData: FormData,
): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    redirect(adminHref("/login"));
  }

  const id = String(formData.get("id") ?? "").trim();
  const next = String(formData.get("next") ?? "") === "true";
  if (!id) {
    return;
  }

  try {
    await setProductStock(id, next);
    const session = await requireSession();
    await addAuditLog({
      actor: session?.username ?? "unknown",
      action: next ? "product.enable" : "product.disable",
      target: id,
    });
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
    const session = await requireSession();
    await addAuditLog({
      actor: session?.username ?? "unknown",
      action: "order.status",
      target: orderId,
      detail: statusParsed.data,
    });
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
    redirect(adminHref("/login"));
  }

  const session = await requireOwner();
  if (!session) {
    redirect(adminHref("/don-hang?error=1"));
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
    redirect(adminHref("/don-hang?error=1"));
  }

  await addAuditLog({
    actor: session.username,
    action: "order.delete",
    target: id,
  });
  revalidatePath("/admin/don-hang");
  revalidatePath("/admin");
  redirect(adminHref("/don-hang?deleted=1"));
}

export async function createCouponAction(
  _prevState: CouponFormState,
  formData: FormData,
): Promise<CouponFormState> {
  const session = await requireOwner();
  if (!session) {
    return { ok: false, error: "Chỉ chủ sở hữu mới có thể tạo mã giảm giá." };
  }

  const parsed = parseCouponFormData(formData);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Vui lòng kiểm tra lại thông tin mã giảm giá.",
      fieldErrors: parsed.fieldErrors,
    };
  }

  try {
    const coupon = await createCoupon(parsed.data);
    await addAuditLog({
      actor: session.username,
      action: "coupon.create",
      target: coupon.code,
      detail: coupon.description,
    });
  } catch (error) {
    if (error instanceof DuplicateCouponError) {
      return {
        ok: false,
        fieldErrors: { code: "Mã giảm giá này đã tồn tại." },
      };
    }
    console.error("[admin] createCoupon failed", error);
    return { ok: false, error: "Không thể tạo mã giảm giá. Vui lòng thử lại." };
  }

  updateTag("coupons");
  redirect(adminHref("/ma-giam-gia?created=1"));
}

export async function toggleCouponAction(formData: FormData): Promise<void> {
  const session = await requireOwner();
  if (!session) {
    redirect(adminHref("/ma-giam-gia?error=1"));
  }
  const code = String(formData.get("code") ?? "").trim();
  const next = String(formData.get("next") ?? "") === "true";
  if (!code) {
    return;
  }
  try {
    const updated = await setCouponActive(code, next);
    if (updated) {
      await addAuditLog({
        actor: session.username,
        action: next ? "coupon.enable" : "coupon.disable",
        target: code,
      });
      updateTag("coupons");
    }
  } catch (error) {
    console.error("[admin] toggleCoupon failed", error);
  }
}

export async function deleteCouponAction(formData: FormData): Promise<void> {
  const session = await requireOwner();
  if (!session) {
    redirect(adminHref("/ma-giam-gia?error=1"));
  }
  const code = String(formData.get("code") ?? "").trim();
  let deleted = false;
  if (code) {
    try {
      deleted = await deleteCoupon(code);
    } catch (error) {
      console.error("[admin] deleteCoupon failed", error);
    }
  }
  if (!deleted) {
    redirect(adminHref("/ma-giam-gia?error=1"));
  }
  await addAuditLog({
    actor: session.username,
    action: "coupon.delete",
    target: code,
  });
  updateTag("coupons");
  redirect(adminHref("/ma-giam-gia?deleted=1"));
}

export async function createAdminAction(
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  const session = await requireOwner();
  if (!session) {
    return { ok: false, error: "Chỉ chủ sở hữu mới có thể tạo tài khoản." };
  }

  const parsed = parseAdminAccountFormData(formData);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Vui lòng kiểm tra lại thông tin tài khoản.",
      fieldErrors: parsed.fieldErrors,
    };
  }

  try {
    const account = await createAdmin(parsed.data);
    await addAuditLog({
      actor: session.username,
      action: "admin.create",
      target: account.username,
      detail: account.role,
    });
  } catch (error) {
    if (error instanceof DuplicateAdminError) {
      return { ok: false, fieldErrors: { username: "Tên đăng nhập đã tồn tại." } };
    }
    console.error("[admin] createAdmin failed", error);
    return { ok: false, error: "Không thể tạo tài khoản. Vui lòng thử lại." };
  }

  redirect(adminHref("/tai-khoan?created=1"));
}

export async function deleteAdminAction(formData: FormData): Promise<void> {
  const session = await requireOwner();
  if (!session) {
    redirect(adminHref("/tai-khoan?error=1"));
  }
  const username = String(formData.get("username") ?? "").trim().toLowerCase();
  if (!username || username === session.username) {
    redirect(adminHref("/tai-khoan?error=1"));
  }
  try {
    const admins = await listAdmins();
    const target = admins.find((item) => item.username === username);
    if (target?.role === "owner") {
      const owners = admins.filter((item) => item.role === "owner");
      if (owners.length <= 1) {
        redirect(adminHref("/tai-khoan?error=1"));
      }
    }
    const deleted = await deleteAdmin(username);
    if (!deleted) {
      redirect(adminHref("/tai-khoan?error=1"));
    }
    await addAuditLog({
      actor: session.username,
      action: "admin.delete",
      target: username,
    });
  } catch (error) {
    console.error("[admin] deleteAdmin failed", error);
    redirect(adminHref("/tai-khoan?error=1"));
  }
  redirect(adminHref("/tai-khoan?deleted=1"));
}

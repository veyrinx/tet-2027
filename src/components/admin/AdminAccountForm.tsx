"use client";

import { useActionState } from "react";
import { LoaderCircle, UserPlus } from "lucide-react";
import { createAdminAction } from "@/app/admin/actions";
import { initialProductFormState } from "@/lib/admin-action-state";

const inputBase =
  "w-full rounded-xl border bg-white/80 px-3.5 py-2.5 text-sm text-ink transition-colors placeholder:text-ink/35 focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/25";

function fieldClass(hasError: boolean): string {
  return `${inputBase} ${hasError ? "border-wine/70" : "border-beige"}`;
}

export function AdminAccountForm() {
  const [state, formAction, pending] = useActionState(
    createAdminAction,
    initialProductFormState,
  );
  const errors = state.fieldErrors ?? {};

  return (
    <form
      action={formAction}
      className="rounded-2xl border border-burgundy/10 bg-ivory p-5 shadow-[0_10px_30px_rgba(74,13,20,0.04)]"
    >
      {state.error ? (
        <p role="alert" className="mb-4 rounded-xl border border-wine/25 bg-wine/8 px-4 py-3 text-sm text-wine">
          {state.error}
        </p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="admin-account-username" className="mb-1.5 block text-xs font-medium text-ink/75">Tên đăng nhập *</label>
          <input id="admin-account-username" name="username" required placeholder="nhanvien1" className={fieldClass(Boolean(errors.username))} />
          {errors.username ? <p className="mt-1.5 text-xs text-wine">{errors.username}</p> : null}
        </div>
        <div>
          <label htmlFor="admin-account-name" className="mb-1.5 block text-xs font-medium text-ink/75">Tên hiển thị *</label>
          <input id="admin-account-name" name="name" required placeholder="Nguyễn Văn A" className={fieldClass(Boolean(errors.name))} />
          {errors.name ? <p className="mt-1.5 text-xs text-wine">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="admin-account-password" className="mb-1.5 block text-xs font-medium text-ink/75">Mật khẩu *</label>
          <input id="admin-account-password" name="password" type="password" required minLength={8} placeholder="Tối thiểu 8 ký tự" className={fieldClass(Boolean(errors.password))} />
          {errors.password ? <p className="mt-1.5 text-xs text-wine">{errors.password}</p> : null}
        </div>
        <div>
          <label htmlFor="admin-account-role" className="mb-1.5 block text-xs font-medium text-ink/75">Vai trò *</label>
          <select id="admin-account-role" name="role" defaultValue="staff" className={fieldClass(Boolean(errors.role))}>
            <option value="staff">Nhân viên</option>
            <option value="owner">Chủ sở hữu</option>
          </select>
          {errors.role ? <p className="mt-1.5 text-xs text-wine">{errors.role}</p> : null}
        </div>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-burgundy px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-wine disabled:opacity-60"
      >
        {pending ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : <UserPlus className="h-4 w-4" aria-hidden="true" />}
        {pending ? "Đang tạo..." : "Thêm tài khoản"}
      </button>
    </form>
  );
}

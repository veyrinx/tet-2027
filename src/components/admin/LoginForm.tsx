"use client";

import { useActionState } from "react";
import { ArrowRight, LoaderCircle, Lock, User } from "lucide-react";
import { loginAction } from "@/app/admin/actions";
import { initialLoginState } from "@/lib/admin-action-state";

export function LoginForm({
  showDefaultHint,
  defaultUsername = "admin",
}: {
  showDefaultHint: boolean;
  defaultUsername?: string;
}) {
  const [state, formAction, pending] = useActionState(
    loginAction,
    initialLoginState,
  );

  return (
    <form action={formAction} className="mt-8 space-y-5">
      {state.error ? (
        <p
          role="alert"
          className="rounded-xl border border-wine/25 bg-wine/8 px-4 py-3 text-sm leading-relaxed text-wine"
        >
          {state.error}
        </p>
      ) : null}

      <div>
        <label
          htmlFor="admin-username"
          className="mb-1.5 block text-[12.5px] font-medium text-ink/80"
        >
          Tên đăng nhập
        </label>
        <div className="relative">
          <User
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35"
            aria-hidden="true"
          />
          <input
            id="admin-username"
            name="username"
            type="text"
            autoComplete="username"
            defaultValue={defaultUsername}
            required
            placeholder="admin"
            className="h-12 w-full rounded-xl border border-beige bg-white/80 pl-10 pr-4 text-[15px] text-ink transition-colors placeholder:text-ink/35 focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/25"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="mb-1.5 block text-[12.5px] font-medium text-ink/80"
        >
          Mật khẩu quản trị
        </label>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35"
            aria-hidden="true"
          />
          <input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            autoFocus
            required
            placeholder="Nhập mật khẩu"
            className="h-12 w-full rounded-xl border border-beige bg-white/80 pl-10 pr-4 text-[15px] text-ink transition-colors placeholder:text-ink/35 focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/25"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-burgundy px-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-wine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            Đang kiểm tra...
          </>
        ) : (
          <>
            Đăng nhập
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>

      {showDefaultHint ? (
        <p className="rounded-xl border border-gold/35 bg-gold/10 px-4 py-3 text-xs leading-relaxed text-ink/65">
          Môi trường phát triển chưa đặt{" "}
          <code className="font-semibold text-burgundy">ADMIN_PASSWORD</code> —
          mật khẩu mặc định là{" "}
          <code className="rounded bg-ivory px-1.5 py-0.5 font-semibold text-burgundy">
            vieture2027
          </code>
          .
        </p>
      ) : null}
    </form>
  );
}

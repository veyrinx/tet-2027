import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/admin/LoginForm";
import { Blossom } from "@/components/ui/Blossom";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminUsername, isDefaultDevPassword } from "@/lib/admin-session";
import { adminHref } from "@/lib/admin-path";

export const instant = false;

export const metadata: Metadata = {
  title: "Đăng nhập quản trị",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect(adminHref());
  }

  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-burgundy-deep px-5 py-10 text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-wine/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-16 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
      />
      <Blossom
        variant="dao"
        className="pointer-events-none absolute right-[8%] top-[10%] hidden h-40 w-40 text-gold/20 lg:block"
      />
      <Blossom
        variant="mai"
        className="pointer-events-none absolute bottom-[8%] left-[6%] hidden h-32 w-32 text-peach/15 lg:block"
      />

      <div className="relative w-full max-w-md rounded-[2rem] border border-gold/25 bg-ivory p-7 shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:p-9">
        <div className="text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/50 bg-gold/10 text-burgundy">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-deep">
            VieTure · Quản trị
          </p>
          <h1 className="mt-2 font-display text-[2.5rem] leading-tight text-burgundy">
            Đăng nhập
          </h1>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink/60">
            Khu vực quản lý sản phẩm và đơn hàng quà Tết 2027.
          </p>
        </div>

        <LoginForm
          showDefaultHint={isDefaultDevPassword()}
          defaultUsername={getAdminUsername()}
        />

        <div className="mt-6 border-t border-beige pt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-ink/55 transition-colors hover:text-burgundy"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Về trang chủ
          </Link>
        </div>
      </div>
    </main>
  );
}

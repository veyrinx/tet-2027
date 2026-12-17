import type { ReactNode } from "react";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { logoutAction } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/AdminNav";
import { Blossom } from "@/components/ui/Blossom";
import { ADMIN_ROLE_LABELS, type AdminRole } from "@/lib/store/types";
import { adminHref } from "@/lib/admin-path";

export function AdminShell({
  children,
  username,
  role,
}: {
  children: ReactNode;
  username: string;
  role: AdminRole;
}) {
  const initial = username.trim().charAt(0).toUpperCase() || "A";

  return (
    <div className="admin-surface min-h-svh text-ink lg:flex">
      <aside className="relative sticky top-0 hidden h-svh w-[280px] shrink-0 flex-col overflow-hidden bg-[linear-gradient(180deg,#3d0b11_0%,#2e070b_52%,#220507_100%)] text-ivory lg:flex">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(196,154,85,0.16),transparent_42%),radial-gradient(circle_at_100%_75%,rgba(148,33,39,0.35),transparent_55%)]"
        />
        <Blossom
          variant="dao"
          className="pointer-events-none absolute -right-14 top-16 h-52 w-52 text-gold/[0.07]"
        />
        <Blossom
          variant="mai"
          className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 text-peach/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-gold/35 to-transparent"
        />

        <div className="relative flex h-full flex-col px-5 py-6">
          <Link
            href={adminHref()}
            className="flex items-center gap-3 rounded-2xl px-1 py-1"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-gold/35 bg-gold/10 text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <Blossom className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-2xl font-semibold leading-none tracking-[0.015em] text-ivory">
                VieTure
              </span>
              <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.34em] text-gold-light/70">
                Quản trị · 2027
              </span>
            </span>
          </Link>

          <div className="mt-8 flex-1 overflow-y-auto pr-1 [scrollbar-width:thin]">
            <AdminNav role={role} />
          </div>

          <div className="mt-5 rounded-2xl border border-gold/15 bg-ivory/[0.045] p-2.5 backdrop-blur-sm">
            <div className="flex items-center gap-3 px-1.5 py-1.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/35 bg-gold/15 font-display text-lg leading-none text-gold-light">
                {initial}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-ivory">
                  {username}
                </p>
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-light/55">
                  {ADMIN_ROLE_LABELS[role]}
                </p>
              </div>
            </div>
            <div className="mt-2 space-y-0.5 border-t border-gold/10 pt-2">
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-ivory/60 transition-colors hover:bg-ivory/5 hover:text-ivory"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Xem trang chủ
              </a>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-ivory/60 transition-colors hover:bg-ivory/5 hover:text-gold-light"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Đăng xuất
                </button>
              </form>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-gold/20 bg-[#2e070b]/95 text-ivory backdrop-blur-md lg:hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <Link href={adminHref()} className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-gold/35 bg-gold/10 text-gold-light">
                <Blossom className="h-4 w-4" />
              </span>
              <span className="font-display text-xl font-semibold leading-none text-ivory">
                VieTure{" "}
                <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-light/65">
                  · Quản trị
                </span>
              </span>
            </Link>
            <div className="flex items-center gap-2">
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                aria-label="Xem trang chủ"
                className="grid h-9 w-9 place-items-center rounded-full border border-gold/20 text-ivory/65 transition-colors hover:border-gold/45 hover:text-gold-light"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <form action={logoutAction}>
                <button
                  type="submit"
                  aria-label="Đăng xuất"
                  className="grid h-9 w-9 place-items-center rounded-full border border-gold/20 text-ivory/65 transition-colors hover:border-gold/45 hover:text-gold-light"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
          <AdminNav variant="horizontal" role={role} />
        </header>

        <main className="relative min-w-0 flex-1">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-11">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

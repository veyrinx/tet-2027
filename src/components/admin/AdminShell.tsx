import type { ReactNode } from "react";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { logoutAction } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/AdminNav";
import { Blossom } from "@/components/ui/Blossom";
import { ADMIN_ROLE_LABELS, type AdminRole } from "@/lib/store/types";
import { adminHref } from "@/lib/admin-path";

function DataModeBadge({ mock }: { mock: boolean }) {
  if (mock) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
        Dữ liệu ảo (mock)
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#8fbf6f]/35 bg-[#8fbf6f]/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d9ebc9]">
      <span
        className="h-1.5 w-1.5 rounded-full bg-[#9fd07c]"
        aria-hidden="true"
      />
      Neon Postgres
    </span>
  );
}

export function AdminShell({
  children,
  mock,
  username,
  role,
}: {
  children: ReactNode;
  mock: boolean;
  username: string;
  role: AdminRole;
}) {
  return (
    <div className="min-h-svh bg-cream text-ink lg:flex">
      <aside className="sticky top-0 hidden h-svh w-72 shrink-0 flex-col justify-between overflow-y-auto bg-burgundy-deep px-6 py-7 text-ivory lg:flex">
        <div>
          <Link href={adminHref()} className="flex items-center gap-3 rounded-2xl">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/45 text-gold-light">
              <Blossom className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-2xl font-semibold leading-none tracking-[0.015em] text-ivory">
                VieTure
              </span>
              <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.32em] text-gold-light/80">
                Quản trị
              </span>
            </span>
          </Link>

          <div className="mt-6">
            <DataModeBadge mock={mock} />
          </div>

          <AdminNav role={role} />
        </div>

        <div className="mt-8 space-y-2 border-t border-gold/15 pt-5 text-sm">
          <div className="px-4 pb-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold-light/60">
              {ADMIN_ROLE_LABELS[role]}
            </p>
            <p className="mt-1 truncate text-sm font-medium text-ivory">
              {username}
            </p>
          </div>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-ivory/65 transition-colors hover:bg-ivory/5 hover:text-ivory"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Xem trang chủ
          </a>
          <form action={logoutAction}>
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-ivory/65 transition-colors hover:bg-ivory/5 hover:text-gold-light"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Đăng xuất
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-gold/20 bg-ivory/95 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <Link href={adminHref()} className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-wine/25 text-wine">
                <Blossom className="h-4 w-4" />
              </span>
              <span className="font-display text-xl font-semibold leading-none text-burgundy">
                VieTure{" "}
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-wine/70">
                  · Quản trị
                </span>
              </span>
            </Link>
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  mock ? "bg-gold-deep" : "bg-[#6d8b57]"
                }`}
                title={mock ? "Dữ liệu ảo (mock)" : "Neon Postgres"}
              />
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                aria-label="Xem trang chủ"
                className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink/65 transition-colors hover:border-wine hover:text-wine"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <form action={logoutAction}>
                <button
                  type="submit"
                  aria-label="Đăng xuất"
                  className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink/65 transition-colors hover:border-wine hover:text-wine"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
          <AdminNav variant="horizontal" role={role} />
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 sm:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}

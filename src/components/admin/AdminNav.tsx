"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminHref } from "@/lib/admin-path";
import {
  LayoutDashboard,
  Package,
  ReceiptText,
  ScrollText,
  TicketPercent,
  Users,
} from "lucide-react";

const items = [
  { path: "", label: "Tổng quan", icon: LayoutDashboard, ownerOnly: false },
  { path: "/san-pham", label: "Sản phẩm", icon: Package, ownerOnly: false },
  { path: "/don-hang", label: "Đơn hàng", icon: ReceiptText, ownerOnly: false },
  { path: "/ma-giam-gia", label: "Mã giảm giá", icon: TicketPercent, ownerOnly: true },
  { path: "/nhat-ky", label: "Nhật ký", icon: ScrollText, ownerOnly: false },
  { path: "/tai-khoan", label: "Tài khoản", icon: Users, ownerOnly: true },
];

const groups = [
  { label: "Không gian làm việc", paths: [""] },
  { label: "Bán hàng", paths: ["/san-pham", "/don-hang", "/ma-giam-gia"] },
  { label: "Hệ thống", paths: ["/nhat-ky", "/tai-khoan"] },
];

export function AdminNav({
  variant = "vertical",
  role = "staff",
}: {
  variant?: "vertical" | "horizontal";
  role?: "owner" | "staff";
}) {
  const pathname = usePathname();
  const base = adminHref();
  const current =
    pathname === base
      ? "/"
      : pathname.startsWith(`${base}/`)
        ? pathname.slice(base.length)
        : "/";
  const visibleItems = items.filter((item) => !item.ownerOnly || role === "owner");

  const isActive = (path: string) =>
    path === ""
      ? current === "/"
      : current === path || current.startsWith(`${path}/`);

  if (variant === "horizontal") {
    return (
      <nav
        aria-label="Điều hướng quản trị"
        className="flex gap-1.5 overflow-x-auto px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {visibleItems.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;
          const href = adminHref(item.path);
          return (
            <Link
              key={item.path}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-semibold transition-colors ${
                active
                  ? "border-gold/35 bg-gold/15 text-gold-light"
                  : "border-transparent text-ivory/55 hover:bg-ivory/5 hover:text-ivory"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Điều hướng quản trị" className="space-y-5">
      {groups.map((group) => {
        const groupItems = group.paths
          .map((path) => visibleItems.find((item) => item.path === path))
          .filter((item): item is (typeof items)[number] => Boolean(item));
        if (groupItems.length === 0) {
          return null;
        }
        return (
          <div key={group.label}>
            <p className="px-3.5 pb-2 text-[9px] font-semibold uppercase tracking-[0.26em] text-gold-light/35">
              {group.label}
            </p>
            <div className="space-y-1">
              {groupItems.map((item) => {
                const active = isActive(item.path);
                const Icon = item.icon;
                const href = adminHref(item.path);
                return (
                  <Link
                    key={item.path}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] font-medium transition-all ${
                      active
                        ? "bg-gradient-to-r from-gold/20 via-gold/10 to-transparent text-ivory shadow-[inset_0_0_0_1px_rgba(196,154,85,0.22)]"
                        : "text-ivory/58 hover:bg-ivory/5 hover:text-ivory"
                    }`}
                  >
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-gold-light shadow-[0_0_10px_rgba(231,211,166,0.7)]"
                      />
                    ) : null}
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition-colors ${
                        active
                          ? "border-gold/30 bg-gold/15 text-gold-light"
                          : "border-transparent bg-ivory/[0.04] text-ivory/50 group-hover:text-ivory/80"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </nav>
  );
}

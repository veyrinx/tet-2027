"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ReceiptText,
  ScrollText,
  TicketPercent,
  Users,
} from "lucide-react";

const items = [
  { href: "/admin", label: "Tổng quan", icon: LayoutDashboard, ownerOnly: false },
  { href: "/admin/san-pham", label: "Sản phẩm", icon: Package, ownerOnly: false },
  { href: "/admin/don-hang", label: "Đơn hàng", icon: ReceiptText, ownerOnly: false },
  { href: "/admin/ma-giam-gia", label: "Mã giảm giá", icon: TicketPercent, ownerOnly: true },
  { href: "/admin/nhat-ky", label: "Nhật ký", icon: ScrollText, ownerOnly: false },
  { href: "/admin/tai-khoan", label: "Tài khoản", icon: Users, ownerOnly: true },
];

export function AdminNav({
  variant = "vertical",
  role = "staff",
}: {
  variant?: "vertical" | "horizontal";
  role?: "owner" | "staff";
}) {
  const pathname = usePathname();
  const visibleItems = items.filter((item) => !item.ownerOnly || role === "owner");

  const isActive = (href: string) =>
    href === "/admin"
      ? pathname === "/admin"
      : pathname === href || pathname.startsWith(`${href}/`);

  if (variant === "horizontal") {
    return (
      <nav
        aria-label="Điều hướng quản trị"
        className="flex gap-1.5 overflow-x-auto px-4 pb-3"
      >
        {visibleItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "bg-burgundy text-ivory"
                  : "text-ink/60 hover:bg-burgundy/5 hover:text-burgundy"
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
    <nav aria-label="Điều hướng quản trị" className="mt-8 space-y-1.5">
      {visibleItems.map((item) => {
        const active = isActive(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition-colors ${
              active
                ? "border-gold/35 bg-gold/15 text-gold-light"
                : "border-transparent text-ivory/65 hover:bg-ivory/5 hover:text-ivory"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

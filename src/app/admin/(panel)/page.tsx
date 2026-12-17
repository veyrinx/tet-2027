import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Package,
  PieChart,
  Plus,
  ReceiptText,
  ScrollText,
  TicketPercent,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { OrderCard } from "@/components/admin/OrderCard";
import {
  ORDER_STATUS_BARS,
  ORDER_STATUS_DOTS,
} from "@/components/admin/status-styles";
import { formatVnd } from "@/lib/format";
import { listOrders } from "@/lib/store/orders";
import { adminHref } from "@/lib/admin-path";
import { listProducts } from "@/lib/store/products";
import { getAdminSession } from "@/lib/admin-auth";
import { ORDER_STATUSES, ORDER_STATUS_LABELS } from "@/lib/store/types";

export const instant = false;

export default async function AdminDashboardPage() {
  const [products, orders, session] = await Promise.all([
    listProducts(),
    listOrders(),
    getAdminSession(),
  ]);

  const inStockCount = products.filter((product) => product.inStock).length;
  const outOfStock = products.filter((product) => !product.inStock);
  const newOrdersCount = orders.filter((order) => order.status === "new").length;
  const activeOrders = orders.filter((order) => order.status !== "cancelled");
  const activeValue = activeOrders.reduce((sum, order) => sum + order.total, 0);
  const recentOrders = orders.slice(0, 2);

  const statusCounts = ORDER_STATUSES.reduce<Record<string, number>>(
    (accumulator, status) => {
      accumulator[status] = 0;
      return accumulator;
    },
    {},
  );
  for (const order of orders) {
    statusCounts[order.status] = (statusCounts[order.status] ?? 0) + 1;
  }

  const stats = [
    {
      label: "Sản phẩm",
      value: String(products.length),
      detail: `${inStockCount}/${products.length} đang bán`,
      icon: Package,
      tone: "border-gold/35 bg-gold/10 text-gold-deep",
      featured: false,
    },
    {
      label: "Đơn hàng mới",
      value: String(newOrdersCount),
      detail: `${orders.length} tổng đơn`,
      icon: ReceiptText,
      tone: "border-wine/20 bg-wine/8 text-wine",
      featured: false,
    },
    {
      label: "Đơn hoàn tất",
      value: String(statusCounts.completed ?? 0),
      detail: `${statusCounts.shipping ?? 0} đang giao`,
      icon: CheckCircle2,
      tone: "border-[#6d8b57]/30 bg-[#6d8b57]/10 text-[#4d6a3a]",
      featured: false,
    },
    {
      label: "Giá trị đơn",
      value: formatVnd(activeValue),
      detail: `${activeOrders.length} đơn chưa huỷ`,
      icon: TrendingUp,
      tone: "border-gold/35 bg-gold/15 text-gold-light",
      featured: true,
    },
  ];

  const isOwner = session?.role === "owner";
  const quickActions = [
    {
      href: "/san-pham/moi",
      label: "Thêm sản phẩm",
      description: "Tạo quà Tết mới cho bộ sưu tập",
      icon: Plus,
    },
    {
      href: "/don-hang",
      label: "Xử lý đơn hàng",
      description:
        newOrdersCount > 0
          ? `${newOrdersCount} đơn mới đang chờ xác nhận`
          : "Kiểm tra tất cả đơn hàng",
      icon: ReceiptText,
    },
    isOwner
      ? {
          href: "/ma-giam-gia",
          label: "Mã giảm giá",
          description: "Quản lý ưu đãi cho khách hàng",
          icon: TicketPercent,
        }
      : {
          href: "/nhat-ky",
          label: "Nhật ký thao tác",
          description: "Theo dõi hoạt động quản trị",
          icon: ScrollText,
        },
  ];

  return (
    <div className="space-y-6 sm:space-y-7">
      <AdminPageHeader
        eyebrow="Tổng quan"
        title="Bảng điều khiển"
        description="Theo dõi sản phẩm, đơn hàng và cập nhật trạng thái xử lý quà Tết 2027."
        actions={
          <Link
            href={adminHref("/san-pham/moi")}
            className="admin-btn admin-btn-primary"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Thêm sản phẩm
          </Link>
        }
      />

      <section
        aria-label="Số liệu tổng quan"
        className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <article
              key={stat.label}
              className={`group relative overflow-hidden p-4 sm:p-5 ${
                stat.featured ? "admin-card admin-card-dark" : "admin-card"
              }`}
            >
              {stat.featured ? (
                <TrendingUp
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -right-4 h-28 w-28 text-gold/10"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
                />
              )}
              <div className="relative flex items-start justify-between gap-3">
                <span
                  className={`text-[9px] font-semibold uppercase leading-snug tracking-[0.16em] sm:text-[10px] sm:tracking-[0.2em] ${
                    stat.featured ? "text-gold-light/75" : "text-ink/45"
                  }`}
                >
                  {stat.label}
                </span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border sm:h-10 sm:w-10 sm:rounded-xl ${stat.tone}`}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
              </div>
              <p
                className={`relative mt-4 break-words font-display leading-none sm:mt-5 ${
                  stat.featured
                    ? "text-[1.35rem] text-ivory sm:text-[clamp(1.7rem,2.2vw,2.15rem)]"
                    : "text-[1.65rem] text-burgundy sm:text-[2.15rem]"
                }`}
              >
                {stat.value}
              </p>
              <p
                className={`relative mt-2.5 flex items-center gap-1.5 text-[10px] sm:mt-3 sm:gap-2 sm:text-xs ${
                  stat.featured ? "text-ivory/55" : "text-ink/50"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1 w-1 rounded-full ${
                    stat.featured ? "bg-gold-light/70" : "bg-gold-deep/60"
                  }`}
                />
                {stat.detail}
              </p>
            </article>
          );
        })}
      </section>

      {outOfStock.length > 0 ? (
        <section className="admin-card border-gold/40 bg-gradient-to-r from-gold/15 via-gold/8 to-transparent p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-gold/40 bg-gold/15 text-gold-deep">
              <TriangleAlert className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 pt-0.5">
              <p className="text-sm font-semibold text-burgundy">
                {outOfStock.length} sản phẩm đang tạm hết hàng
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5 text-[12px]">
                {outOfStock.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={adminHref(`/san-pham/${product.id}`)}
                      className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-ivory/70 px-2.5 py-1 text-ink/70 transition-colors hover:border-burgundy/30 hover:text-burgundy"
                    >
                      {product.name}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_310px]">
        <section aria-labelledby="recent-orders-title">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                Mới nhất
              </p>
              <h2
                id="recent-orders-title"
                className="mt-1.5 font-display text-[1.8rem] leading-none text-burgundy"
              >
                Đơn hàng gần đây
              </h2>
            </div>
            <Link
              href={adminHref("/don-hang")}
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-burgundy/15 bg-ivory/70 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-wine transition-colors hover:border-burgundy/35 hover:bg-ivory"
            >
              Xem tất cả
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="admin-card mt-4 border-dashed px-5 py-10 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold/35 bg-gold/10 text-gold-deep">
                <ReceiptText className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm text-ink/55">
                Chưa có đơn hàng nào. Đơn mới từ trang chủ sẽ xuất hiện tại đây.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {recentOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </section>

        <aside className="space-y-5">
          <section className="admin-card p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                  Phân bổ
                </p>
                <h2 className="mt-1 font-display text-[1.4rem] leading-none text-burgundy">
                  Trạng thái đơn
                </h2>
              </div>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-gold/35 bg-gold/10 text-gold-deep">
                <PieChart className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-cream">
              {orders.length > 0
                ? ORDER_STATUSES.map((status) => {
                    const count = statusCounts[status] ?? 0;
                    if (count === 0) {
                      return null;
                    }
                    return (
                      <span
                        key={status}
                        title={`${ORDER_STATUS_LABELS[status]}: ${count}`}
                        style={{ width: `${(count / orders.length) * 100}%` }}
                        className={ORDER_STATUS_BARS[status]}
                      />
                    );
                  })
                : null}
            </div>

            <ul className="mt-4 space-y-2.5">
              {ORDER_STATUSES.map((status) => (
                <li
                  key={status}
                  className="flex items-center justify-between gap-3 text-[13px]"
                >
                  <span className="flex items-center gap-2 text-ink/65">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${ORDER_STATUS_DOTS[status]}`}
                    />
                    {ORDER_STATUS_LABELS[status]}
                  </span>
                  <span className="font-display text-base leading-none text-burgundy">
                    {statusCounts[status] ?? 0}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href={adminHref("/don-hang")}
              className="mt-4 flex items-center justify-between gap-2 border-t border-beige/70 pt-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-wine transition-colors hover:text-burgundy"
            >
              Quản lý đơn hàng
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </section>

          <section className="admin-card p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                  Lối tắt
                </p>
                <h2 className="mt-1 font-display text-[1.4rem] leading-none text-burgundy">
                  Thao tác nhanh
                </h2>
              </div>
            </div>

            <ul className="mt-4 space-y-1.5">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <li key={action.href}>
                    <Link
                      href={adminHref(action.href)}
                      className="group flex items-center gap-3 rounded-xl border border-transparent p-2.5 transition-colors hover:border-gold/25 hover:bg-cream/50"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold-deep transition-colors group-hover:bg-burgundy group-hover:text-ivory">
                        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-semibold text-ink">
                          {action.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-ink/50">
                          {action.description}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-ink/25 transition-colors group-hover:text-burgundy"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}

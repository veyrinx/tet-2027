import Link from "next/link";
import {
  ArrowRight,
  Package,
  Plus,
  ReceiptText,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { OrderCard } from "@/components/admin/OrderCard";
import { formatVnd } from "@/lib/format";
import { listOrders } from "@/lib/store/orders";
import { adminHref } from "@/lib/admin-path";
import { listProducts } from "@/lib/store/products";

export const instant = false;

export default async function AdminDashboardPage() {
  const [products, orders] = await Promise.all([listProducts(), listOrders()]);

  const inStockCount = products.filter((product) => product.inStock).length;
  const outOfStock = products.filter((product) => !product.inStock);
  const newOrdersCount = orders.filter((order) => order.status === "new").length;
  const activeOrders = orders.filter((order) => order.status !== "cancelled");
  const activeValue = activeOrders.reduce((sum, order) => sum + order.total, 0);
  const recentOrders = orders.slice(0, 2);

  const stats = [
    {
      label: "Sản phẩm",
      value: String(products.length),
      detail: `${inStockCount} đang bán`,
      icon: Package,
    },
    {
      label: "Đơn hàng mới",
      value: String(newOrdersCount),
      detail: `${orders.length} tổng đơn`,
      icon: ReceiptText,
    },
    {
      label: "Giá trị đơn (chưa huỷ)",
      value: formatVnd(activeValue),
      detail: `${activeOrders.length} đơn`,
      icon: TrendingUp,
    },
  ];

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
            Tổng quan
          </p>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.6rem)] leading-tight text-burgundy">
            Bảng điều khiển
          </h1>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/60">
            Theo dõi sản phẩm, đơn hàng và cập nhật trạng thái xử lý quà Tết
            2027.
          </p>
        </div>
        <Link
          href={adminHref("/san-pham/moi")}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-burgundy px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-wine"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Thêm sản phẩm
        </Link>
      </header>

      <div className="mt-7 grid gap-4 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-burgundy/10 bg-ivory p-5 shadow-[0_10px_30px_rgba(74,13,20,0.04)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                  {stat.label}
                </span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold-deep">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 break-words font-display text-[1.9rem] leading-none text-burgundy">
                {stat.value}
              </p>
              <p className="mt-2 text-xs text-ink/50">{stat.detail}</p>
            </div>
          );
        })}
      </div>

      {outOfStock.length > 0 ? (
        <section className="mt-6 rounded-2xl border border-gold/40 bg-gold/10 p-5">
          <div className="flex items-start gap-3">
            <TriangleAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-burgundy">
                {outOfStock.length} sản phẩm đang tạm hết hàng
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px]">
                {outOfStock.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={adminHref(`/san-pham/${product.id}`)}
                      className="text-ink/70 underline-offset-2 transition-colors hover:text-burgundy hover:underline"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <section className="mt-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl text-burgundy">
            Đơn hàng gần đây
          </h2>
          <Link
            href={adminHref("/don-hang")}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-wine transition-colors hover:text-burgundy"
          >
            Xem tất cả
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-burgundy/20 bg-ivory/60 px-5 py-8 text-center text-sm text-ink/55">
            Chưa có đơn hàng nào. Đơn mới từ trang chủ sẽ xuất hiện tại đây.
          </p>
        ) : (
          <div className="mt-4 space-y-4">
            {recentOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

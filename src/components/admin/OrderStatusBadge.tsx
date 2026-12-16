import { ORDER_STATUS_LABELS, type OrderStatus } from "@/lib/store/types";
import { ORDER_STATUS_STYLES } from "@/components/admin/status-styles";

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${ORDER_STATUS_STYLES[status]}`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-current"
        aria-hidden="true"
      />
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}

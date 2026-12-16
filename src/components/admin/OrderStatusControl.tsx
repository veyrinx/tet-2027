"use client";

import { useActionState } from "react";
import { updateOrderStatusAction } from "@/app/admin/actions";
import { initialOrderActionState } from "@/lib/admin-action-state";
import { ORDER_STATUS_LABELS, ORDER_STATUSES } from "@/lib/store/types";
import { ORDER_STATUS_STYLES } from "@/components/admin/status-styles";

export function OrderStatusControl({
  orderId,
  status,
}: {
  orderId: string;
  status: (typeof ORDER_STATUSES)[number];
}) {
  const [state, formAction, pending] = useActionState(
    updateOrderStatusAction,
    initialOrderActionState,
  );

  return (
    <form
      action={formAction}
      className="flex flex-col items-stretch gap-2 sm:items-end"
    >
      <input type="hidden" name="orderId" value={orderId} />
      <div className="flex items-center gap-2">
        <label htmlFor={`status-${orderId}`} className="sr-only">
          Trạng thái đơn hàng {orderId}
        </label>
        <select
          key={status}
          id={`status-${orderId}`}
          name="status"
          defaultValue={status}
          disabled={pending}
          className={`h-10 rounded-full border bg-white/80 px-3.5 pr-8 text-xs font-semibold outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/25 disabled:cursor-wait disabled:opacity-60 ${ORDER_STATUS_STYLES[status]}`}
        >
          {ORDER_STATUSES.map((value) => (
            <option key={value} value={value}>
              {ORDER_STATUS_LABELS[value]}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-burgundy px-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-wine disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Đang lưu..." : "Cập nhật"}
        </button>
      </div>
      {state.error ? (
        <p role="alert" className="text-right text-xs leading-relaxed text-wine">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}

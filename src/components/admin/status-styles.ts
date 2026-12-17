import type { OrderStatus } from "@/lib/store/types";

export const ORDER_STATUS_STYLES: Record<OrderStatus, string> = {
  new: "border-wine/25 bg-wine/10 text-wine",
  confirmed: "border-gold-deep/30 bg-gold/15 text-gold-deep",
  shipping: "border-[#3f6d8f]/25 bg-[#3f6d8f]/10 text-[#2f5a7a]",
  completed: "border-[#6d8b57]/30 bg-[#6d8b57]/12 text-[#4d6a3a]",
  cancelled: "border-ink/15 bg-ink/5 text-ink/50",
};

export const ORDER_STATUS_DOTS: Record<OrderStatus, string> = {
  new: "bg-wine",
  confirmed: "bg-gold-deep",
  shipping: "bg-[#3f6d8f]",
  completed: "bg-[#6d8b57]",
  cancelled: "bg-ink/35",
};

export const ORDER_STATUS_BARS: Record<OrderStatus, string> = {
  new: "bg-wine",
  confirmed: "bg-gold",
  shipping: "bg-[#5b8db0]",
  completed: "bg-[#7fa368]",
  cancelled: "bg-ink/25",
};

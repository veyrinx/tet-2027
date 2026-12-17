"use client";

import type { ReactNode } from "react";
import { useOrder } from "@/components/order/OrderProvider";
import { preloadOrderDialog } from "@/components/order/order-dialog-loader";

type OrderButtonProps = {
  children: ReactNode;
  productId?: string;
  className?: string;
  onClick?: () => void;
  "aria-label"?: string;
};

export function OrderButton({
  children,
  productId,
  className,
  onClick,
  ...rest
}: OrderButtonProps) {
  const { openOrder } = useOrder();

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        openOrder(productId);
        onClick?.();
      }}
      onPointerEnter={preloadOrderDialog}
      onFocus={preloadOrderDialog}
      onTouchStart={preloadOrderDialog}
      {...rest}
    >
      {children}
    </button>
  );
}

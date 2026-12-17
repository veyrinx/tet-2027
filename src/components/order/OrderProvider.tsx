"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { BankInfo, Coupon, Product } from "@/lib/store/types";

const OrderDialog = dynamic(
  () =>
    import("@/components/order/OrderDialog").then((module) => module.OrderDialog),
  { ssr: false },
);

type OrderContextValue = {
  openOrder: (productId?: string) => void;
  closeOrder: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function useOrder(): OrderContextValue {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("OrderProvider phải được dùng bên trong OrderProvider.");
  }
  return context;
}

export function OrderProvider({
  children,
  products,
  coupons,
  bank,
}: {
  children: ReactNode;
  products: Product[];
  coupons: Coupon[];
  bank: BankInfo;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialProductId, setInitialProductId] = useState<string | undefined>(
    undefined,
  );
  const [session, setSession] = useState(0);

  const openOrder = useCallback((productId?: string) => {
    setInitialProductId(productId);
    setSession((value) => value + 1);
    setIsOpen(true);
  }, []);

  const closeOrder = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({ openOrder, closeOrder }),
    [openOrder, closeOrder],
  );

  return (
    <OrderContext.Provider value={value}>
      {children}
      {isOpen ? (
        <OrderDialog
          key={session}
          initialProductId={initialProductId}
          products={products}
          coupons={coupons}
          bank={bank}
          onClose={closeOrder}
        />
      ) : null}
    </OrderContext.Provider>
  );
}

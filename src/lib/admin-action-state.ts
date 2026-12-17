export type LoginState = { error?: string };

export const initialLoginState: LoginState = {};

export type ProductFormState = {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
};

export const initialProductFormState: ProductFormState = { ok: true };

export type OrderActionState = {
  ok: boolean;
  error?: string;
};

export const initialOrderActionState: OrderActionState = { ok: true };

export type CouponFormState = ProductFormState;

export const initialCouponFormState: CouponFormState = { ok: true };

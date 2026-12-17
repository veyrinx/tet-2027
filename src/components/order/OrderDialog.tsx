"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  LoaderCircle,
  Minus,
  PackageX,
  Plus,
  X,
} from "lucide-react";
import { Blossom } from "@/components/ui/Blossom";
import { formatVnd } from "@/lib/format";
import { ORDER_QUANTITY_MAX, orderSchema } from "@/lib/order-schema";
import { calculatePricing, resolveCoupon } from "@/lib/pricing";
import type {
  BankInfo,
  Coupon,
  PaymentMethod,
  Product,
} from "@/lib/store/types";

type FieldName =
  | "fullName"
  | "phone"
  | "productId"
  | "quantity"
  | "address"
  | "note"
  | "couponCode"
  | "paymentMethod";

type FieldErrors = Partial<Record<FieldName, string>>;

type FormState = {
  fullName: string;
  phone: string;
  productId: string;
  quantity: number;
  address: string;
  note: string;
  couponCode: string;
  paymentMethod: PaymentMethod;
};

type Confirmation = {
  orderId: string;
  productName: string;
  quantity: number;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
};

const FIELD_ORDER: FieldName[] = [
  "fullName",
  "phone",
  "productId",
  "quantity",
  "address",
  "note",
  "couponCode",
  "paymentMethod",
];

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const inputBase =
  "w-full rounded-xl border bg-white/75 px-3.5 py-2.5 text-[15px] text-ink transition-colors placeholder:text-ink/35 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/25";

function fieldClass(hasError: boolean): string {
  return `${inputBase} ${hasError ? "border-wine/70" : "border-beige"}`;
}

type FieldShellProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
};

function FieldShell({
  id,
  label,
  required = false,
  hint,
  error,
  children,
}: FieldShellProps) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-1.5 flex items-center justify-between gap-2 text-[12.5px] font-medium text-ink/80"
      >
        <span>
          {label}
          {required ? (
            <span className="ml-0.5 text-wine" aria-hidden="true">
              *
            </span>
          ) : null}
        </span>
        {hint ? (
          <span className="text-[11px] font-normal text-ink/45">{hint}</span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-xs leading-relaxed text-wine"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

type OrderDialogProps = {
  initialProductId?: string;
  products: Product[];
  coupons: Coupon[];
  bank: BankInfo;
  onClose: () => void;
};

export function OrderDialog({
  initialProductId,
  products,
  coupons,
  bank,
  onClose,
}: OrderDialogProps) {
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const submittingRef = useRef(false);

  const availableProducts = useMemo(
    () => products.filter((product) => product.inStock),
    [products],
  );

  const [form, setForm] = useState<FormState>(() => ({
    fullName: "",
    phone: "",
    productId:
      initialProductId &&
      availableProducts.some((p) => p.id === initialProductId)
        ? initialProductId
        : (availableProducts[0]?.id ?? ""),
    quantity: 1,
    address: "",
    note: "",
    couponCode: "",
    paymentMethod: "cod",
  }));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  const selectedProduct = useMemo(
    () =>
      availableProducts.find((p) => p.id === form.productId) ??
      availableProducts[0],
    [availableProducts, form.productId],
  );
  const subtotal = selectedProduct
    ? selectedProduct.price * form.quantity
    : 0;
  const couponResolution = resolveCoupon(coupons, form.couponCode, subtotal);
  const pricing = calculatePricing({
    unitPrice: selectedProduct?.price ?? 0,
    quantity: form.quantity,
    coupon: couponResolution.ok ? couponResolution.coupon : null,
  });
  const estimatedTotal = pricing.total;

  useEffect(() => {
    submittingRef.current = submitting;
  }, [submitting]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      const target =
        dialogRef.current?.querySelector<HTMLElement>("[data-autofocus]") ??
        dialogRef.current;
      target?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !submittingRef.current) {
        onClose();
        return;
      }
      if (event.key !== "Tab") {
        return;
      }
      const container = dialogRef.current;
      if (!container) {
        return;
      }
      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    if (confirmation) {
      successRef.current?.focus();
    }
  }, [confirmation]);

  const updateField = <K extends FieldName>(field: K, value: FormState[K]) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) =>
      previous[field] ? { ...previous, [field]: undefined } : previous,
    );
    if (formError) {
      setFormError(null);
    }
  };

  const handleBackdropClick = () => {
    if (!submittingRef.current) {
      onClose();
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current || !selectedProduct) {
      return;
    }

    setFormError(null);
    const parsed = orderSchema.safeParse({
      fullName: form.fullName,
      phone: form.phone,
      productId: form.productId,
      quantity: form.quantity,
      address: form.address,
      note: form.note,
      couponCode: form.couponCode,
      paymentMethod: form.paymentMethod,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "") as FieldName;
        if (FIELD_ORDER.includes(field) && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
      if (firstInvalid) {
        document.getElementById(`order-${firstInvalid}`)?.focus();
      }
      return;
    }

    setSubmitting(true);
    submittingRef.current = true;

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            order?: {
              id: string;
              productName?: string;
              quantity?: number;
              subtotal?: number;
              discount?: number;
              shippingFee?: number;
              total?: number;
              paymentMethod?: PaymentMethod;
            };
            fieldErrors?: FieldErrors;
            error?: string;
          }
        | null;

      if (!response.ok || !data?.ok || !data.order?.id) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setFormError(
          data?.error ??
            "Không thể gửi đơn hàng lúc này. Vui lòng thử lại hoặc gọi hotline để được hỗ trợ.",
        );
        return;
      }

      setConfirmation({
        orderId: data.order.id,
        productName: selectedProduct.name,
        quantity: form.quantity,
        subtotal: data.order.subtotal ?? subtotal,
        discount: data.order.discount ?? pricing.discount,
        shippingFee: data.order.shippingFee ?? pricing.shippingFee,
        total: data.order.total ?? estimatedTotal,
        paymentMethod: data.order.paymentMethod ?? form.paymentMethod,
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setFormError(
          "Yêu cầu gửi đơn đã quá thời gian chờ. Vui lòng thử lại.",
        );
      } else {
        setFormError(
          "Không thể kết nối đến hệ thống. Vui lòng kiểm tra kết nối mạng và thử lại.",
        );
      }
    } finally {
      window.clearTimeout(timeout);
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const hasErrors = (field: FieldName) => Boolean(errors[field]);

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-burgundy-deep/75 backdrop-blur-[3px]"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={handleBackdropClick}
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-dialog-title"
        tabIndex={-1}
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 26, scale: 0.985 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.34, ease: EASE_OUT }}
        className="relative z-10 flex max-h-[92svh] w-full max-w-[600px] flex-col overflow-hidden rounded-t-[28px] bg-ivory text-ink shadow-[0_30px_80px_rgba(0,0,0,0.45)] outline-none sm:rounded-[28px]"
      >
        {confirmation ? (
          <div
            ref={successRef}
            tabIndex={-1}
            className="flex-1 overflow-y-auto outline-none"
          >
            <div className="px-6 pb-2 pt-10 text-center sm:px-10">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/50 bg-gold/15 text-burgundy">
                <Check className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
              </div>
              <p className="mt-6 text-[10.5px] font-semibold uppercase tracking-[0.28em] text-wine">
                Xác nhận đặt hàng
              </p>
              <h2
                id="order-dialog-title"
                className="mt-2 font-display text-[2.3rem] leading-tight text-burgundy"
              >
                Đơn hàng đã được ghi nhận
              </h2>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink/65">
                Cảm ơn bạn đã chọn quà Tết VieTure. Chúng tôi sẽ sớm liên hệ
                qua số điện thoại của bạn để xác nhận đơn hàng.
              </p>
            </div>

            <div className="mx-6 mt-6 rounded-2xl border border-beige bg-white/65 p-5 sm:mx-10">
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/60">Mã đơn hàng</dt>
                  <dd className="font-semibold tracking-wide text-burgundy">
                    {confirmation.orderId}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/60">Sản phẩm</dt>
                  <dd className="text-right font-medium text-ink">
                    {confirmation.productName} × {confirmation.quantity}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/60">Tạm tính</dt>
                  <dd className="text-ink">{formatVnd(confirmation.subtotal)}</dd>
                </div>
                {confirmation.discount > 0 ? (
                  <div className="flex justify-between gap-4 text-[#4d6a3a]">
                    <dt>Giảm giá</dt>
                    <dd>-{formatVnd(confirmation.discount)}</dd>
                  </div>
                ) : null}
                {confirmation.shippingFee > 0 ? (
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink/60">Phí giao hàng</dt>
                    <dd className="text-ink">{formatVnd(confirmation.shippingFee)}</dd>
                  </div>
                ) : null}
                <div className="flex justify-between gap-4 border-t border-beige pt-3">
                  <dt className="text-ink/60">Tổng thanh toán</dt>
                  <dd className="font-display text-lg text-burgundy">
                    {formatVnd(confirmation.total)}
                  </dd>
                </div>
              </dl>
              {confirmation.paymentMethod === "transfer" ? (
                <div className="mt-4 rounded-xl border border-gold/35 bg-gold/10 p-4 text-left text-xs leading-relaxed text-ink/70">
                  <p className="font-semibold text-burgundy">Chuyển khoản ngân hàng</p>
                  {bank.accountNo ? (
                    <>
                      <p className="mt-1.5">
                        Ngân hàng: <span className="font-medium text-ink">{bank.name || bank.bin}</span>
                      </p>
                      <p>
                        Số tài khoản: <span className="font-semibold tracking-wide text-burgundy">{bank.accountNo}</span>
                      </p>
                      {bank.accountName ? (
                        <p>
                          Chủ tài khoản: <span className="font-medium text-ink">{bank.accountName}</span>
                        </p>
                      ) : null}
                      <p>
                        Nội dung: <span className="font-semibold text-burgundy">{confirmation.orderId}</span>
                      </p>
                      {bank.bin ? (
                        <Image
                          src={`https://img.vietqr.io/image/${bank.bin}-${bank.accountNo}-compact2.png?amount=${confirmation.total}&addInfo=${encodeURIComponent(confirmation.orderId)}`}
                          alt="Mã QR chuyển khoản"
                          width={180}
                          height={180}
                          unoptimized
                          className="mx-auto mt-3 rounded-xl border border-beige bg-white p-2"
                        />
                      ) : null}
                    </>
                  ) : (
                    <p className="mt-1.5">
                      VieTure sẽ liên hệ qua điện thoại để gửi thông tin chuyển khoản.
                    </p>
                  )}
                </div>
              ) : null}
            </div>

            <div className="px-6 pb-8 pt-6 sm:px-10">
              <Link
                href={`/tra-cuu-don?id=${encodeURIComponent(confirmation.orderId)}`}
                className="mb-3 inline-flex h-11 w-full items-center justify-center rounded-full border border-burgundy/20 text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
              >
                Tra cứu đơn hàng
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-burgundy text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-wine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Hoàn tất
              </button>
            </div>
          </div>
        ) : (
          <>
            <header className="relative border-b border-beige/80 px-6 py-5 sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-wine">
                    Đặt quà Tết 2027
                  </p>
                  <h2
                    id="order-dialog-title"
                    className="mt-1.5 font-display text-[2.2rem] leading-tight text-burgundy"
                  >
                    Đặt quà Tết
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Đóng biểu mẫu đặt hàng"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-beige text-ink/70 transition-colors hover:border-gold hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <Blossom
                variant="dao"
                className="pointer-events-none absolute right-16 top-4 hidden h-14 w-14 text-peach/60 sm:block"
              />
            </header>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex min-h-0 flex-1 flex-col"
            >
              {availableProducts.length === 0 || !selectedProduct ? (
                <div className="min-h-0 flex-1 overflow-y-auto px-6 py-10 text-center sm:px-8">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/50 bg-gold/15 text-burgundy">
                    <PackageX className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-burgundy">
                    Tạm hết hàng
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink/60">
                    Hiện chưa có sản phẩm nào sẵn sàng nhận đặt. Vui lòng quay
                    lại sau hoặc liên hệ hotline để được tư vấn.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-burgundy px-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-wine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    Đóng
                  </button>
                </div>
              ) : (
                <>
              <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-6 sm:px-8">
                {formError ? (
                  <div
                    role="alert"
                    className="rounded-xl border border-wine/25 bg-wine/8 px-4 py-3 text-sm leading-relaxed text-wine"
                  >
                    {formError}
                  </div>
                ) : null}

                <div className="grid gap-4 sm:grid-cols-2">
                  <FieldShell
                    id="order-fullName"
                    label="Họ và tên"
                    required
                    error={errors.fullName}
                  >
                    <input
                      id="order-fullName"
                      name="fullName"
                      data-autofocus
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(event) =>
                        updateField("fullName", event.target.value)
                      }
                      placeholder="Nguyễn Văn A"
                      maxLength={80}
                      aria-invalid={hasErrors("fullName") || undefined}
                      aria-describedby={
                        errors.fullName ? "order-fullName-error" : undefined
                      }
                      className={fieldClass(hasErrors("fullName"))}
                    />
                  </FieldShell>

                  <FieldShell
                    id="order-phone"
                    label="Số điện thoại"
                    required
                    error={errors.phone}
                  >
                    <input
                      id="order-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(event) =>
                        updateField("phone", event.target.value)
                      }
                      placeholder="0912 345 678"
                      maxLength={20}
                      aria-invalid={hasErrors("phone") || undefined}
                      aria-describedby={
                        errors.phone ? "order-phone-error" : undefined
                      }
                      className={fieldClass(hasErrors("phone"))}
                    />
                  </FieldShell>
                </div>

                <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
                  <FieldShell
                    id="order-productId"
                    label="Sản phẩm"
                    required
                    error={errors.productId}
                  >
                    <div className="relative">
                      <select
                        id="order-productId"
                        name="productId"
                        value={form.productId}
                        onChange={(event) =>
                          updateField("productId", event.target.value)
                        }
                        aria-invalid={hasErrors("productId") || undefined}
                        aria-describedby={
                          errors.productId
                            ? "order-productId-error"
                            : undefined
                        }
                        className={`${fieldClass(hasErrors("productId"))} appearance-none pr-9`}
                      >
                        {availableProducts.map((product) => (
                          <option key={product.id} value={product.id}>
                            {product.name} — {formatVnd(product.price)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/45"
                        aria-hidden="true"
                      />
                    </div>
                  </FieldShell>

                  <FieldShell
                    id="order-quantity"
                    label="Số lượng"
                    error={errors.quantity}
                  >
                    <div className="flex h-[46px] items-center rounded-xl border border-beige bg-white/75 focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/25">
                      <button
                        type="button"
                        aria-label="Giảm số lượng"
                        disabled={form.quantity <= 1}
                        onClick={() =>
                          updateField("quantity", Math.max(1, form.quantity - 1))
                        }
                        className="grid h-full w-11 place-items-center text-burgundy transition-colors hover:text-wine disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <input
                        id="order-quantity"
                        name="quantity"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={ORDER_QUANTITY_MAX}
                        value={form.quantity}
                        aria-label="Số lượng"
                        aria-invalid={hasErrors("quantity") || undefined}
                        aria-describedby={
                          errors.quantity ? "order-quantity-error" : undefined
                        }
                        onChange={(event) => {
                          const next = Number.parseInt(
                            event.target.value,
                            10,
                          );
                          updateField(
                            "quantity",
                            Number.isFinite(next)
                              ? Math.min(
                                  ORDER_QUANTITY_MAX,
                                  Math.max(1, next),
                                )
                              : 1,
                          );
                        }}
                        className="h-full w-12 bg-transparent text-center text-[15px] font-medium text-ink [appearance:textfield] focus-visible:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        aria-label="Tăng số lượng"
                        disabled={form.quantity >= ORDER_QUANTITY_MAX}
                        onClick={() =>
                          updateField(
                            "quantity",
                            Math.min(
                              ORDER_QUANTITY_MAX,
                              form.quantity + 1,
                            ),
                          )
                        }
                        className="grid h-full w-11 place-items-center text-burgundy transition-colors hover:text-wine disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </FieldShell>
                </div>

                <FieldShell
                  id="order-address"
                  label="Địa chỉ nhận quà"
                  required
                  error={errors.address}
                >
                  <textarea
                    id="order-address"
                    name="address"
                    rows={2}
                    autoComplete="street-address"
                    value={form.address}
                    onChange={(event) =>
                      updateField("address", event.target.value)
                    }
                    placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành phố"
                    maxLength={300}
                    aria-invalid={hasErrors("address") || undefined}
                    aria-describedby={
                      errors.address ? "order-address-error" : undefined
                    }
                    className={`${fieldClass(hasErrors("address"))} resize-none`}
                  />
                </FieldShell>

                <FieldShell
                  id="order-note"
                  label="Ghi chú"
                  hint="Không bắt buộc"
                  error={errors.note}
                >
                  <textarea
                    id="order-note"
                    name="note"
                    rows={2}
                    value={form.note}
                    onChange={(event) =>
                      updateField("note", event.target.value)
                    }
                    placeholder="Lời nhắn trên thiệp, thời gian nhận quà mong muốn..."
                    maxLength={500}
                    aria-invalid={hasErrors("note") || undefined}
                    aria-describedby={
                      errors.note ? "order-note-error" : undefined
                    }
                    className={`${fieldClass(hasErrors("note"))} resize-none`}
                  />
                </FieldShell>

                <FieldShell
                  id="order-couponCode"
                  label="Mã giảm giá"
                  hint="Không bắt buộc"
                  error={errors.couponCode ?? (!couponResolution.ok && form.couponCode.trim() ? couponResolution.message : undefined)}
                >
                  <input
                    id="order-couponCode"
                    name="couponCode"
                    value={form.couponCode}
                    onChange={(event) =>
                      updateField("couponCode", event.target.value.toUpperCase())
                    }
                    placeholder="TET2027"
                    maxLength={30}
                    className={fieldClass(hasErrors("couponCode") || (!couponResolution.ok && form.couponCode.trim().length > 0))}
                  />
                  {couponResolution.ok && couponResolution.coupon && pricing.discount > 0 ? (
                    <p className="mt-1.5 text-xs text-[#4d6a3a]">
                      Đã áp dụng mã {couponResolution.coupon.code}: giảm {formatVnd(pricing.discount)}
                    </p>
                  ) : null}
                </FieldShell>

                <fieldset>
                  <legend className="mb-1.5 text-[12.5px] font-medium text-ink/80">
                    Phương thức thanh toán
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {([
                      ["cod", "Thanh toán khi nhận hàng"],
                      ["transfer", "Chuyển khoản ngân hàng"],
                    ] as const).map(([value, label]) => (
                      <label
                        key={value}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                          form.paymentMethod === value
                            ? "border-gold bg-gold/10 text-burgundy"
                            : "border-beige bg-white/75 text-ink/70"
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={value}
                          checked={form.paymentMethod === value}
                          onChange={() => updateField("paymentMethod", value)}
                          className="h-4 w-4 accent-burgundy"
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="space-y-2 border-t border-beige pt-4 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-ink/60">
                      Tạm tính ({form.quantity} phần quà)
                    </span>
                    <span className="text-ink">{formatVnd(pricing.subtotal)}</span>
                  </div>
                  {pricing.discount > 0 ? (
                    <div className="flex items-center justify-between gap-4 text-[#4d6a3a]">
                      <span>Giảm giá ({couponResolution.ok ? couponResolution.coupon?.code : form.couponCode})</span>
                      <span>-{formatVnd(pricing.discount)}</span>
                    </div>
                  ) : null}
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-ink/60">Phí giao hàng</span>
                    <span className="text-ink">
                      {pricing.shippingFee === 0 ? "Miễn phí" : formatVnd(pricing.shippingFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-beige pt-3">
                    <span className="font-medium text-burgundy">Tổng thanh toán</span>
                    <span className="font-display text-xl text-burgundy">
                      {formatVnd(estimatedTotal)}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-ink/45">
                    Miễn phí giao hàng cho đơn từ 2.000.000₫ · phí giao hàng 30.000₫.
                  </p>
                </div>
              </div>

              <div className="border-t border-beige/80 bg-cream/50 px-6 py-4 sm:px-8">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-burgundy px-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-wine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      Đang gửi đơn...
                    </>
                  ) : (
                    <>
                      Gửi đơn đặt hàng
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="mt-3 text-center text-xs leading-relaxed text-ink/55">
                  VieTure sẽ liên hệ xác nhận đơn hàng qua số điện thoại của
                  bạn.
                </p>
              </div>
                </>
              )}
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
}

"use client";

import { useActionState, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ImageOff,
  LoaderCircle,
  Save,
  TriangleAlert,
} from "lucide-react";
import { createProductAction, updateProductAction } from "@/app/admin/actions";
import { initialProductFormState } from "@/lib/admin-action-state";
import { slugify } from "@/lib/slug";
import type { Product } from "@/lib/store/types";

const inputBase =
  "w-full rounded-xl border bg-white/80 px-3.5 py-2.5 text-[15px] text-ink transition-colors placeholder:text-ink/35 focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/25";

function fieldClass(hasError: boolean): string {
  return `${inputBase} ${hasError ? "border-wine/70" : "border-beige"}`;
}

function FieldShell({
  id,
  label,
  required = false,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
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

type ProductFormProps = {
  mode: "create" | "edit";
  product?: Product;
};

export function ProductForm({ mode, product }: ProductFormProps) {
  const action = mode === "create" ? createProductAction : updateProductAction;
  const [state, formAction, pending] = useActionState(
    action,
    initialProductFormState,
  );

  const [name, setName] = useState(product?.name ?? "");
  const [id, setId] = useState(product?.id ?? "");
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [originalPrice, setOriginalPrice] = useState(
    product?.originalPrice ? String(product.originalPrice) : "",
  );
  const [tag, setTag] = useState(product?.tag ?? "");
  const [image, setImage] = useState(product?.image ?? "");
  const [imageAlt, setImageAlt] = useState(product?.imageAlt ?? "");
  const [sortOrder, setSortOrder] = useState(
    product ? String(product.sortOrder) : "",
  );
  const [inStock, setInStock] = useState(product?.inStock ?? true);
  const [previewError, setPreviewError] = useState<string | null>(null);

  const errors = state.fieldErrors ?? {};
  const trimmedImage = image.trim();
  const showPreview =
    trimmedImage.startsWith("/") && previewError !== trimmedImage;

  const handleNameChange = (value: string) => {
    setName(value);
    if (mode === "create" && !slugTouched) {
      setId(slugify(value));
    }
  };

  return (
    <form action={formAction} className="mt-7 space-y-6" noValidate>
      {mode === "edit" && product ? (
        <input type="hidden" name="id" value={product.id} />
      ) : null}

      {state.error ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-wine/25 bg-wine/8 px-4 py-3.5 text-sm leading-relaxed text-wine"
        >
          <TriangleAlert
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>{state.error}</span>
        </div>
      ) : null}

      <section className="rounded-2xl border border-burgundy/10 bg-ivory p-5 shadow-[0_10px_30px_rgba(74,13,20,0.04)] sm:p-6">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
            Phần 01
          </p>
          <h2 className="mt-1.5 font-display text-2xl text-burgundy">
            Thông tin cơ bản
          </h2>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <FieldShell
              id="product-name"
              label="Tên sản phẩm"
              required
              error={errors.name}
            >
              <input
                id="product-name"
                name="name"
                value={name}
                onChange={(event) => handleNameChange(event.target.value)}
                placeholder="Hộp Quà An Khang"
                maxLength={120}
                aria-invalid={Boolean(errors.name) || undefined}
                aria-describedby={errors.name ? "product-name-error" : undefined}
                className={fieldClass(Boolean(errors.name))}
              />
            </FieldShell>
          </div>

          <FieldShell
            id="product-id"
            label="Mã sản phẩm (slug)"
            required
            hint={mode === "edit" ? "Không thể đổi mã" : "Tự sinh từ tên, có thể sửa"}
            error={errors.id}
          >
            {mode === "edit" ? (
              <input
                id="product-id"
                value={id}
                readOnly
                disabled
                className={`${fieldClass(Boolean(errors.id))} cursor-not-allowed bg-cream/60 text-ink/55`}
              />
            ) : (
              <input
                id="product-id"
                name="id"
                value={id}
                onChange={(event) => {
                  setSlugTouched(true);
                  setId(event.target.value.toLowerCase());
                }}
                placeholder="hop-qua-an-khang"
                maxLength={60}
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={Boolean(errors.id) || undefined}
                aria-describedby={errors.id ? "product-id-error" : undefined}
                className={fieldClass(Boolean(errors.id))}
              />
            )}
          </FieldShell>

          <FieldShell
            id="product-tag"
            label="Nhãn"
            hint="Không bắt buộc"
            error={errors.tag}
          >
            <input
              id="product-tag"
              name="tag"
              value={tag}
              onChange={(event) => setTag(event.target.value)}
              placeholder="Nổi bật"
              maxLength={30}
              aria-invalid={Boolean(errors.tag) || undefined}
              aria-describedby={errors.tag ? "product-tag-error" : undefined}
              className={fieldClass(Boolean(errors.tag))}
            />
          </FieldShell>

          <div className="sm:col-span-2">
            <FieldShell
              id="product-description"
              label="Mô tả"
              hint="Tối đa 600 ký tự"
              error={errors.description}
            >
              <textarea
                id="product-description"
                name="description"
                rows={3}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Mô tả ngắn về món quà..."
                maxLength={600}
                aria-invalid={Boolean(errors.description) || undefined}
                aria-describedby={
                  errors.description ? "product-description-error" : undefined
                }
                className={`${fieldClass(Boolean(errors.description))} resize-y`}
              />
            </FieldShell>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-burgundy/10 bg-ivory p-5 shadow-[0_10px_30px_rgba(74,13,20,0.04)] sm:p-6">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
            Phần 02
          </p>
          <h2 className="mt-1.5 font-display text-2xl text-burgundy">
            Giá bán &amp; hiển thị
          </h2>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <FieldShell
            id="product-price"
            label="Giá bán (₫)"
            required
            error={errors.price}
          >
            <input
              id="product-price"
              name="price"
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder="1280000"
              aria-invalid={Boolean(errors.price) || undefined}
              aria-describedby={errors.price ? "product-price-error" : undefined}
              className={fieldClass(Boolean(errors.price))}
            />
          </FieldShell>

          <FieldShell
            id="product-originalPrice"
            label="Giá gốc (₫)"
            hint="Không bắt buộc"
            error={errors.originalPrice}
          >
            <input
              id="product-originalPrice"
              name="originalPrice"
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              value={originalPrice}
              onChange={(event) => setOriginalPrice(event.target.value)}
              placeholder="1480000"
              aria-invalid={Boolean(errors.originalPrice) || undefined}
              aria-describedby={
                errors.originalPrice
                  ? "product-originalPrice-error"
                  : undefined
              }
              className={fieldClass(Boolean(errors.originalPrice))}
            />
          </FieldShell>

          <FieldShell
            id="product-sortOrder"
            label="Thứ tự hiển thị"
            hint="Bỏ trống = cuối danh sách"
            error={errors.sortOrder}
          >
            <input
              id="product-sortOrder"
              name="sortOrder"
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
              placeholder="5"
              aria-invalid={Boolean(errors.sortOrder) || undefined}
              aria-describedby={
                errors.sortOrder ? "product-sortOrder-error" : undefined
              }
              className={fieldClass(Boolean(errors.sortOrder))}
            />
          </FieldShell>
        </div>

        <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-burgundy/10 bg-cream/40 px-4 py-3 transition-colors hover:border-gold/40">
          <input
            type="checkbox"
            name="inStock"
            checked={inStock}
            onChange={(event) => setInStock(event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#4a0d14]"
          />
          <span>
            <span className="block text-sm font-medium text-ink">
              Đang bán — sẵn sàng nhận đặt hàng
            </span>
            <span className="mt-0.5 block text-xs leading-relaxed text-ink/55">
              Bỏ chọn để đánh dấu tạm hết hàng và ẩn khỏi biểu mẫu đặt hàng.
            </span>
          </span>
        </label>
      </section>

      <section className="rounded-2xl border border-burgundy/10 bg-ivory p-5 shadow-[0_10px_30px_rgba(74,13,20,0.04)] sm:p-6">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
            Phần 03
          </p>
          <h2 className="mt-1.5 font-display text-2xl text-burgundy">
            Hình ảnh
          </h2>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_11rem]">
          <div className="min-w-0 space-y-5">
            <FieldShell
              id="product-image"
              label="Đường dẫn ảnh"
              required
              hint="Bắt đầu bằng /images/..."
              error={errors.image}
            >
              <input
                id="product-image"
                name="image"
                value={image}
                onChange={(event) => setImage(event.target.value)}
                placeholder="/images/product-hop-qua-an-khang.jpg"
                maxLength={300}
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={Boolean(errors.image) || undefined}
                aria-describedby={
                  errors.image ? "product-image-error" : undefined
                }
                className={fieldClass(Boolean(errors.image))}
              />
            </FieldShell>

            <FieldShell
              id="product-imageAlt"
              label="Mô tả ảnh (alt)"
              hint="Không bắt buộc"
              error={errors.imageAlt}
            >
              <input
                id="product-imageAlt"
                name="imageAlt"
                value={imageAlt}
                onChange={(event) => setImageAlt(event.target.value)}
                placeholder="Giỏ quà Tết đan mây với hộp quà xanh thắt nơ"
                maxLength={200}
                aria-invalid={Boolean(errors.imageAlt) || undefined}
                aria-describedby={
                  errors.imageAlt ? "product-imageAlt-error" : undefined
                }
                className={fieldClass(Boolean(errors.imageAlt))}
              />
            </FieldShell>
          </div>

          <div>
            <p className="mb-1.5 text-[12.5px] font-medium text-ink/80">
              Xem trước
            </p>
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-beige bg-cream/60">
              {showPreview ? (
                <Image
                  key={trimmedImage}
                  src={trimmedImage}
                  alt=""
                  fill
                  unoptimized
                  sizes="176px"
                  className="object-cover"
                  onError={() => setPreviewError(trimmedImage)}
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 px-3 text-center text-ink/35">
                  <ImageOff className="h-6 w-6" aria-hidden="true" />
                  <span className="text-[11px] leading-relaxed">
                    {trimmedImage.startsWith("/")
                      ? "Không tải được ảnh"
                      : "Ảnh xem trước hiển thị khi đường dẫn bắt đầu bằng /"}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
        <Link
          href="/admin/san-pham"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-burgundy/20 px-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-burgundy transition-colors hover:border-burgundy hover:bg-burgundy/5"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Huỷ
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-burgundy px-7 text-[12px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-wine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-70"
        >
          {pending ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Đang lưu...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" aria-hidden="true" />
              {mode === "create" ? "Tạo sản phẩm" : "Lưu thay đổi"}
            </>
          )}
        </button>
      </div>
    </form>
  );
}

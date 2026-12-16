import Image from "next/image";
import { ArrowUpRight, PackageX } from "lucide-react";
import { OrderButton } from "@/components/order/OrderButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { formatVnd } from "@/lib/format";
import { getProducts } from "@/lib/store/products";

const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
];

export async function FeaturedProducts() {
  const products = await getProducts();
  const count = products.length;
  const countLabel = String(count).padStart(2, "0");

  return (
    <section
      id="bo-suu-tap"
      className="scroll-mt-24 bg-ivory py-20 text-ink sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal direction="down" y={18}>
              <Eyebrow>Bộ sưu tập 2027</Eyebrow>
            </Reveal>
            <Reveal delay={0.08} blur>
              <h2 className="mt-7 pb-[0.06em] pt-[0.06em] font-script text-[clamp(2.35rem,4.1vw,3.75rem)] leading-[1.42] text-burgundy">
                <span className="block">Tuyển tập quà Tết</span>
                <em className="block not-italic text-wine">tinh tuyển</em>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-5 md:pb-2">
            <Reveal delay={0.14} direction="right" x={28}>
              <p className="max-w-sm text-[15px] leading-[1.85] text-ink/60">
                {count > 0
                  ? `${count} tuyển tập được chọn lọc cho từng lời chúc — từ mâm quà truyền thống đến phong bao đỏ trao tay ngày đầu xuân.`
                  : "Các tuyển tập quà Tết đang được VieTure chuẩn bị và sẽ sớm ra mắt."}
              </p>
              <p className="mt-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/45">
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                {countLabel} tuyển tập
              </p>
            </Reveal>
          </div>
        </div>

        {count === 0 ? (
          <div className="mt-14 rounded-[2rem] border border-dashed border-burgundy/20 bg-white/40 px-6 py-16 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold-deep">
              <PackageX className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-2xl text-burgundy">
              Bộ sưu tập đang được cập nhật
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink/55">
              VieTure sẽ sớm giới thiệu những tuyển tập quà Tết 2027. Vui lòng
              quay lại sau.
            </p>
          </div>
        ) : (
          <div
            id="san-pham"
            className="mt-14 grid scroll-mt-28 grid-cols-1 gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-12"
          >
            {products.map((product, index) => (
              <Reveal
                key={product.id}
                delay={(index % 2) * 0.08}
                blur
                className={spans[index % spans.length]}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-burgundy/10 bg-white/60 shadow-[0_12px_36px_rgba(74,13,20,0.05)] transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/45 hover:shadow-[0_30px_60px_rgba(74,13,20,0.13)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 640px, (min-width: 640px) 46vw, 92vw"
                      className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-[1.35rem] border border-ivory/0 transition-colors duration-500 group-hover:border-ivory/50"
                    />
                    <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 font-editorial text-sm italic text-burgundy shadow-[0_6px_18px_rgba(36,23,20,0.12)] backdrop-blur-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {product.tag ? (
                      <span className="absolute right-4 top-4 rounded-full border border-wine/25 bg-ivory/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-wine shadow-[0_6px_18px_rgba(36,23,20,0.1)] backdrop-blur-sm">
                        {product.tag}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
                    <h3 className="font-display text-[1.7rem] leading-tight text-ink">
                      {product.name}
                    </h3>
                    <p className="mt-2 max-w-md text-[13.5px] leading-[1.75] text-ink/60">
                      {product.description}
                    </p>

                    <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <span className="font-display text-[1.55rem] leading-none text-burgundy">
                            {formatVnd(product.price)}
                          </span>
                          {product.originalPrice &&
                          product.originalPrice > product.price ? (
                            <>
                              <span className="text-[12px] text-ink/35 line-through">
                                {formatVnd(product.originalPrice)}
                              </span>
                              <span className="rounded-full bg-wine/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-wine">
                                -
                                {Math.round(
                                  (1 - product.price / product.originalPrice) *
                                    100,
                                )}
                                %
                              </span>
                            </>
                          ) : null}
                        </div>
                        <p className="mt-1.5 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                          <span
                            className={`h-1 w-1 rounded-full ${
                              product.inStock ? "bg-[#6d8b57]" : "bg-wine/60"
                            }`}
                            aria-hidden="true"
                          />
                          {product.inStock ? "Sẵn sàng giao quà" : "Tạm hết hàng"}
                        </p>
                      </div>

                      {product.inStock ? (
                        <OrderButton
                          productId={product.id}
                          className="group/btn inline-flex h-10 items-center gap-2 rounded-full border border-burgundy/25 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy transition-all duration-300 hover:border-burgundy hover:bg-burgundy hover:text-ivory"
                        >
                          Đặt mua
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </OrderButton>
                      ) : (
                        <span className="inline-flex h-10 items-center rounded-full border border-ink/15 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/40">
                          Tạm hết hàng
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <p className="mt-12 text-right text-[11px] leading-relaxed text-ink/40">
          * Hình ảnh và thông tin sản phẩm là dữ liệu mẫu, sẽ được cập nhật theo
          danh mục chính thức.
        </p>
      </div>
    </section>
  );
}

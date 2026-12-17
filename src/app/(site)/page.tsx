import { BrandStory } from "@/components/sections/BrandStory";
import { Faq } from "@/components/sections/Faq";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { OrderSteps } from "@/components/sections/OrderSteps";
import { Promotion } from "@/components/sections/Promotion";
import { Testimonials } from "@/components/sections/Testimonials";
import { Marquee } from "@/components/ui/Marquee";
import { faqs, siteConfig } from "@/data/site";
import { getProducts } from "@/lib/store/products";

function siteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://tet.vieturestudio.com"
  );
}

export default async function Home() {
  const products = await getProducts();
  const base = siteUrl();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteConfig.brand,
      url: base,
      logo: `${base}/images/og-cover.jpg`,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.contact.hotlineLabel,
        contactType: "customer service",
        areaServed: "VN",
        availableLanguage: "Vietnamese",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: siteConfig.title,
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: product.image.startsWith("/")
            ? `${base}${product.image}`
            : product.image,
          sku: product.id,
          brand: { "@type": "Brand", name: siteConfig.brand },
          offers: {
            "@type": "Offer",
            priceCurrency: "VND",
            price: product.price,
            availability: product.inStock
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
            url: `${base}/#bo-suu-tap`,
          },
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Marquee />
      <FeaturedProducts />
      <Promotion />
      <BrandStory />
      <Testimonials />
      <OrderSteps />
      <Faq />
      <FinalCta />
    </>
  );
}

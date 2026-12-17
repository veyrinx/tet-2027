import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { Analytics } from "@/components/analytics/Analytics";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  display: "swap",
});

const thuPhap = localFont({
  src: "./fonts/UTMThuPhapThienAn.woff2",
  variable: "--font-thu-phap",
  weight: "400",
  style: "normal",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tet.vieturestudio.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: siteConfig.brand,
  authors: [{ name: siteConfig.copyrightHolder }],
  creator: siteConfig.copyrightHolder,
  publisher: siteConfig.copyrightHolder,
  keywords: [...siteConfig.keywords],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/",
    siteName: siteConfig.brand,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "VieTure — Quà Tết 2027: Trao gửi yêu thương",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/images/og-cover.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#2e070b",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${thuPhap.variable} ${playfair.variable} ${manrope.variable}`}
    >
      <body className="bg-ivory font-sans text-ink antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

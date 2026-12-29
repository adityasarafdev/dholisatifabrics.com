import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-VTSHS7TWD5";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const siteUrl = "https://www.dholisatifabrics.com";
const siteName = "Shree Dholi Sati Fabrics";
const siteTitle =
  "Shree Dholi Sati Fabrics | Industrial Bags, Tarpaulins & Non-Woven Manufacturer in Patna, Bihar";
const siteDescription =
  "Manufacturer of industrial-grade bags, tarpaulins, non-woven rolls, HDPE/LDPE sheets, jute bags, and printed packaging. Bulk manufacturing with fast sampling and custom printing. Based in Patna, Bihar, with pan-India shipping.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f7f7f5",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  category: "Manufacturing",
  keywords: [
    "non-woven bags",
    "tarpaulin manufacturer",
    "HDPE bags",
    "HDPE rolls",
    "HDPE tarpaulin",
    "BOPP bags",
    "PP bags",
    "jute bags",
    "packaging pouches",
    "LDPE sheets",
    "delivery cargo bags",
    "loop handle bags",
    "shade nets",
    "industrial bags Patna",
    "fabric manufacturer Bihar",
    "bulk bag manufacturer India",
    "custom printed bags",
    "polypropylene niwar",
    "bag closer thread",
    "bag closer machine",
    "band sealer machine",
    "handheld inkjet printer",
    "stretch film",
    "LDPE liner bags",
    "BOPP labels",
    "non-woven box bags",
    "loop handle box bags",
    "pedal sealing machine",
    "digital weighing scale",
  ],
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/logo.jpeg",
        width: 750,
        height: 750,
        alt: siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/logo.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
  verification: {
    // google: "<google-search-console-verification-code>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geistSans.variable} suppressHydrationWarning>{children}</body>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </html>
  );
}

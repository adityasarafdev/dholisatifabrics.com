"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import styles from "./page.module.css";
import { ProductIcon } from "@/components/ProductIcon";
import { QuoteButton } from "@/components/QuoteForm";
import { whatsappLink } from "@/lib/contact";
import { googleSummary, reviews, type Review } from "@/data/reviews";

const productCategories = [
  { title: "Non Woven Bags", description: "Durable non-woven carry bags for retail and promotions.", slug: "non-woven-bag" },
  { title: "Non Woven Rolls", description: "Non-woven fabric rolls for printing and branding.", slug: "non-woven-fabric-roll" },
  { title: "BOPP Bags", description: "BOPP laminated bags with high-quality prints and strength.", slug: "bopp-bag" },
  { title: "HDPE Bags & Sacks", description: "Heavy-duty HDPE bags and sacks for industrial packaging.", slug: "hdpe-bag-sacks" },
  { title: "HDPE Rolls", description: "Premium HDPE rolls for packaging and protection.", slug: "hdpe-rolls" },
  { title: "HDPE Tarpaulin", description: "HDPE tarpaulin for industrial cover and protection.", slug: "hdpe-tarpaulin" },
  { title: "PP Bags", description: "Polypropylene bags for bulk, agriculture, and industrial use.", slug: "pp-bag" },
  { title: "Canvas Tarpaulin", description: "Heavy-duty canvas tarps for cover and transport.", slug: "canvas-tarpaulin" },
  { title: "Plastic Tarpaulin", description: "Waterproof plastic tarpaulins for cover and protection.", slug: "plastic-tarpaulin" },
  { title: "Shade Net (Construction Net)", description: "Protective construction shade nets for sites and scaffolding.", slug: "shade-net-construction-net" },
  { title: "Loop Handle Bags", description: "Loop-handle carry bags for retail durability and comfort.", slug: "loop-handle-bag" },
  { title: "D & W Cut Bags", description: "D-cut and W-cut non-woven bags ready for branding.", slug: "d-w-cut-bag" },
  { title: "Printed Masks", description: "Printed face masks for events and promotions.", slug: "printed-mask" },
  { title: "Jute Bags", description: "Eco-forward jute bags for merchandising and gifting.", slug: "jute-bags" },
  { title: "Cotton Canvas Conveyor Belt", description: "Durable cotton canvas conveyor belts for industrial use.", slug: "cotton-canvas-conveyor-belt" },
  { title: "Cotton Canvas Bags", description: "Strong cotton canvas bags for daily and retail use.", slug: "cotton-canvas-bag" },
  { title: "Hessian Cloth", description: "Hessian cloth rolls for packaging and industrial needs.", slug: "hessian-cloth" },
  { title: "Delivery Cargo Bags", description: "Extra-large cargo bags for e-commerce, courier, and logistics.", slug: "delivery-cargo-bags" },
  { title: "Packaging Pouches", description: "High-quality packaging pouches for food and consumer products.", slug: "packaging-pouches" },
  { title: "LDPE Sheets", description: "Strong, flexible LDPE sheets for industrial and commercial use.", slug: "ldpe-sheets" },
  { title: "Polypropylene Niwar", description: "Polypropylene niwar for webbing and support.", slug: "polypropylene-niwar" },
  { title: "Bag Closer Thread", description: "Premium cotton & polyester bag closer thread for high-speed machines.", slug: "bag-closer-thread" },
  { title: "Nylon Threads", description: "Nylon threads for stitching and reinforcement.", slug: "nylon-threads" },
  { title: "Non Woven Box Bags", description: "Printed non-woven box bags with side gusset for sweets and retail.", slug: "non-woven-box-bag" },
  { title: "Loop Handle Box Bags", description: "Non-woven box bags with stitched loop handles and side gusset.", slug: "loop-handle-box-bag" },
  { title: "HDPE Carry Bags", description: "Laminated woven HDPE carry bags with stitched handles.", slug: "hdpe-carry-bag" },
  { title: "Printed Cotton Shopping Bags", description: "Laminated cotton shopping bags with side gusset and custom print.", slug: "printed-cotton-shopping-bag" },
  { title: "Canvas Jumbo Bags", description: "Large canvas bags with lifting handles for grain and bulk storage.", slug: "canvas-jumbo-bag" },
  { title: "Canvas Wall Organizer", description: "Hanging canvas organizer with deep pockets for tools and supplies.", slug: "canvas-wall-organizer" },
  { title: "Laminated Cotton Cloth", description: "Cotton canvas cloth laminated on one side for bag making.", slug: "laminated-cotton-cloth" },
  { title: "LDPE Liner Bags", description: "Transparent LDPE liner bags for food, spices, and cartons.", slug: "ldpe-liner-bag" },
  { title: "Stretch Film Rolls", description: "Transparent stretch film rolls for pallet and carton wrapping.", slug: "stretch-film" },
  { title: "BOPP Printed Film Rolls", description: "Custom printed laminated film rolls for pouches and auto packing.", slug: "bopp-printed-film-roll" },
  { title: "BOPP Sticker Labels", description: "Water resistant BOPP sticker labels for bottles and jars.", slug: "bopp-sticker-labels" },
  { title: "Self-Adhesive Packaging Labels", description: "Printed self-adhesive labels on rolls for pouches, jars, and boxes.", slug: "self-adhesive-labels" },
  { title: "Bag Closer Sewing Machine", description: "Portable electric bag closer for PP, HDPE, jute, and paper sacks.", slug: "bag-closer-sewing-machine" },
  { title: "Continuous Band Sealer Machine", description: "Horizontal band sealer for continuous sealing of pouches and bags.", slug: "continuous-band-sealer-machine" },
  { title: "Vertical Band Sealer Machine", description: "Band sealer with stand for sealing standing pouches of loose products.", slug: "vertical-band-sealer-machine" },
  { title: "Pedal Sealing Machine", description: "Foot operated heat sealer that keeps both hands free for the bag.", slug: "pedal-sealing-machine" },
  { title: "Digital Platform Weighing Scale", description: "200 kg digital platform scale with stainless steel pan and handle.", slug: "digital-platform-weighing-scale" },
  { title: "Handheld Inkjet Printer", description: "Portable inkjet coder for batch, MFG, EXP dates, and QR codes.", slug: "handheld-inkjet-printer" },
];

const productSegments: { id: string; title: string; slugs: string[] }[] = [
  {
    id: "non-woven",
    title: "Non Woven",
    slugs: ["non-woven-bag", "loop-handle-bag", "d-w-cut-bag", "non-woven-box-bag", "loop-handle-box-bag", "non-woven-fabric-roll"],
  },
  {
    id: "bags-sacks",
    title: "Bags & Sacks",
    slugs: ["bopp-bag", "pp-bag", "hdpe-bag-sacks", "hdpe-carry-bag", "delivery-cargo-bags", "ldpe-liner-bag"],
  },
  {
    id: "jute-cotton-canvas-bags",
    title: "Jute, Cotton & Canvas Bags",
    slugs: ["jute-bags", "cotton-canvas-bag", "printed-cotton-shopping-bag", "canvas-jumbo-bag"],
  },
  {
    id: "cloth-canvas",
    title: "Cloth & Canvas Products",
    slugs: ["hessian-cloth", "laminated-cotton-cloth", "cotton-canvas-conveyor-belt", "canvas-wall-organizer"],
  },
  {
    id: "tarpaulins-nets",
    title: "Tarpaulins & Nets",
    slugs: ["hdpe-tarpaulin", "canvas-tarpaulin", "plastic-tarpaulin", "shade-net-construction-net"],
  },
  {
    id: "packaging",
    title: "Rolls, Films & Labels",
    slugs: ["hdpe-rolls", "ldpe-sheets", "stretch-film", "bopp-printed-film-roll", "packaging-pouches", "bopp-sticker-labels", "self-adhesive-labels"],
  },
  {
    id: "threads",
    title: "Threads & Accessories",
    slugs: ["bag-closer-thread", "nylon-threads", "polypropylene-niwar", "printed-mask"],
  },
  {
    id: "machines",
    title: "Machines & Equipment",
    slugs: ["bag-closer-sewing-machine", "continuous-band-sealer-machine", "vertical-band-sealer-machine", "pedal-sealing-machine", "digital-platform-weighing-scale", "handheld-inkjet-printer"],
  },
];

const productBySlug = new Map(productCategories.map((p) => [p.slug, p]));
const segmentedProducts = productSegments.map((segment) => ({
  ...segment,
  products: segment.slugs.map((slug) => {
    const product = productBySlug.get(slug);
    if (!product) throw new Error(`Unknown product in segment ${segment.id}: ${slug}`);
    return product;
  }),
}));

const unsegmented = productCategories.filter((p) => !productSegments.some((s) => s.slugs.includes(p.slug)));
if (unsegmented.length) {
  throw new Error(`Products missing a segment: ${unsegmented.map((p) => p.slug).join(", ")}`);
}

const quoteOptions = productCategories.map(({ slug, title }) => ({ slug, title }));

const whatsappUrl = whatsappLink("Hi, I'm interested in your products.");

const siteUrl = "https://www.dholisatifabrics.com";
const siteName = "Shree Dholi Sati Fabrics";

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}#business`,
  name: siteName,
  legalName: siteName,
  description:
    "Manufacturer of industrial bags, tarpaulins, non-woven rolls, HDPE/LDPE sheets, jute bags and printed packaging based in Patna, Bihar with pan-India shipping.",
  image: {
    "@type": "ImageObject",
    url: `${siteUrl}/logo.jpeg`,
    width: 750,
    height: 750,
  },
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/logo.jpeg`,
    width: 750,
    height: 750,
  },
  url: siteUrl,
  telephone: ["+91-9661870000", "+91-7903082781"],
  email: "dholisatifabrics89@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.5954,
    longitude: 85.1481,
  },
  hasMap:
    "https://www.google.com/maps/place/Shree+Dholi+Sati+Fabrics/@25.59545676802641,85.14813961617837",
  taxID: "10BLDPS1721F1ZP",
  vatID: "10BLDPS1721F1ZP",
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, Bank Transfer, UPI, Cheque",
  areaServed: { "@type": "Country", name: "India" },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-9661870000",
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+91-7903082781",
      contactType: "customer support",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  knowsAbout: [
    "Non-Woven Bags",
    "HDPE & LDPE Sheets",
    "Tarpaulin Manufacturing",
    "BOPP Bags",
    "Jute Bags",
    "Packaging Pouches",
    "Industrial Threads",
    "Packaging Labels",
    "Stretch Film",
    "Packaging Machines",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  inLanguage: "en-IN",
  publisher: { "@id": `${siteUrl}#business` },
};

const productCatalogJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${siteName} Product Catalogue`,
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  numberOfItems: productCategories.length,
  itemListElement: productCategories.map((category, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${siteUrl}/products/${category.slug}`,
    name: category.title,
  })),
};

const heroMetrics = [
  { value: `${productCategories.length}+`, label: "Products" },
  { value: "Bulk", label: "Manufacturing ready" },
  { value: "Fast", label: "Sampling turnaround" },
];

const trustStrip = [
  { icon: "mapPin", label: "Patna, Bihar · Pan-India shipping" },
  { icon: "award", label: "Established manufacturer" },
  { icon: "handshake", label: "Custom & bulk orders" },
  { icon: "checkCircle", label: "Quality inspected" },
];

const capabilities = [
  { icon: "ruler", title: "Custom sizing", description: "Tailored sizes, GSM options, lamination, and handle styles to match your application." },
  { icon: "printer", title: "Multi-colour printing", description: "Ready-stock multi-colour printing for campaigns, brand activation, and packaging." },
  { icon: "shield", title: "Reinforced stitching", description: "Industrial threads and reinforced seams engineered for load-bearing bags." },
  { icon: "droplet", title: "Weather-resistant", description: "Tarpaulins and covers built for outdoor logistics and industrial use." },
  { icon: "sparkles", title: "Rapid sampling", description: "Fast sample turnaround to validate print layouts and materials before scale." },
  { icon: "factory", title: "Bulk manufacturing", description: "End-to-end production with quality inspection at every stage." },
];

const processSteps = [
  { icon: "clipboard", title: "Consult", description: "Share your requirements: sizes, GSM, print specs, and quantities. We'll advise on the best material fit." },
  { icon: "packageOpen", title: "Sample", description: "Approve samples with your branding and materials. Fast turnaround so you can validate quickly." },
  { icon: "factory", title: "Manufacture", description: "Production runs at our facility with quality inspection at every step." },
  { icon: "send", title: "Deliver", description: "Securely packed and shipped pan-India. Bulk-ready logistics for predictable supply." },
];

function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span className={styles.stars} role="img" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => {
        // Fill each star fully, partly or not at all, so ratings like 4.6 show correctly.
        const fill = Math.max(0, Math.min(1, rating - (n - 1)));
        return (
          <span key={n} className={styles.star} style={{ width: size, height: size }}>
            <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={styles.starEmpty}>
              <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
            </svg>
            <span className={styles.starFill} style={{ width: `${fill * 100}%` }}>
              <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
                <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
              </svg>
            </span>
          </span>
        );
      })}
    </span>
  );
}

const REVIEWS_SHOWN = 3;

function ReviewCard({
  review,
  expanded = false,
  onToggle,
}: {
  review: Review;
  expanded?: boolean;
  onToggle?: () => void;
}) {
  const textRef = useRef<HTMLQuoteElement>(null);
  const [isCut, setIsCut] = useState(false);

  // Show Read more only when the text really runs past five lines at this width.
  useLayoutEffect(() => {
    const text = textRef.current;
    if (!text || expanded) return;
    const check = () => setIsCut(text.scrollHeight > text.clientHeight + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(text);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    <figure className={styles.reviewCard}>
      <div className={styles.reviewTop}>
        <Stars rating={review.rating} />
        <svg className={styles.reviewQuote} viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path d="M9.5 6C6.5 7.3 4.5 10 4.5 13.6V18h5.3v-5.2H7.3c.1-2.2 1.3-3.9 3.2-4.9L9.5 6zm9 0c-3 1.3-5 4-5 7.6V18h5.3v-5.2h-2.5c.1-2.2 1.3-3.9 3.2-4.9L18.5 6z" />
        </svg>
      </div>
      <blockquote ref={textRef} className={`${styles.reviewText} ${expanded ? "" : styles.reviewTextClamped}`}>
        {review.text}
      </blockquote>
      {(isCut || expanded) && (
        <button type="button" className={styles.reviewMore} onClick={onToggle} aria-expanded={expanded}>
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
      <figcaption className={styles.reviewAuthor}>
        <span className={styles.reviewAvatar} aria-hidden="true">
          {review.name.trim().charAt(0).toUpperCase()}
        </span>
        <span className={styles.reviewMeta}>
          <span className={styles.reviewName}>{review.name}</span>
          <span className={styles.reviewSource}>
            Google review{review.date ? ` · ${review.date}` : ""}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function pickHeroProducts() {
  return [...productCategories]
    .sort(() => Math.random() - 0.5)
    .slice(0, 4)
    .map((p) => ({ title: p.title, slug: p.slug }));
}

const defaultHeroProducts = [
  { title: "BOPP Bags", slug: "bopp-bag" },
  { title: "Packaging Pouches", slug: "packaging-pouches" },
  { title: "Non Woven Bags", slug: "non-woven-bag" },
  { title: "Jute Bags", slug: "jute-bags" },
];

export default function Home() {
  const [expandedImage, setExpandedImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const [heroProducts, setHeroProducts] =
    useState<{ title: string; slug: string }[]>(defaultHeroProducts);

  const [heroPaused, setHeroPaused] = useState(false);
  const [activeSegment, setActiveSegment] = useState("all");
  const segmentTabsRef = useRef<HTMLDivElement>(null);

  const [reviewStart, setReviewStart] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const [expandedReview, setExpandedReview] = useState<number | null>(null);
  const reviewMeasureRef = useRef<HTMLDivElement>(null);
  const [reviewCardHeight, setReviewCardHeight] = useState(0);
  const visibleReviews = Array.from({ length: Math.min(REVIEWS_SHOWN, reviews.length) }, (_, i) => {
    const index = (reviewStart + i) % reviews.length;
    return { review: reviews[index], index };
  });

  // Move the reviews along one at a time, pausing on hover or focus and for
  // visitors who prefer reduced motion.
  useEffect(() => {
    if (reviews.length <= REVIEWS_SHOWN || reviewsPaused || expandedReview !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setReviewStart((s) => (s + 1) % reviews.length), 6000);
    return () => clearInterval(id);
  }, [reviewsPaused, expandedReview]);

  // Give every card the same height: the tallest card with long reviews cut to five
  // lines. A hidden copy of all the reviews is measured at the current width, so the
  // box keeps one size (and does not flicker) as the reviews rotate. An opened
  // review can still grow past it.
  useLayoutEffect(() => {
    const measure = reviewMeasureRef.current;
    if (!measure) return;
    const update = () => {
      const tallest = Math.max(0, ...Array.from(measure.children, (card) => (card as HTMLElement).offsetHeight));
      setReviewCardHeight(tallest);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(measure);
    return () => observer.disconnect();
  }, []);

  const previewTriggerRef = useRef<HTMLElement | null>(null);
  const previewCloseRef = useRef<HTMLButtonElement>(null);

  const selectSegment = (id: string) => {
    setActiveSegment(id);
    const tabs = segmentTabsRef.current;
    const firstSegment = tabs?.nextElementSibling;
    if (tabs && firstSegment && firstSegment.getBoundingClientRect().top < tabs.getBoundingClientRect().bottom) {
      firstSegment.scrollIntoView({ block: "start" });
    }
  };

  // Start from the default tiles so server and client render the same HTML, then
  // rotate, pausing on hover and for visitors who prefer reduced motion.
  useEffect(() => {
    if (heroPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setHeroProducts(pickHeroProducts()), 4000);
    return () => clearInterval(id);
  }, [heroPaused]);

  const handleImageClick = (product: { title: string; slug: string }) => {
    previewTriggerRef.current = document.activeElement as HTMLElement | null;
    setExpandedImage({
      src: `/products/${product.slug}.jpg`,
      title: product.title,
    });
  };

  const closeModal = () => setExpandedImage(null);

  const isPreviewOpen = expandedImage !== null;

  useEffect(() => {
    if (!isPreviewOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedImage(null);
      // The close button is the only control in the preview, so keep focus on it.
      if (e.key === "Tab") {
        e.preventDefault();
        previewCloseRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    previewCloseRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "unset";
      previewTriggerRef.current?.focus();
    };
  }, [isPreviewOpen]);

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productCatalogJsonLd) }}
      />
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <Link href="/" className={styles.navLogo}>
            <Image src="/logo.jpeg" alt="Shree Dholi Sati Fabrics" width={36} height={36} className={styles.logoImage} />
            <span className={styles.navBrandName}>Shree Dholi Sati Fabrics</span>
          </Link>
          <div className={styles.navRight}>
            <Link href="/about" className={styles.navTextLink}>
              About
            </Link>
            <a
              href="/catalogue.pdf"
              download
              className={styles.navButtonOutline}
              aria-label="Download catalogue"
            >
              <ProductIcon name="download" size={16} strokeWidth={1.8} />
              <span className={styles.navButtonLabel}>Download Catalogue</span>
              <span className={styles.navButtonLabelShort}>Catalogue</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.navButtonOutline}
              aria-label="Message us on WhatsApp"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              <span className={styles.navButtonText}>WhatsApp</span>
            </a>
            <QuoteButton className={styles.navButton} productOptions={quoteOptions}>
              <span className={styles.navQuoteIcon}>
                <ProductIcon name="clipboard" size={16} strokeWidth={1.8} />
              </span>
              Get Quote
            </QuoteButton>
          </div>
        </div>
      </nav>

      <main className={styles.inner}>
        {/* HERO */}
        <section id="hero" className={styles.hero}>
          <div className={styles.heroBackdrop} aria-hidden="true" />
          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <div className={styles.heroEyebrow}>
                <span className={styles.heroEyebrowDot} aria-hidden="true" />
                Manufacturing & Printing
              </div>
              <h1 className={styles.heroTitle}>
                Reliable bags, tarpaulins, and materials for your business.
              </h1>
              <p className={styles.heroLead}>
                We manufacture and print high-strength bags, tarpaulins, and non-woven rolls for retail, logistics, and industrial use. Bulk orders, with fast sampling.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryCta} href="#products">
                  View products
                  <span aria-hidden="true">→</span>
                </a>
                <a className={styles.secondaryCta} href={whatsappUrl} target="_blank" rel="noreferrer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Talk on WhatsApp
                </a>
              </div>
              <div className={styles.heroMetrics}>
                {heroMetrics.map((m) => (
                  <div key={m.label} className={styles.metric}>
                    <div className={styles.metricValue}>{m.value}</div>
                    <div className={styles.metricLabel}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={styles.heroVisual}
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
            >
              {heroProducts.map((product, i) => (
                <div key={product.slug} className={styles.heroVisualThumb}>
                  <Image
                    src={`/products/${product.slug}.jpg`}
                    alt={product.title}
                    width={480}
                    height={480}
                    sizes="(max-width: 980px) 50vw, 25vw"
                    className={styles.heroVisualImage}
                    priority={i < 2}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className={styles.trustStrip}>
          {trustStrip.map((t) => (
            <div key={t.label} className={styles.trustItem}>
              <span className={styles.trustIcon}>
                <ProductIcon name={t.icon} size={16} strokeWidth={1.8} />
              </span>
              <span className={styles.trustLabel}>{t.label}</span>
            </div>
          ))}
        </section>

        {/* PRODUCTS */}
        <section id="products" className={styles.section}>
          <header className={styles.sectionHeader}>
            <div className={styles.sectionLabel}>
              <span className={styles.sectionNumber}>01</span>
              <span className={styles.sectionEyebrow}>Products</span>
            </div>
            <div>
              <h2 className={styles.sectionTitle}>Reliable products for daily use</h2>
              <p className={styles.sectionLead}>
                Practical bags, rolls, tarpaulins, and materials made to perform and stay professional.
              </p>
            </div>
          </header>

          <div ref={segmentTabsRef} className={styles.segmentTabs} role="group" aria-label="Filter products by segment">
            {[{ id: "all", title: "All products" }, ...productSegments].map((segment) => (
              <button
                key={segment.id}
                type="button"
                className={`${styles.segmentTab} ${activeSegment === segment.id ? styles.segmentTabActive : ""}`}
                aria-pressed={activeSegment === segment.id}
                onClick={(e) => {
                  selectSegment(segment.id);
                  e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                }}
              >
                {segment.title}
              </button>
            ))}
          </div>

          {segmentedProducts
            .filter((segment) => activeSegment === "all" || segment.id === activeSegment)
            .map((segment) => (
              <div key={segment.id} className={styles.segment}>
                <div className={styles.segmentHeader}>
                  <h3 className={styles.segmentTitle}>{segment.title}</h3>
                  <span className={styles.segmentCount}>
                    {segment.products.length} products
                  </span>
                </div>
                <div className={styles.productGrid}>
                  {segment.products.map((product) => (
                    <article key={product.slug} className={styles.productCard}>
                      <button
                        type="button"
                        className={styles.productImageWrapper}
                        onClick={() => handleImageClick(product)}
                        aria-label={`Preview ${product.title}`}
                      >
                        <Image
                          src={`/products/${product.slug}.jpg`}
                          alt={product.title}
                          width={640}
                          height={640}
                          sizes="(max-width: 760px) 50vw, (max-width: 1000px) 33vw, 25vw"
                          className={styles.productImage}
                        />
                      </button>
                      <div className={styles.productBody}>
                        <h4 className={styles.productTitle}>{product.title}</h4>
                        <p className={styles.productDescription}>{product.description}</p>
                        <Link href={`/products/${product.slug}`} className={styles.productLink}>
                          View details
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
        </section>

        {/* PROCESS */}
        <section id="process" className={styles.section}>
          <header className={styles.sectionHeader}>
            <div className={styles.sectionLabel}>
              <span className={styles.sectionNumber}>02</span>
              <span className={styles.sectionEyebrow}>How we work</span>
            </div>
            <div>
              <h2 className={styles.sectionTitle}>From conversation to delivery</h2>
              <p className={styles.sectionLead}>
                A simple, predictable process. We keep things transparent at every stage so your supply stays reliable.
              </p>
            </div>
          </header>

          <div className={styles.processGrid}>
            {processSteps.map((step, i) => (
              <div key={step.title} className={styles.processCard}>
                <div className={styles.processCardTop}>
                  <span className={styles.processNumber}>{(i + 1).toString().padStart(2, "0")}</span>
                  <span className={styles.processIcon}>
                    <ProductIcon name={step.icon} size={20} />
                  </span>
                </div>
                <h3 className={styles.processTitle}>{step.title}</h3>
                <p className={styles.processDescription}>{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CAPABILITIES */}
        <section id="capabilities" className={styles.section}>
          <header className={styles.sectionHeader}>
            <div className={styles.sectionLabel}>
              <span className={styles.sectionNumber}>03</span>
              <span className={styles.sectionEyebrow}>Capabilities</span>
            </div>
            <div>
              <h2 className={styles.sectionTitle}>Manufacturing & printing, end to end</h2>
              <p className={styles.sectionLead}>
                Quality checks at every stage, from raw material to finished print, so your supply stays reliable and your brand looks sharp.
              </p>
            </div>
          </header>

          <div className={styles.capabilityGrid}>
            {capabilities.map((c) => (
              <div key={c.title} className={styles.capabilityCard}>
                <span className={styles.capabilityIcon}>
                  <ProductIcon name={c.icon} size={22} />
                </span>
                <h3 className={styles.capabilityTitle}>{c.title}</h3>
                <p className={styles.capabilityDescription}>{c.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* REVIEWS: add reviews in src/data/reviews.ts */}
        <section id="reviews" className={styles.section}>
          <header className={styles.sectionHeader}>
            <div className={styles.sectionLabel}>
              <span className={styles.sectionNumber}>04</span>
              <span className={styles.sectionEyebrow}>Reviews</span>
            </div>
            <div>
              <h2 className={styles.sectionTitle}>What our customers say</h2>
              <p className={styles.sectionLead}>
                {reviews.length > 0
                  ? "Reviews from businesses we supply, as posted on Google."
                  : "See what businesses we supply say about us on Google."}
              </p>
            </div>
          </header>

          <div className={styles.reviewSummary}>
            {googleSummary.rating > 0 ? (
              <div className={styles.reviewScore}>
                <span className={styles.reviewScoreValue}>{googleSummary.rating.toFixed(1)}</span>
                <div>
                  <Stars rating={googleSummary.rating} size={20} />
                  <div className={styles.reviewScoreCount}>Rated on Google</div>
                </div>
              </div>
            ) : (
              <p className={styles.reviewSummaryText}>
                Customers rate and review us on Google Maps.
              </p>
            )}
            <div className={styles.reviewActions}>
              <a href={googleSummary.mapsUrl} target="_blank" rel="noreferrer" className={styles.primaryCta}>
                Read all reviews on Google
                <span aria-hidden="true">→</span>
              </a>
              {googleSummary.writeReviewUrl && (
                <a href={googleSummary.writeReviewUrl} target="_blank" rel="noreferrer" className={styles.secondaryCta}>
                  Write a review
                </a>
              )}
            </div>
          </div>

          {reviews.length > 0 && (
            <div
              className={styles.reviewCarousel}
              onMouseEnter={() => setReviewsPaused(true)}
              onMouseLeave={() => setReviewsPaused(false)}
              onFocus={() => setReviewsPaused(true)}
              onBlur={() => setReviewsPaused(false)}
            >
              {/* Hidden copy used only to measure the longest review. */}
              <div ref={reviewMeasureRef} className={`${styles.reviewGrid} ${styles.reviewMeasure}`} aria-hidden="true">
                {reviews.map((review, i) => (
                  <ReviewCard key={i} review={review} />
                ))}
              </div>
              <div
                className={styles.reviewGrid}
                style={reviewCardHeight ? { gridAutoRows: `minmax(${reviewCardHeight}px, auto)` } : undefined}
              >
                {visibleReviews.map(({ review, index }) => (
                  <ReviewCard
                    key={index}
                    review={review}
                    expanded={expandedReview === index}
                    onToggle={() => setExpandedReview((open) => (open === index ? null : index))}
                  />
                ))}
              </div>
              {reviews.length > REVIEWS_SHOWN && (
                <div className={styles.reviewDots}>
                  {reviews.map((review, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`${styles.reviewDot} ${i === reviewStart ? styles.reviewDotActive : ""}`}
                      onClick={() => {
                        setExpandedReview(null);
                        setReviewStart(i);
                      }}
                      aria-label={`Show reviews starting from ${review.name}`}
                      aria-current={i === reviewStart}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* CTA STRIP */}
        <section className={styles.ctaStrip}>
          <div className={styles.ctaStripPattern} aria-hidden="true" />
          <div className={styles.ctaStripContent}>
            <div className={styles.ctaStripEyebrow}>
              <span className={styles.ctaStripDot} aria-hidden="true" />
              Ready to manufacture
            </div>
            <h2 className={styles.ctaStripTitle}>Let&apos;s talk about your order.</h2>
            <p className={styles.ctaStripLead}>
              Samples, custom sizes, multi-colour printing, bulk shipments. Send us a message and we&apos;ll get back to you the same day.
            </p>
            <div className={styles.ctaStripActions}>
              <QuoteButton className={styles.ctaStripPrimary} productOptions={quoteOptions}>
                Get a quote
                <span aria-hidden="true">→</span>
              </QuoteButton>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className={styles.ctaStripSecondary}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Message on WhatsApp
              </a>
              <a href="mailto:dholisatifabrics89@gmail.com" className={styles.ctaStripSecondary}>
                Email us
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className={styles.section}>
          <header className={styles.sectionHeader}>
            <div className={styles.sectionLabel}>
              <span className={styles.sectionNumber}>05</span>
              <span className={styles.sectionEyebrow}>Contact</span>
            </div>
            <div>
              <h2 className={styles.sectionTitle}>Get in touch</h2>
              <p className={styles.sectionLead}>
                Talk to us about samples, custom sizes, printing, and bulk orders.
              </p>
            </div>
          </header>

          <div className={styles.contactGrid}>
            <div className={styles.contactDetails}>
              <div className={styles.contactBlock}>
                <div className={styles.contactLabel}>WhatsApp</div>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className={styles.contactValue}>
                  Message us on WhatsApp
                  <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className={styles.contactBlock}>
                <div className={styles.contactLabel}>Email</div>
                <a href="mailto:dholisatifabrics89@gmail.com" className={styles.contactValue}>
                  dholisatifabrics89@gmail.com
                </a>
              </div>
              <div className={styles.contactBlock}>
                <div className={styles.contactLabel}>Phone</div>
                <a href="tel:+919661870000" className={styles.contactValue}>+91 96618 70000</a>
                <a href="tel:+917903082781" className={styles.contactValue}>+91 79030 82781</a>
              </div>
              <div className={styles.contactBlock}>
                <div className={styles.contactLabel}>Compliance & Registration</div>
                <div className={styles.complianceRow}>
                  <span className={styles.complianceKey}>GSTIN</span>
                  <span className={styles.complianceValue}>10BLDPS1721F1ZP</span>
                  <span className={styles.complianceCheck} data-tooltip="Verified" role="img" aria-label="Verified" tabIndex={0}>
                    <ProductIcon name="checkCircle" size={14} strokeWidth={2.4} />
                  </span>
                </div>
                <div className={styles.complianceRow}>
                  <span className={styles.complianceKey}>PAN</span>
                  <span className={styles.complianceValue}>BLDPS1721F</span>
                  <span className={styles.complianceCheck} data-tooltip="Verified" role="img" aria-label="Verified" tabIndex={0}>
                    <ProductIcon name="checkCircle" size={14} strokeWidth={2.4} />
                  </span>
                </div>
                <div className={styles.complianceRow}>
                  <span className={styles.complianceKey}>IEC Compliant</span>
                  <span className={styles.complianceValue}>BLDPS1721F</span>
                  <span className={styles.complianceCheck} data-tooltip="Verified" role="img" aria-label="Verified" tabIndex={0}>
                    <ProductIcon name="checkCircle" size={14} strokeWidth={2.4} />
                  </span>
                </div>
                <div className={styles.complianceRow}>
                  <span className={styles.complianceKey}>Entity</span>
                  <span className={styles.complianceValue}>Proprietorship · Bihar, India</span>
                </div>
              </div>
            </div>
            <div className={styles.mapWrapper}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57572.553974751805!2d85.14813961617837!3d25.59545676802641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5f834e65de9b%3A0x34e0d8a7f8c5caf4!2sShree%20Dholi%20Sati%20Fabrics!5e0!3m2!1sen!2sin!4v1766150485587!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shree Dholi Sati Fabrics location"
              />
            </div>
          </div>
        </section>

        <footer className={styles.pageFooter}>
          <div className={styles.footerBrand}>
            <Image src="/logo.jpeg" alt="Shree Dholi Sati Fabrics" width={36} height={36} className={styles.logoImage} />
            <div>
              <div className={styles.footerBrandName}>Shree Dholi Sati Fabrics</div>
              <div className={styles.footerBrandTagline}>
                Industrial bags, tarpaulins, non-woven rolls, and printing.
              </div>
            </div>
          </div>
          <div className={styles.footerLinks}>
            <Link href="/about">About us</Link>
            <a href="#products">Products</a>
            <a href="#contact">Contact</a>
          </div>
          {/* The year can differ between the static build and the visitor's clock. */}
          <div className={styles.footerCopyright} suppressHydrationWarning>
            © {new Date().getFullYear()} Shree Dholi Sati Fabrics. All rights reserved.
          </div>
        </footer>
      </main>

      {expandedImage && (
        <div
          className={styles.modalOverlay}
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label={`${expandedImage.title} preview`}
        >
          <button ref={previewCloseRef} className={styles.closeButton} onClick={closeModal} aria-label="Close preview" type="button">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <Image src={expandedImage.src} alt={expandedImage.title} width={1200} height={1200} className={styles.modalImage} unoptimized />
          </div>
        </div>
      )}
    </div>
  );
}

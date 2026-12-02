import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://softsolution.agency"),
  title: {
    default: "SOFT SOLUTION – Premium 3D Digital Agency & Software House",
    template: "%s | SOFT SOLUTION",
  },
  description:
    "We build digital experiences that drive growth. Cutting-edge 3D web platforms, mobile apps, custom software development, digital marketing, and technical SEO.",
  keywords: [
    "Software Development Agency",
    "Digital Marketing Agency",
    "3D Web Development",
    "Three.js Agency",
    "Next.js Development",
    "Mobile App Development",
    "SEO Services",
    "UI UX Design",
    "SOFT SOLUTION",
  ],
  authors: [{ name: "SOFT SOLUTION Agency" }],
  creator: "SOFT SOLUTION",
  publisher: "SOFT SOLUTION",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://softsolution.agency",
    title: "SOFT SOLUTION – Premium 3D Digital Agency",
    description: "We build digital experiences that drive growth. 3D Web, Mobile Apps, SaaS & SEO.",
    siteName: "SOFT SOLUTION",
    images: [
      {
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "SOFT SOLUTION Digital Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SOFT SOLUTION – Premium 3D Digital Agency",
    description: "We build digital experiences that drive growth. 3D Web, Mobile Apps, SaaS & SEO.",
    creator: "@softsolution",
    images: ["https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "SOFT SOLUTION",
    url: "https://softsolution.agency",
    logo: "https://softsolution.agency/logo.png",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    description:
      "Modern technology agency providing innovative software development, mobile application development, web design, digital marketing and SEO services.",
    slogan: "WE BUILD DIGITAL EXPERIENCES THAT DRIVE GROWTH.",
    telephone: "+91-9719212742",
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
    },
    sameAs: [
      "https://twitter.com/softsolution",
      "https://linkedin.com/company/softsolution",
      "https://github.com/softsolution",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "SOFT SOLUTION Digital Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Website Development",
            description: "High-performance Next.js and Three.js 3D web platforms.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobile App Development",
            description: "iOS, Android and React Native applications.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Digital Marketing",
            description: "Data-driven performance media and paid acquisition.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SEO Services",
            description: "Technical SEO audits and top Google ranking strategies.",
          },
        },
      ],
    },
  };

  return (
    <html lang="en" className="dark bg-[#070B14]">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#070B14] text-white antialiased selection:bg-brand-purple selection:text-white min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow bg-[#070B14]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

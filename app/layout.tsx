import { ReactNode } from "react";

export const metadata = {
  title: "SweetSpot Tech",
  description: "SweetSpot aims to deliver innovative, high-performing, high-quality, and efficient services for an exceptional user experience.",
  keywords: [
    "sweetspot",
    "sweetspot tech",
    "tech solutions for businesses",
    "web development company",
    "mobile app development",
    "custom software solutions",
    "UI/UX design services",
    "cloud computing solutions",
    "digital transformation",
    "software development agency",
  ],
  robots: {
    index: true,
    follow: true,
  },
  icons: [
    { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    { url: "/favicon-64x64.png", sizes: "64x64", type: "image/png" },
  ],
  other: {
    "application/ld+json": JSON.stringify([
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "SweetSpot Tech",
        "url": "https://sweetspotech.com",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://sweetspotech.com/?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
    ]),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
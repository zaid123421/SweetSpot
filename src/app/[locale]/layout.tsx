import Script from "next/script";
import "./globals.css";
import { Raleway, Cairo } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";

const raleway = Raleway({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

const cairo = Cairo({
  weight: ["200","300","400","500","600","700","800","900","1000"],
  subsets: ["arabic"],
});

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon32x32.png" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon48x48.png" />
        <link rel="icon" type="image/png" sizes="64x64" href="/favicon64x64.png" />
      </head>
      <body>
        <NextIntlClientProvider>
          {children}
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-HPJ6PT1DC1"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-HPJ6PT1DC1');
            `}
          </Script>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

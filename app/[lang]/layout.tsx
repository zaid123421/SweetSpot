import Script from "next/script";
import "./globals.css";
import { Raleway, Cairo } from "next/font/google";
import { ReactNode } from "react";

const raleway = Raleway({
  weight: ["100", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-raleway",
});

const cairo = Cairo({
  weight: ["300", "400", "700", "900"],
  subsets: ["arabic"],
});

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>; 
}) {
  const { lang } = await params;
  const fontClass = lang === "ar" ? cairo.className : raleway.className;
  const direction = lang === "ar" ? "rtl" : "ltr";

  return (
    <div className={`${fontClass} ${raleway.variable} antialiased`} dir={direction}>
        {children}

        {/* Google Analytics */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-HPJ6PT1DC1" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-HPJ6PT1DC1');
          `}
        </Script>
    </div>
  );
}
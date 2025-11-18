'use client';

import { SectionProps } from "@/types/sections";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

export default function AboutSection({ id }: SectionProps) {
  const t = useTranslations("aboutSection");
  const locale = useLocale();

  return (
    <section
      id={id}
      aria-label="About Section"
      itemScope
      itemType="https://schema.org/AboutPage"
      className="relative scroll-mt-16 min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#0A1523] via-[#122B46] to-[#1D3A5F] mt-16 p-5">

      <div className="mb-8 md:mb-0 md:pr-12">

        <h2 className="text-4xl md:text-5xl font-bold mb-10 text-white flex justify-center gap-4 text-center"

        >
          <span className={`text-[#6ce9f8] ml-1 `}>
            {locale === "en" ? "About" : "نحن"}
          </span>
          {t(`title`)}
        </h2>

        <div className="flex flex-col lg:flex-row justify-between items-start max-w-full">
          <div className="hidden lg:block w-[400px] h-[400px] flex-shrink-0">
            <Image
              src="/about.webp"
              alt="about_image"
              width={400}
              height={400}
              priority
              // ❌ لا تستخدم blurDataURL نفس الصورة الكبيرة
              // ✔️ الأفضل إزالة placeholder تماماً أو وضع tiny blur
              placeholder="empty"
            />
          </div>

          <p
            className="max-w-[700px] leading-[1.7] text-white text-lg md:text-xl text-justify break-words"
            style={{
              direction: locale === "ar" ? "rtl" : "ltr",
            }}>
            {t("text")}
          </p>
        </div>

      </div>

    </section>
  );
}

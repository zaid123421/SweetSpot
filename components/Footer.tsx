"use client";

import Image from "next/image";

import { links } from "@/data/social_links";
import SocialLink from "./SocialLink";
import { useLocale, useTranslations } from "next-intl";

export default function Footer() {

  const t = useTranslations("footer");
  const locale = useLocale();

  return (
    <footer
      className="relative pt-[200px] overflow-hidden"
      style={{
          direction: locale === "ar" ? "rtl" : "ltr",
      }}
    >

      <div className="skewed-reversed"></div>

      <div className="flex flex-col items-center justify-center py-12">

        <Image
          src="/SweetSpot-logo-03.webp"
          alt="Logo"
          width={200}
          height={200}
          placeholder="blur"
          blurDataURL="/SweetSpot-logo-03.webp"
        />

        <div className="flex mt-5 text-white">
          {links.map((link, index) => (
            <SocialLink
              key={index}
              link={link.link}
              Icon={link.Icon}
            />
          ))}
        </div>

        <p className="text-white/70 mt-5 font-medium px-5 text-center">
          {t(`text`)}
        </p>

      </div>

    </footer>
  );
}

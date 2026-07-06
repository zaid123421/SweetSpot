"use client";

import Image from "next/image";
import { links } from "@/data/social_links";
import SocialLink from "./SocialLink";
import { Dictionary, Locale } from "@/lib/dictionary";
import Link from "next/dist/client/link";

interface FooterProps {
  dict: Dictionary["footer"];
  lang: Locale;
}

export default function Footer({ dict, lang }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative pt-[200px] overflow-hidden">
      <div className="skewed-reversed"></div>

      <div className="flex flex-col items-center justify-center py-12">
        <Link href={`/${lang}`} className="cursor-pointer">
          <Image
            src="/SweetSpot-logo-03.webp"
            alt="Logo"
            width={200}
            height={200}
            placeholder="blur"
            blurDataURL="/SweetSpot-logo-03.webp"
          />
        </Link>

        <div className="flex mt-5 text-white">
          {links.map((link, index) => (
            <SocialLink
              key={index}
              link={link.link}
              Icon={link.Icon}
            />
          ))}
        </div>

        <p 
          className="text-white/70 mt-5 font-medium px-5 text-center" 
          dir="ltr"
        >
          <span dir="ltr">© {currentYear} SweetSpot</span>
          <span> {dict.rights}</span>
        </p>
      </div>
    </footer>
  );
}
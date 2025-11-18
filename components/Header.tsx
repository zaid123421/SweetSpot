"use client";

import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

type Props = {
  activeSection: string;
};

export default function Header({ activeSection }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const t = useTranslations("Header");
  const sections = ["home", "services", "about", "process", "technologies", "contact"];

  const toggleLang = () => {
    const nextLocale = locale === "en" ? "ar" : "en";
    const hashIndex = location.href.indexOf("#");
    const hash = hashIndex !== -1 ? location.href.substring(hashIndex) : "";
    const newPath = pathname.replace(/^\/(en|ar)/, `/${nextLocale}`);
    router.replace(`${newPath}${hash}`, { scroll: false });
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-500 ease-in-out
        ${scrolled ? "bg-white shadow-md" : "bg-transparent"}
      `}
    >
      <nav className="container mx-auto flex justify-between items-center py-4 font-semibold px-4 md:px-6">
        {/* Logo */}
        <div>
          <Image
            src={scrolled ? "/SweetSpot-logo-01.webp" : "/SweetSpot-logo-03.webp"}
            alt="Logo"
            width={150}
            height={150}
            priority
            placeholder="blur"
            blurDataURL={scrolled ? "/SweetSpot-logo-01.webp" : "/SweetSpot-logo-03.webp"}
            className="transition-transform duration-500"
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 px-2">
          {sections.map((section) => {
            const isActive = activeSection === section;
            return (
              <a
                key={section}
                href={`#${section}`}
                className={`
                  transition-colors duration-500
                  ${
                    scrolled
                      ? isActive
                        ? "text-[#0AB3F6]"
                        : "text-black"
                      : isActive
                      ? "text-[#0AB3F6]"
                      : "text-white"
                  }
                  hover:text-[#0AB3F6]
                `}
              >
                {t(section)}
              </a>
            );
          })}

          {/* Language Button */}
          <button
            onClick={toggleLang}
            className={`
              border border-[2px] rounded-2xl p-2 text-xs font-medium transition-all cursor-pointer
              bg-[#0AB3F6] duration-300 border-[#0AB3F6] hover:bg-transparent
              text-white hover:text-[#0AB3F6]
            `}
          >
            {locale === "en" ? "AR" : "EN"}
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden relative">
          {menuOpen ? (
            <LuX
              className={`text-3xl cursor-pointer transition-colors ${scrolled ? "text-black" : "text-white"}`}
              onClick={() => setMenuOpen(false)}
            />
          ) : (
            <LuMenu
              className={`text-3xl cursor-pointer transition-colors ${scrolled ? "text-black" : "text-white"}`}
              onClick={() => setMenuOpen(true)}
            />
          )}

          {/* Dropdown Menu */}
          {menuOpen && (
            <div
              className="
                absolute right-0 mt-4 w-52 bg-gradient-to-br from-[#0AB3F6] to-[#1B1198]
                rounded-2xl shadow-xl p-4 flex flex-col gap-3 text-white text-lg
              "
            >
              {sections.map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-[#00e0ff] transition-colors"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}

              {/* Language Button in Mobile */}
              <button
                onClick={() => {
                  toggleLang();
                  setMenuOpen(false);
                }}
                className="cursor-pointer border border-white rounded-md text-center text-sm hover:bg-white hover:text-[#0AB3F6] transition-all"
              >
                {locale === "en" ? "AR" : "EN"}
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
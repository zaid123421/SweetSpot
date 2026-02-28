"use client";

import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dictionary, Locale } from "@/lib/dictionary";

type Props = {
  activeSection: string;
  dict: Dictionary["header"];
  lang: Locale;
};

export default function Header({ activeSection, dict, lang }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sections = [
    { id: "home", label: dict.home },
    { id: "services", label: dict.services },
    { id: "about", label: dict.about },
    { id: "process", label: dict.process },
    { id: "technologies", label: dict.technologies },
    { id: "contact", label: dict.contact },
  ];

  const toggleLangPath = () => {
    const segments = pathname.split("/");
    segments[1] = lang === "en" ? "ar" : "en";
    return segments.join("/");
  };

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
          <Link href={`/${lang}`} className="cursor-pointer"> 
          <Image
            src={scrolled ? "/SweetSpot-logo-01.webp" : "/SweetSpot-logo-03.webp"}
            alt="Logo"
            width={150}
            height={150}
            priority
            className="transition-transform duration-500"
          />
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 px-2">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`
                  transition-colors duration-500
                  ${scrolled 
                    ? isActive ? "text-[#0AB3F6]" : "text-black"
                    : isActive ? "text-[#0AB3F6]" : "text-white"}
                  hover:text-[#0AB3F6]
                `}
              >
                {section.label}
              </a>
            );
          })}

          {/* زر تغيير اللغة - الآن هو Link فعلي */}
          <Link
            href={toggleLangPath()}
            className="border border-[2px] rounded-2xl p-2 px-4 text-xs font-bold transition-all bg-[#0AB3F6] border-[#0AB3F6] text-white hover:bg-transparent hover:text-[#0AB3F6]"
          >
            {lang === "en" ? "العربية" : "English"}
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden relative">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <LuX className={`text-3xl ${scrolled ? "text-black" : "text-white"}`} />
            ) : (
              <LuMenu className={`text-3xl ${scrolled ? "text-black" : "text-white"}`} />
            )}
          </button>

          {/* Dropdown Menu */}
          {menuOpen && (
            <div className={`
              absolute mt-4 w-52 bg-gradient-to-br from-[#0AB3F6] to-[#1B1198] 
              rounded-2xl shadow-xl p-4 flex flex-col gap-3 text-white text-lg
              ${lang === "ar" ? "-left-0" : "right-0"} 
            `}>
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-[#00e0ff] transition-colors"
                >
                  {section.label}
                </a>
              ))}
              <Link
                href={toggleLangPath()}
                onClick={() => setMenuOpen(false)}
                className="cursor-pointer border border-white rounded-md text-center text-sm py-1 hover:bg-white hover:text-[#0AB3F6] transition-all"
              >
                {lang === "en" ? "العربية" : "English"}
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
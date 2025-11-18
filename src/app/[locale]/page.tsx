"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import HomeSection from "@/components/sections/HomeSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TechnologiesSection from "@/components/sections/TechnologiesSection";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Page() {
  const pathname = usePathname();
  const locale = pathname?.split("/")[1] === "ar" ? "ar" : "en";

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const html = document.documentElement;
    html.style.scrollBehavior = window.innerWidth <= 768 ? "smooth" : "auto";

    const sections = document.querySelectorAll("section");
    const links = document.querySelectorAll("a[href^='#']");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((section) => observer.observe(section));

    const scrollToSection = (target: HTMLElement) => {
      const header = document.querySelector("header") as HTMLElement | null;
      const offset = header ? header.offsetHeight : 0;
      const startY = window.scrollY;
      const targetY = target.getBoundingClientRect().top + startY - offset;
      const distance = Math.abs(targetY - startY);

      // مدة تعتمد على المسافة، بين 900 و 2000ms
      const duration = Math.min(Math.max(distance * 0.8, 900), 2000);

      const easeOut = (t: number) => 1 - Math.pow(1 - t, 3); // easing لطيف
      let startTime: number | null = null;

      const step = (time: number) => {
        if (!startTime) startTime = time;
        const progress = Math.min((time - startTime) / duration, 1);
        window.scrollTo(0, startY + (targetY - startY) * easeOut(progress));
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    };

    const handleClick = (e: Event) => {
      e.preventDefault();
      const href = (e.currentTarget as HTMLAnchorElement).getAttribute("href");
      if (!href?.startsWith("#")) return;
      const target = document.getElementById(href.substring(1));
      if (target) scrollToSection(target);
    };

    links.forEach((link) => link.addEventListener("click", handleClick));

    return () => {
      observer.disconnect();
      links.forEach((link) => link.removeEventListener("click", handleClick));
      html.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div className={locale === "en" ? "en" : "ar"}>
      <Header activeSection={activeSection} />
      <HomeSection id="home" />
      <ServicesSection id="services" />
      <AboutSection id="about" />
      <ProcessSection id="process" />
      <TechnologiesSection id="technologies" />
      <ContactSection id="contact" />
      <Footer />
    </div>
  );
}

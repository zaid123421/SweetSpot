'use client';

import { Dictionary } from "@/lib/dictionary";
import Typewriter from "typewriter-effect";
import { Raleway } from "next/font/google";

const raleway = Raleway({ subsets: ["latin"] });

interface HomeSectionProps {
  id: string;
  dict: Dictionary["home"];
}

export default function HomeSection({ id, dict }: HomeSectionProps) {
  return (
    <section
      id={id}
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-6"
    >
      <div className="skewed-bg"></div>

        <h1 className={`text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#6ce9f8] to-[#3B82F6] ${raleway.className}`}>
          SweetSpot
        </h1>

      {/* Typewriter - الآن يأخذ الجمل من ملف اللغة */}
      <div className="relative z-10 text-3xl font-bold my-7 text-white min-h-[1.5em]">
        <Typewriter
          options={{
            strings: dict.typewriter, // مصفوفة الجمل المترجمة
            autoStart: true,
            loop: true,
            delay: 30,
            deleteSpeed: 30,
          }}
        />
      </div>

      <p className="text-lg text-white max-w-2xl mb-[50px] z-10">
        {dict.description}
      </p>

      {/* Contact Link */}
      <div className="flex gap-4 z-10 relative">
        <a
          href="#contact"
          className="border border-[2px] border-[#0AB3F6] bg-[#0AB3F6] text-white px-6 py-3 rounded-lg hover:bg-transparent transition-colors duration-300"
        >
          {dict.contactBtn}
        </a>
      </div>
    </section>
  );
}
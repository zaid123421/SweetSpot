'use client';

import { Dictionary } from "@/lib/dictionary";
import Image from "next/image";

interface AboutSectionProps {
  id: string;
  dict: Dictionary["about"];
}

export default function AboutSection({ id, dict }: AboutSectionProps) {
  return (
    <section id={id} className="relative scroll-mt-16 min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#0A1523] via-[#122B46] to-[#1D3A5F] mt-16 p-5">
      <div className="mb-8 md:mb-0 md:pr-12">

        <h1 className="text-4xl md:text-5xl font-bold xl:pt-16 mb-8 text-white text-center">
          <span className="text-[#6ce9f8]">{dict.titleFirst}</span> {dict.titleSecond}
        </h1>

        <div className="flex flex-col lg:flex-row justify-between items-start max-w-full gap-10">
          <div className="hidden lg:block w-[400px] h-[400px] flex-shrink-0">
            <Image
              src="/about.webp"
              alt="about_image"
              width={400}
              height={400}
              priority
              className="object-contain"
            />
          </div>
          
          {/* النص المترجم */}
          <p className="max-w-[700px] leading-[1.8] text-white text-lg md:text-xl text-justify break-words">
            {dict.description}
          </p>
        </div>

      </div>
    </section>
  );
}
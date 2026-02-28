"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { stepsData } from "@/data/steps";
import { Dictionary } from "@/lib/dictionary";
import Step from "../Step";

interface ProcessSectionProps {
  id: string;
  dict: Dictionary["process"];
}

export default function ProcessSection({ id, dict }: ProcessSectionProps) {
  const [radius, setRadius] = useState(200);
  const [isMobile, setIsMobile] = useState(false);
  const center = 250;

  useEffect(() => {
    const updateLayout = () => {
      setIsMobile(window.innerWidth < 640);
      setRadius(window.innerWidth < 1024 ? 180 : 200);
    };
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  return (
    <section id={id} className="scroll-mt-16 my-[100px] relative min-h-screen flex flex-col items-center justify-start px-6 md:px-20 pt-10 pb-20">
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center w-full">
        {dict.titleFirst} <span className="text-[#0AB3F6]">{dict.titleSecond}</span>
      </h1>

      <div className={`${isMobile ? "grid grid-cols-2 gap-6" : "relative mt-2 w-[80vw] max-w-[500px] h-[80vw] max-h-[500px] hidden sm:block"}`}>
        
        {!isMobile && (
          <>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
              <Image src="/SweetSpot-logo-08.webp" width={125} height={125} alt="Logo" className="object-contain" />
            </div>
            <svg width="100%" height="100%" viewBox="0 0 500 500" className="absolute top-0 left-0">
              {stepsData.map((_, index) => {
                const nextIndex = (index + 1) % stepsData.length;
                const angle1 = (index / stepsData.length) * 2 * Math.PI - Math.PI / 2;
                const angle2 = (nextIndex / stepsData.length) * 2 * Math.PI - Math.PI / 2;
                const x1 = center + Math.cos(angle1) * radius;
                const y1 = center + Math.sin(angle1) * radius;
                const x2 = center + Math.cos(angle2) * radius;
                const y2 = center + Math.sin(angle2) * radius;
                return (
                  <path key={index} d={`M ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2}`} stroke="#0AB3F6" strokeWidth="2" fill="none" opacity="0.6" />
                );
              })}
            </svg>
          </>
        )}

        {stepsData.map((step, index) => {
          const translation = dict.steps[step.id as keyof typeof dict.steps];
          if (!translation) return null;

          const angle = (index / stepsData.length) * 2 * Math.PI - Math.PI / 2;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <Step
              key={index}
              Icon={step.Icon}
              title={translation.title}
              desc={translation.desc}
              x={x}
              y={y}
              isMobile={isMobile}
            />
          );
        })}
      </div>
    </section>
  );
}
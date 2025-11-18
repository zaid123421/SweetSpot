'use client';
import React from "react";
import { usePathname } from "next/navigation";

type StepProps = {
  Icon: React.ElementType;
  title: string;
  desc?: string;
  x?: number;
  y?: number;
  isMobile?: boolean;
};

function Step({ Icon, title, desc, x = 0, y = 0, isMobile = false }: StepProps) {
  const pathname = usePathname();
  const locale = pathname?.split("/")[1] === "ar" ? "ar" : "en";

  return (
    <div
      className={`bg-white flex flex-col items-center justify-center text-center ${
        isMobile ? "shadow-md rounded-xl p-4 border border-[#0AB3F6]/20" : "absolute transition-transform duration-300 z-10"
      }`}
      style={
        
        !isMobile
          ? {
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: "translate(-50%, -50%)",
              direction: locale === "ar" ? "rtl" : "ltr",
            }
          : undefined
      }
    >
      <div
        className={`w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-white shadow-md rounded-full border border-[#0AB3F6]/40 text-xl sm:text-2xl text-[#0AB3F6] ${
          !isMobile ? "hover:shadow-[#0AB3F6]/30 hover:-translate-y-1 transition-all duration-300" : ""
        }`}
      >
        <Icon />
      </div>

      <span className="w-[121px] mt-2 text-sm sm:text-base font-bold text-gray-800">
        {title}
      </span>

      {desc && (
        <p className={`text-xs sm:text-sm text-gray-500 font-medium leading-tight whitespace-pre-line ${isMobile ? "" : "hidden sm:block"}`}>
          {desc}
        </p>
      )}
    </div>
  );
}

export default React.memo(Step);

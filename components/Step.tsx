"use client";
import React from "react";

type StepProps = {
  Icon: React.ElementType;
  title: string;
  desc?: string; // تم التعديل إلى string
  x?: number;
  y?: number;
  isMobile?: boolean;
};

function Step({ Icon, title, desc, x = 0, y = 0, isMobile = false }: StepProps) {
  const content = (
    <>
      <div className={`flex items-center justify-center bg-white shadow-md rounded-full border border-[#0AB3F6]/40 text-[#0AB3F6] transition-all duration-300 hover:-translate-y-1 ${isMobile ? "w-12 h-12 text-xl mb-2" : "w-12 h-12 sm:w-14 sm:h-14 text-xl sm:text-2xl"}`}>
        <Icon />
      </div>
      <h3 className={`font-bold text-gray-800 ${isMobile ? "w-[120px] text-sm" : "w-[121px] mt-2 text-sm sm:text-base"}`}>
        {title}
      </h3>
      {desc && (
        <p className={`text-gray-500 whitespace-pre-line ${isMobile ? "text-xs mt-1" : "text-xs sm:text-sm font-medium leading-tight hidden sm:block w-[150px] mt-1"}`}>
          {desc}
        </p>
      )}
    </>
  );

  if (isMobile) {
    return (
      <div className="flex flex-col items-center text-center bg-white shadow-md rounded-xl p-4 border border-[#0AB3F6]/20">
        {content}
      </div>
    );
  }

  return (
    <div
      className="bg-white absolute flex flex-col items-center justify-center text-center transition-transform duration-300 z-10"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: "translate(-50%, -50%)",
      }}
    >
      {content}
    </div>
  );
}

export default React.memo(Step);
'use client';

import ServiceCard from "../ServiceCard";
import { servicesData } from "@/data/services"; 
import { Dictionary } from "@/lib/dictionary";

interface ServicesSectionProps {
  id: string;
  dict: Dictionary["services"];
}

export default function ServicesSection({ id, dict }: ServicesSectionProps) {
  if (!dict || !dict.items) return null;

  return (
    <section
      id={id}
      className="relative z-10 scroll-mt-24 mt-[155px] md:pb-[155px] min-h-screen flex flex-col items-center justify-center px-6 md:px-20"
    >
      <h1 className="text-4xl md:text-5xl font-bold mb-8 mt-8 md:mt-0">
        {dict.titleFirst} <span className="text-[#0AB3F6] mx-1">{dict.titleSecond}</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {servicesData.map((service, index) => {
          // 2. محاولة جلب الترجمة
          const translation = dict.items[service.id as keyof typeof dict.items];

          // 3. فحص: إذا كانت الترجمة مفقودة لهذا الـ ID، لا ترسم الكرت لتجنب الخطأ
          if (!translation) {
            console.warn(`Translation missing for ID: ${service.id}`);
            return null;
          }

          return (
            <ServiceCard
              key={index}
              Icon={service.Icon}
              title={translation.title}
              description={translation.description}
            />
          );
        })}
      </div>
    </section>
  );
}
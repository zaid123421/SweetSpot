import { getDictionary, Locale } from "@/lib/dictionary";
import HomeContent from "@/components/HomeContent";

interface PageProps {
  params: Promise<{ lang: Locale }>;
}

export async function generateStaticParams() {
  return [
    { lang: 'en' },
    { lang: 'ar' }
  ];
}

export const dynamicParams = false;

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return <HomeContent dict={dict} lang={lang} />;
}
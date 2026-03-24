import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Sắc Việt - Cultural Collectibles',
  description: 'Vietnamese cultural blindbox collectibles inspired by traditional clothing and culture.',
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ lang: 'vi' }, { lang: 'en' }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  
  if (lang !== 'vi' && lang !== 'en') {
    notFound();
  }

  return (
    <>
      <Navbar lang={lang} />
      <div className="flex-grow">{children}</div>
      <Footer lang={lang} />
    </>
  );
}

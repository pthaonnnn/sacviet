import { BlindboxCard } from '@/components/BlindboxCard';

export default async function ShopPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = {
    vi: {
      title: 'Cửa Hàng',
      subtitle: 'Sở hữu ngay những tác phẩm nghệ thuật thu nhỏ mang đậm bản sắc văn hóa Việt Nam.',
    },
    en: {
      title: 'Shop',
      subtitle: 'Own these miniature masterpieces deeply rooted in Vietnamese cultural identity.',
    },
  }[lang as 'vi' | 'en'];

  return (
    <div className="min-h-screen bg-silk-white">
      {/* Header */}
      <div className="bg-mist-pink py-24 text-center border-b border-lotus-pink/30">
        <h1 className="font-serif text-5xl md:text-6xl font-bold text-silk-red mb-6">{t.title}</h1>
        <p className="text-xl text-secondary-text max-w-2xl mx-auto px-4">{t.subtitle}</p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <BlindboxCard lang={lang} />
      </div>
    </div>
  );
}

import { blindbox } from '@/data/products';
import Image from 'next/image';
import Link from 'next/link';

export async function generateStaticParams() {
  const paths = [];
  for (const lang of ['vi', 'en']) {
    for (const figure of blindbox.figures) {
      paths.push({ lang, slug: figure.id });
    }
  }
  return paths;
}

export default async function FigurePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  
  const figure = blindbox.figures.find((f) => f.id === slug);

  if (!figure) {
    return <div>Figure not found</div>;
  }

  const data = figure[lang as 'vi' | 'en'];
  const t = {
    vi: {
      story: 'Câu Chuyện Nhân Vật',
      backToCollection: 'Quay lại Bộ Sưu Tập',
      rarity: 'Độ hiếm',
      normal: 'Thường',
      secret: 'Bí mật',
    },
    en: {
      story: 'Character Story',
      backToCollection: 'Back to Collection',
      rarity: 'Rarity',
      normal: 'Normal',
      secret: 'Secret',
    },
  }[lang as 'vi' | 'en'];

  const isSecret = figure.rarity === 'secret';

  return (
    <div className="min-h-screen bg-silk-white py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <Link 
        href={`/${lang}/collection`}
        className="inline-flex items-center text-secondary-text hover:text-silk-red transition-colors mb-12 font-medium"
      >
        &larr; {t.backToCollection}
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-24">
        {/* Left: Image */}
        <div className={`relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border ${isSecret ? 'bg-imperial-gold/10 border-imperial-gold/50' : 'bg-mist-pink/20 border-lotus-pink/30'}`}>
          {isSecret && (
            <div className="absolute top-6 right-6 z-10 bg-imperial-gold text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
              SECRET EDITION
            </div>
          )}
          <Image
            src={figure.image}
            alt={data.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Right: Details */}
        <div className="flex flex-col justify-center">
          <div className="mb-4">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${isSecret ? 'bg-imperial-gold text-white' : 'bg-mist-pink text-silk-red'}`}>
              {t.rarity}: {figure.rarity === 'secret' ? t.secret : t.normal}
            </span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-text mb-6 leading-tight">
            {data.name}
          </h1>
          <p className="text-xl text-secondary-text mb-12 leading-relaxed">
            {data.shortDesc}
          </p>
          
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-mist-pink">
            <h2 className="font-serif text-2xl font-bold text-jade-green mb-4">{t.story}</h2>
            <p className="text-lg text-secondary-text leading-relaxed">
              {data.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

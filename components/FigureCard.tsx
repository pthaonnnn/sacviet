import Image from 'next/image';
import Link from 'next/link';
import { blindbox } from '@/data/products';

type Figure = typeof blindbox.figures[0];

export function FigureCard({ figure, lang }: { figure: Figure, lang: string }) {
  const data = figure[lang as 'vi' | 'en'];
  const t = {
    vi: { viewStory: 'Xem chi tiết', possibleFigure: 'Nhân vật có thể nhận' },
    en: { viewStory: 'View Details', possibleFigure: 'Possible Figure' }
  }[lang as 'vi' | 'en'];

  const isSecret = figure.rarity === 'secret';

  return (
    <div className={`group relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border ${isSecret ? 'border-imperial-gold/50' : 'border-lotus-pink/20'}`}>
      {isSecret && (
        <div className="absolute top-4 right-4 z-10 bg-imperial-gold text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
          SECRET EDITION
        </div>
      )}
      <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-sm text-secondary-text text-xs font-medium px-2 py-1 rounded-md shadow-sm border border-mist-pink">
        {t.possibleFigure}
      </div>
      <div className="relative aspect-square overflow-hidden bg-mist-pink/30">
        <Image
          src={figure.image}
          alt={data.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-serif text-xl font-bold text-primary-text mb-2 line-clamp-2">
          {data.name}
        </h3>
        <p className="text-secondary-text text-sm mb-4 flex-grow line-clamp-2">
          {data.shortDesc}
        </p>
        <div className="flex items-center justify-center mt-auto pt-4 border-t border-mist-pink">
          <Link 
            href={`/${lang}/collection/${figure.id}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors w-full text-center ${
              isSecret 
                ? 'bg-imperial-gold/10 text-imperial-gold hover:bg-imperial-gold hover:text-white' 
                : 'bg-mist-pink text-silk-red hover:bg-silk-red hover:text-white'
            }`}
          >
            {t.viewStory}
          </Link>
        </div>
      </div>
    </div>
  );
}

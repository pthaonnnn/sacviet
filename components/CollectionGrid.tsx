import { blindbox } from '@/data/products';
import { FigureCard } from './FigureCard';

export function CollectionGrid({ lang }: { lang: string }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {blindbox.figures.map((figure) => (
        <FigureCard key={figure.id} figure={figure} lang={lang} />
      ))}
    </div>
  );
}

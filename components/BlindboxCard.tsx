import Image from 'next/image';
import Link from 'next/link';
import { blindbox } from '@/data/products';

export function BlindboxCard({ lang }: { lang: string }) {
  const data = blindbox[lang as 'vi' | 'en'];
  const t = {
    vi: { 
      buyNow: 'Đặt hàng qua Messenger',
      viewDetails: 'Xem chi tiết'
    },
    en: { 
      buyNow: 'Order via Messenger',
      viewDetails: 'View Details'
    }
  }[lang as 'vi' | 'en'];

  return (
    <div className="group relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-lotus-pink/20 max-w-md mx-auto">
      <div className="relative aspect-square overflow-hidden bg-mist-pink/30">
        <Image
          src={blindbox.image}
          alt={data.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow text-center">
        <h3 className="font-serif text-2xl font-bold text-primary-text mb-2 line-clamp-2">
          {data.name}
        </h3>
        <p className="text-secondary-text text-sm mb-6 flex-grow line-clamp-2">
          {data.shortDesc}
        </p>
        <div className="flex flex-col items-center justify-between mt-auto pt-4 border-t border-mist-pink gap-4">
          <span className="font-bold text-2xl text-silk-red">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(blindbox.price)}
          </span>
          <Link
            href={`/${lang}/product/gam-xua-van-nguyet`}
            className="w-full px-6 py-3 rounded-full text-lg font-bold transition-colors border-2 border-silk-red text-silk-red hover:bg-silk-red/5 text-center"
          >
            {t.viewDetails}
          </Link>
          <a 
            href="https://m.me/61584027248073"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-6 py-3 rounded-full text-lg font-bold transition-colors bg-silk-red text-white hover:bg-silk-red/90 shadow-md"
          >
            {t.buyNow}
          </a>
        </div>
      </div>
    </div>
  );
}

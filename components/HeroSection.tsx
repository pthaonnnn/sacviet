import Image from 'next/image';
import Link from 'next/link';

export function HeroSection({ lang }: { lang: string }) {
  const t = {
    vi: {
      title: 'Blindbox văn hóa Việt Nam',
      subtitle: 'Gấm Xưa Vấn Nguyệt – Ngàn năm áo mũ người phụ nữ Việt Nam',
      explore: 'Khám phá Bộ sưu tập',
      shop: 'Đặt hàng qua Messenger',
    },
    en: {
      title: 'Vietnamese Cultural Blindbox Collectibles',
      subtitle: 'Ancient Brocade & Moon – A Thousand Years of Vietnamese Women\'s Attire',
      explore: 'Explore Collection',
      shop: 'Order via Messenger',
    },
  }[lang as 'vi' | 'en'];

  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://res.cloudinary.com/sacviet/image/upload/v1773482433/%E1%BA%A2nh_b%C3%ACa_hero_section___gemini_xzxuph.png"
          alt="Sắc Việt Hero Background"
          fill
          className="object-cover object-center brightness-75"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-silk-white via-transparent to-transparent" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg leading-tight">
          {t.title}
        </h1>
        <p className="text-xl md:text-2xl text-mist-pink mb-10 font-medium drop-shadow-md">
          {t.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href={`/${lang}/collection`}
            className="px-8 py-4 rounded-full bg-silk-white text-silk-red font-bold text-lg hover:bg-mist-pink transition-colors shadow-lg"
          >
            {t.explore}
          </Link>
          <a 
            href="https://m.me/61584027248073"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full bg-silk-red text-white font-bold text-lg hover:bg-silk-red/90 transition-colors shadow-lg"
          >
            {t.shop}
          </a>
        </div>
      </div>
    </section>
  );
}

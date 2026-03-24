import { HeroSection } from '@/components/HeroSection';
import { CollectionGrid } from '@/components/CollectionGrid';
import Image from 'next/image';
import Link from 'next/link';

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = {
    vi: {
      introTitle: 'Sắc Việt – Tinh Hoa Văn Hóa',
      introDesc: 'Sắc Việt là thương hiệu đồ chơi nghệ thuật (art toy) mang đậm bản sắc văn hóa Việt Nam. Mỗi hộp mù (blindbox) là một tác phẩm nghệ thuật thu nhỏ, kể lại những câu chuyện lịch sử và văn hóa thông qua trang phục truyền thống.',
      featuredTitle: 'Các Nhân Vật Trong Bộ Sưu Tập',
      featuredDesc: 'Gấm Xưa Vấn Nguyệt – Ngàn năm áo mũ người phụ nữ Việt Nam',
      storyTitle: 'Câu Chuyện Văn Hóa',
      storyDesc: 'Khám phá hành trình nghìn năm của trang phục Việt Nam, từ chiếc yếm đào e ấp thời Lý đến tà áo dài thướt tha thời hiện đại.',
      readMore: 'Đọc thêm',
      experienceTitle: 'Trải Nghiệm Hộp Mù',
      experienceDesc: 'Mở hộp - Khám phá nhân vật - Sưu tập trọn bộ',
      ctaTitle: 'Bắt Đầu Bộ Sưu Tập Của Bạn',
      ctaButton: 'Đặt hàng qua Messenger',
    },
    en: {
      introTitle: 'Sắc Việt – Cultural Essence',
      introDesc: 'Sắc Việt is an art toy brand deeply rooted in Vietnamese cultural identity. Each blindbox is a miniature masterpiece, telling historical and cultural stories through traditional attire.',
      featuredTitle: 'Characters in the Collection',
      featuredDesc: 'Ancient Brocade & Moon – A Thousand Years of Vietnamese Women\'s Attire',
      storyTitle: 'Cultural Story',
      storyDesc: 'Discover the thousand-year journey of Vietnamese clothing, from the shy peach-colored halter top of the Ly Dynasty to the graceful modern Ao Dai.',
      readMore: 'Read More',
      experienceTitle: 'Blindbox Experience',
      experienceDesc: 'Open the box - Discover the character - Collect them all',
      ctaTitle: 'Start Your Collection',
      ctaButton: 'Order via Messenger',
    },
  }[lang as 'vi' | 'en'];

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection lang={lang} />

      {/* Introduction Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://res.cloudinary.com/sacviet/image/upload/v1773482432/Logo_-_Avt_agwijs.png"
              alt="Sắc Việt Introduction"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-4xl font-bold text-silk-red mb-6">{t.introTitle}</h2>
            <p className="text-lg text-secondary-text leading-relaxed mb-8">
              {t.introDesc}
            </p>
            <Link 
              href={`/${lang}/about`}
              className="inline-flex items-center text-silk-red font-bold hover:text-imperial-gold transition-colors"
            >
              {t.readMore} &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collection Section */}
      <section className="py-24 bg-mist-pink/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-primary-text mb-4">{t.featuredTitle}</h2>
            <p className="text-lg text-secondary-text">{t.featuredDesc}</p>
          </div>
          <CollectionGrid lang={lang} />
        </div>
      </section>

      {/* Cultural Story Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="font-serif text-4xl font-bold text-jade-green mb-6">{t.storyTitle}</h2>
            <p className="text-lg text-secondary-text leading-relaxed mb-8">
              {t.storyDesc}
            </p>
            <Link 
              href={`/${lang}/blog`}
              className="inline-flex items-center px-6 py-3 rounded-full border-2 border-jade-green text-jade-green font-bold hover:bg-jade-green hover:text-white transition-colors"
            >
              {t.readMore}
            </Link>
          </div>
          <div className="order-1 lg:order-2 relative aspect-square rounded-full overflow-hidden shadow-xl border-8 border-mist-pink">
            <Image
              src="https://res.cloudinary.com/sacviet/image/upload/v1774366271/%E1%BA%A2nh_%C3%A1o_t%E1%BB%A9_th%C3%A2n_x%C6%B0a_snbjni.jpg"
              alt="Cultural Story"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Blindbox Experience Section */}
      <section className="py-24 bg-silk-red text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold mb-8">{t.experienceTitle}</h2>
          <p className="text-xl text-mist-pink mb-16">{t.experienceDesc}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center mb-6">
                <span className="text-4xl">📦</span>
              </div>
              <h3 className="font-bold text-xl mb-2">1. Mở Hộp</h3>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center mb-6">
                <span className="text-4xl">✨</span>
              </div>
              <h3 className="font-bold text-xl mb-2">2. Khám Phá</h3>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center mb-6">
                <span className="text-4xl">🏆</span>
              </div>
              <h3 className="font-bold text-xl mb-2">3. Sưu Tập</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 text-center px-4">
        <h2 className="font-serif text-5xl font-bold text-primary-text mb-10">{t.ctaTitle}</h2>
        <a 
          href="https://m.me/61584027248073"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-5 rounded-full bg-silk-red text-white font-bold text-xl hover:bg-silk-red/90 hover:scale-105 transition-all shadow-xl"
        >
          {t.ctaButton}
        </a>
      </section>
    </div>
  );
}

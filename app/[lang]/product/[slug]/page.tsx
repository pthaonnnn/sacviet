import { blindbox } from '@/data/products';
import { FigureCard } from '@/components/FigureCard';
import { ProductGallery } from '@/components/ProductGallery';

export async function generateStaticParams() {
  return [
    { lang: 'vi', slug: blindbox.slug },
    { lang: 'en', slug: blindbox.slug },
  ];
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  
  if (slug !== blindbox.slug) {
    return <div>Product not found</div>;
  }

  const data = blindbox[lang as 'vi' | 'en'];
  const t = {
    vi: {
      buyNow: 'Đặt hàng qua Messenger',
      story: 'Về Bộ Sưu Tập',
      included: 'Sản Phẩm Bao Gồm',
      includedItems: [
        '01 Mô hình nhân vật ngẫu nhiên (Blindbox)',
        '01 Thẻ nhân vật tương ứng (Character card)',
        'Trải nghiệm bất ngờ thú vị',
      ],
      possibleFigures: 'Các Nhân Vật Có Thể Nhận Được',
      randomNote: 'Bạn sẽ nhận được 1 nhân vật ngẫu nhiên trong bộ sưu tập.',
      ctaTitle: 'Bạn đã sẵn sàng khám phá hộp mù Sắc Việt?',
      ctaDesc: 'Mỗi hộp là một bất ngờ – bạn sẽ nhận được ngẫu nhiên một trong những nhân vật của bộ sưu tập Gấm Xưa Vấn Nguyệt.',
      ctaButton: 'Đặt hàng qua Messenger',
    },
    en: {
      buyNow: 'Order via Messenger',
      story: 'About the Collection',
      included: 'What\'s Included',
      includedItems: [
        '01 Random Blindbox Figure',
        '01 Corresponding Character Card',
        'A delightful surprise experience',
      ],
      possibleFigures: 'Possible Characters You May Discover',
      randomNote: 'You will receive one random character from the collection.',
      ctaTitle: 'Ready to discover the Sắc Việt Blindbox?',
      ctaDesc: 'Each box is a surprise – you will randomly receive one character from the Gấm Xưa Vấn Nguyệt collection.',
      ctaButton: 'Order via Messenger',
    },
  }[lang as 'vi' | 'en'];

  return (
    <div className="min-h-screen bg-silk-white">
      <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Product Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-24">
          {/* Left: Gallery */}
          <div className="w-full">
            <ProductGallery 
              images={blindbox.gallery || [blindbox.imageLarge]} 
              alt={data.name} 
            />
          </div>

          {/* Right: Details */}
          <div className="flex flex-col justify-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-text mb-6 leading-tight">
              {data.name}
            </h1>
            <p className="text-xl text-secondary-text mb-8 leading-relaxed">
              {data.shortDesc}
            </p>
            <div className="text-4xl font-bold text-silk-red mb-4">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(blindbox.price)}
            </div>
            <p className="text-sm font-medium text-imperial-gold mb-8 bg-imperial-gold/10 inline-block px-4 py-2 rounded-lg border border-imperial-gold/20 self-start">
              ✨ {t.randomNote}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://m.me/61584027248073"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-silk-red text-white font-bold text-lg hover:bg-silk-red/90 transition-colors shadow-lg text-center"
              >
                {t.buyNow}
              </a>
            </div>
          </div>
        </div>

        {/* Character Story */}
        <section className="mb-24 max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-jade-green mb-8">{t.story}</h2>
          <p className="text-lg text-secondary-text leading-relaxed">
            {data.description}
          </p>
        </section>

        {/* What's Included */}
        <section className="mb-24 bg-mist-pink/50 rounded-3xl p-12 text-center max-w-4xl mx-auto border border-lotus-pink/20">
          <h2 className="font-serif text-3xl font-bold text-primary-text mb-8">{t.included}</h2>
          <ul className="space-y-4 text-lg text-secondary-text">
            {t.includedItems.map((item, idx) => (
              <li key={idx} className="flex items-center justify-center gap-3">
                <span className="text-silk-red">✦</span> {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Possible Figures */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-primary-text mb-12 text-center">{t.possibleFigures}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blindbox.figures.map((figure) => (
              <FigureCard key={figure.id} figure={figure} lang={lang} />
            ))}
          </div>
        </section>
      </div>

      {/* CTA Section */}
      <section className="bg-mist-pink py-20 md:py-32 px-4 border-t border-lotus-pink/10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-text mb-6">
            {t.ctaTitle}
          </h2>
          <p className="text-lg md:text-xl text-secondary-text mb-10 leading-relaxed">
            {t.ctaDesc}
          </p>
          <a 
            href="https://m.me/61584027248073"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-5 rounded-full bg-silk-red text-white font-bold text-xl hover:bg-silk-red/90 transition-all shadow-xl hover:scale-105 active:scale-95"
          >
            {t.ctaButton}
          </a>
        </div>
      </section>
    </div>
  );
}

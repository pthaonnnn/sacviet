import Image from 'next/image';
import Link from 'next/link';

export default async function BlogPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = {
    vi: {
      title: 'Chuyện Văn Hóa',
      subtitle: 'Khám phá những câu chuyện đằng sau từng bộ trang phục.',
      readMore: 'Đọc tiếp',
    },
    en: {
      title: 'Culture Blog',
      subtitle: 'Discover the stories behind each traditional attire.',
      readMore: 'Read more',
    },
  }[lang as 'vi' | 'en'];

  const articles = [
    {
      id: 'history-ao-tu-than',
      image: 'https://res.cloudinary.com/sacviet/image/upload/v1774367743/ao-tu-than-vuong_te9qrw.jpg',
      vi: {
        title: 'Lịch sử Áo Tứ Thân: Vẻ đẹp Kinh Bắc',
        summary: 'Tìm hiểu về nguồn gốc và ý nghĩa của chiếc áo tứ thân mớ ba mớ bảy, biểu tượng của người phụ nữ nông thôn miền Bắc xưa.',
      },
      en: {
        title: 'History of Áo Tứ Thân: The Beauty of Kinh Bac',
        summary: 'Learn about the origins and meaning of the four-part dress, a symbol of rural Northern women in ancient times.',
      }
    }
  ];

  return (
    <div className="min-h-screen bg-silk-white">
      {/* Header */}
      <div className="bg-mist-pink py-24 text-center border-b border-lotus-pink/30">
        <h1 className="font-serif text-5xl md:text-6xl font-bold text-silk-red mb-6">{t.title}</h1>
        <p className="text-xl text-secondary-text max-w-2xl mx-auto px-4">{t.subtitle}</p>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex justify-center">
          {articles.map((article) => {
            const data = article[lang as 'vi' | 'en'];
            return (
              <article key={article.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-lotus-pink/20 flex flex-col max-w-md w-full">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={article.image}
                    alt={data.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h2 className="font-serif text-2xl font-bold text-primary-text mb-4 line-clamp-2 group-hover:text-silk-red transition-colors">
                    {data.title}
                  </h2>
                  <p className="text-secondary-text leading-relaxed mb-6 flex-grow line-clamp-3">
                    {data.summary}
                  </p>
                  <Link 
                    href={`/${lang}/blog/${article.id}`}
                    className="inline-flex items-center text-silk-red font-bold hover:text-imperial-gold transition-colors mt-auto"
                  >
                    {t.readMore} &rarr;
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

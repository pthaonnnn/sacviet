export const dynamic = 'force-dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/blog-data';

export async function generateStaticParams() {
  const slugs = Object.keys(BLOG_POSTS);
  const paths = [];
  for (const lang of ['vi', 'en']) {
    for (const slug of slugs) {
      paths.push({ lang, slug });
    }
  }
  return paths;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const post = BLOG_POSTS[slug]?.[lang] || BLOG_POSTS['history-ao-tu-than'][lang];

  const t = {
    vi: {
      back: 'Quay lại',
      explore: 'Khám phá bộ sưu tập Gấm Xưa Vấn Nguyệt',
      btn: 'Khám phá ngay',
    },
    en: {
      back: 'Back',
      explore: 'Explore the Gam Xua Van Nguyet Collection',
      btn: 'Explore Now',
    },
  }[lang as 'vi' | 'en'];

  return (
    <article className="min-h-screen bg-silk-white pb-24">
      {/* Hero Section */}
      <header className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover brightness-75"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-silk-white via-transparent to-black/20" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <div className="mb-6 flex items-center justify-center space-x-4 text-sm font-serif italic opacity-90">
            <span>{post.date}</span>
            <span className="w-1 h-1 bg-white rounded-full" />
            <span>{post.author}</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight drop-shadow-lg">
            {post.title}
          </h1>
          <p className="font-serif text-xl md:text-2xl italic max-w-2xl mx-auto opacity-90 leading-relaxed">
            {post.excerpt}
          </p>
        </div>
      </header>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 space-y-16">
        {post.content.map((block, idx) => {
          switch (block.type) {
            case 'paragraph':
              return (
                <p 
                  key={idx} 
                  className={`text-secondary-text leading-loose font-serif ${idx === 0 ? 'text-2xl first-letter:text-5xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-silk-red' : 'text-lg'}`}
                >
                  {block.text}
                </p>
              );
            case 'full-width-image':
              return (
                <div key={idx} className="relative aspect-[16/9] w-[100vw] left-1/2 -translate-x-1/2 my-24">
                  <Image
                    src={block.image!}
                    alt="Article Image"
                    fill
                    className="object-cover"
                  />
                </div>
              );
            case 'image-caption':
              return (
                <figure key={idx} className="space-y-4">
                  <div className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src={block.image!}
                      alt={block.caption!}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm font-serif italic text-secondary-text/70">
                    {block.caption}
                  </figcaption>
                </figure>
              );
            case 'two-column':
              return (
                <div key={idx} className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${block.reverse ? 'md:flex-row-reverse' : ''}`}>
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src={block.image!}
                      alt="Side Image"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="text-lg text-secondary-text leading-relaxed font-serif">
                    {block.text}
                  </p>
                </div>
              );
            case 'quote':
              return (
                <div key={idx} className="relative py-12 px-8 md:px-16 bg-mist-pink/20 rounded-[3rem] border border-lotus-pink/10 text-center">
                  <span className="absolute top-4 left-8 text-6xl text-lotus-pink/20 font-serif">“</span>
                  <blockquote className="font-serif text-2xl md:text-3xl italic text-silk-red leading-relaxed relative z-10">
                    {block.text}
                  </blockquote>
                  <span className="absolute bottom-4 right-8 text-6xl text-lotus-pink/20 font-serif">”</span>
                </div>
              );
            case 'gallery':
              return (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {block.images?.map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-2xl overflow-hidden shadow-sm">
                      <Image
                        src={img}
                        alt={`Gallery ${i}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              );
            default:
              return null;
          }
        })}

        {/* Ending Section */}
        <div className="pt-24 border-t border-lotus-pink/20 text-center">
          <div className="flex justify-center space-x-2 mb-12">
            <span className="w-1 h-1 rounded-full bg-lotus-pink" />
            <span className="w-1 h-1 rounded-full bg-lotus-pink" />
            <span className="w-1 h-1 rounded-full bg-lotus-pink" />
          </div>
          
          {/* CTA Section */}
          <div className="bg-gradient-to-b from-mist-pink/30 to-transparent p-12 rounded-[4rem] border border-lotus-pink/10">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-primary-text mb-8">
              {t.explore}
            </h3>
            <Link
              href={`/${lang}/collection`}
              className="inline-block px-10 py-4 bg-silk-red text-white rounded-full font-serif text-lg shadow-lg hover:bg-silk-red/90 transition-all hover:scale-105 active:scale-95"
            >
              {t.btn}
            </Link>
          </div>

          <div className="mt-16">
            <Link 
              href={`/${lang}/blog`}
              className="text-secondary-text hover:text-silk-red transition-colors font-serif italic"
            >
              &larr; {t.back}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

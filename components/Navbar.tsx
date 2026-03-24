import Link from 'next/link';

export function Navbar({ lang }: { lang: string }) {
  const t = {
    vi: {
      home: 'Trang chủ',
      collection: 'Bộ sưu tập',
      shop: 'Cửa hàng',
      about: 'Về chúng tôi',
      blog: 'Chuyện văn hóa',
      contact: 'Liên hệ',
    },
    en: {
      home: 'Home',
      collection: 'Collection',
      shop: 'Shop',
      about: 'About',
      blog: 'Culture Blog',
      contact: 'Contact',
    },
  }[lang as 'vi' | 'en'];

  return (
    <nav className="sticky top-0 z-50 bg-silk-white/90 backdrop-blur-md border-b border-lotus-pink/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href={`/${lang}`} className="font-serif text-2xl font-bold text-silk-red">
              Sắc Việt
            </Link>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link href={`/${lang}`} className="text-primary-text hover:text-silk-red transition-colors">{t.home}</Link>
            <Link href={`/${lang}/collection`} className="text-primary-text hover:text-silk-red transition-colors">{t.collection}</Link>
            <Link href={`/${lang}/product`} className="text-primary-text hover:text-silk-red transition-colors">{t.shop}</Link>
            <Link href={`/${lang}/about`} className="text-primary-text hover:text-silk-red transition-colors">{t.about}</Link>
            <Link href={`/${lang}/blog`} className="text-primary-text hover:text-silk-red transition-colors">{t.blog}</Link>
            <Link href={`/${lang}/contact`} className="text-primary-text hover:text-silk-red transition-colors">{t.contact}</Link>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex space-x-2 text-sm font-medium">
              <Link href="/vi" className={`${lang === 'vi' ? 'text-silk-red' : 'text-secondary-text hover:text-primary-text'}`}>VI</Link>
              <span className="text-secondary-text">|</span>
              <Link href="/en" className={`${lang === 'en' ? 'text-silk-red' : 'text-secondary-text hover:text-primary-text'}`}>EN</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

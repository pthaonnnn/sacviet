import Link from 'next/link';
import { Facebook } from 'lucide-react';

export function Footer({ lang }: { lang: string }) {
  const t = {
    vi: {
      desc: 'Thương hiệu đồ chơi nghệ thuật tôn vinh văn hóa Việt Nam.',
      links: 'Liên kết nhanh',
      home: 'Trang chủ',
      collection: 'Bộ sưu tập',
      shop: 'Cửa hàng',
      about: 'Về chúng tôi',
      blog: 'Chuyện văn hóa',
      contact: 'Liên hệ',
      rights: '© 2026 Sắc Việt.',
    },
    en: {
      desc: 'Art toy brand celebrating Vietnamese culture.',
      links: 'Quick Links',
      home: 'Home',
      collection: 'Collection',
      shop: 'Shop',
      about: 'About',
      blog: 'Culture Blog',
      contact: 'Contact',
      rights: '© 2026 Sắc Việt.',
    },
  }[lang as 'vi' | 'en'];

  return (
    <footer className="bg-mist-pink pt-16 pb-8 border-t border-lotus-pink/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="col-span-1">
            <Link href={`/${lang}`} className="font-serif text-3xl font-bold text-silk-red mb-4 block">
              Sắc Việt
            </Link>
            <p className="text-secondary-text mb-6 max-w-xs">{t.desc}</p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/profile.php?id=61584027248073" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-text hover:text-silk-red transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div className="col-span-1">
            <h3 className="font-serif text-lg font-bold text-primary-text mb-4">{t.links}</h3>
            <ul className="space-y-3">
              <li><Link href={`/${lang}`} className="text-secondary-text hover:text-silk-red transition-colors">{t.home}</Link></li>
              <li><Link href={`/${lang}/collection`} className="text-secondary-text hover:text-silk-red transition-colors">{t.collection}</Link></li>
              <li><Link href={`/${lang}/product`} className="text-secondary-text hover:text-silk-red transition-colors">{t.shop}</Link></li>
              <li><Link href={`/${lang}/about-us`} className="text-secondary-text hover:text-silk-red transition-colors">{t.about}</Link></li>
              <li><Link href={`/${lang}/blog`} className="text-secondary-text hover:text-silk-red transition-colors">{t.blog}</Link></li>
              <li><Link href={`/${lang}/contact`} className="text-secondary-text hover:text-silk-red transition-colors">{t.contact}</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="font-serif text-lg font-bold text-primary-text mb-4">{t.contact}</h3>
            <div className="space-y-6">
              <div>
                <p className="text-primary-text font-medium mb-1">Email</p>
                <a href="mailto:sacviet@gmail.com" className="text-secondary-text hover:text-silk-red transition-colors">
                  sacviet@gmail.com
                </a>
              </div>
              <div>
                <p className="text-primary-text font-medium mb-2">Facebook</p>
                <a 
                  href="https://www.facebook.com/profile.php?id=61584027248073" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-secondary-text hover:text-silk-red transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-lotus-pink/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-secondary-text text-sm">{t.rights}</p>
          <div className="flex space-x-4 text-sm">
            <Link href="/vi" className={`${lang === 'vi' ? 'text-silk-red font-medium' : 'text-secondary-text hover:text-primary-text'}`}>Tiếng Việt</Link>
            <span className="text-secondary-text">|</span>
            <Link href="/en" className={`${lang === 'en' ? 'text-silk-red font-medium' : 'text-secondary-text hover:text-primary-text'}`}>English</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

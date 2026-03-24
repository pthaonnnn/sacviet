'use client';

import { Facebook, Mail, MessageCircle } from 'lucide-react';
import { use } from 'react';

export default function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = use(params);

  const t = {
    vi: {
      title: 'Liên Hệ',
      subtitle: 'Hãy để lại lời nhắn, Sắc Việt sẽ phản hồi bạn sớm nhất có thể.',
      emailTitle: 'Email',
      emailDesc: 'Gửi email cho chúng mình nếu bạn có câu hỏi về sản phẩm hoặc bộ sưu tập.',
      facebookTitle: 'Facebook',
      facebookDesc: 'Theo dõi Sắc Việt để cập nhật các bộ sưu tập và câu chuyện văn hóa mới.',
      facebookBtn: 'Truy cập Facebook',
      messengerTitle: 'Bạn muốn trò chuyện nhanh hơn?',
      messengerBtn: 'Chat với Sắc Việt trên Messenger',
    },
    en: {
      title: 'Contact Us',
      subtitle: 'Leave a message, Sắc Việt will get back to you as soon as possible.',
      emailTitle: 'Email',
      emailDesc: 'Email us if you have questions about our products or collections.',
      facebookTitle: 'Facebook',
      facebookDesc: 'Follow Sắc Việt to stay updated on our latest collections and cultural stories.',
      facebookBtn: 'Visit Facebook',
      messengerTitle: 'Want to chat faster?',
      messengerBtn: 'Chat with Sắc Việt on Messenger',
    },
  }[lang as 'vi' | 'en'];

  return (
    <div className="min-h-screen bg-silk-white">
      {/* Header */}
      <div className="bg-mist-pink py-24 text-center border-b border-lotus-pink/30">
        <h1 className="font-serif text-5xl md:text-6xl font-bold text-silk-red mb-6">{t.title}</h1>
        <p className="text-xl text-secondary-text max-w-2xl mx-auto px-4">{t.subtitle}</p>
      </div>

      {/* Contact Cards Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {/* Email Card */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-lotus-pink/20 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-full bg-mist-pink flex items-center justify-center text-silk-red mb-6">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-primary-text mb-4">{t.emailTitle}</h3>
            <p className="text-secondary-text mb-8 max-w-xs">
              {t.emailDesc}
            </p>
            <a 
              href="mailto:sacviet@gmail.com" 
              className="text-xl font-bold text-silk-red hover:underline"
            >
              sacviet@gmail.com
            </a>
          </div>

          {/* Facebook Card */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-lotus-pink/20 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-full bg-mist-pink flex items-center justify-center text-silk-red mb-6">
              <Facebook className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-primary-text mb-4">{t.facebookTitle}</h3>
            <p className="text-secondary-text mb-8 max-w-xs">
              {t.facebookDesc}
            </p>
            <a 
              href="https://www.facebook.com/profile.php?id=61584027248073" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full bg-silk-red text-white font-bold hover:bg-silk-red/90 transition-colors shadow-md"
            >
              {t.facebookBtn}
            </a>
          </div>
        </div>

        {/* Messenger CTA Section */}
        <div className="bg-mist-pink/30 rounded-3xl p-12 text-center border border-lotus-pink/20">
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-silk-red mx-auto mb-6 shadow-sm">
            <MessageCircle className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-text mb-8">
            {t.messengerTitle}
          </h2>
          <a 
            href="https://m.me/61584027248073" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-10 py-4 rounded-full bg-silk-red text-white font-bold text-lg hover:bg-silk-red/90 transition-colors shadow-lg"
          >
            {t.messengerBtn}
          </a>
        </div>
      </div>
    </div>
  );
}

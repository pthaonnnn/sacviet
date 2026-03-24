import { CollectionGrid } from '@/components/CollectionGrid';
import Image from 'next/image';

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = {
    vi: {
      title: 'Bộ Sưu Tập',
      subtitle: 'Gấm Xưa Vấn Nguyệt',
      desc: 'Ngàn năm áo mũ người phụ nữ Việt Nam',
      introLabel: 'Bộ sưu tập',
      introTitle: 'Gấm Xưa Vấn Nguyệt',
      introSubtitle: 'Ngàn năm áo mũ người phụ nữ Việt Nam',
      block1: 'Có những tà áo không chỉ dệt từ tơ lụa, mà còn dệt từ sự dịu dàng và kiêu hãnh của người phụ nữ Việt Nam. Những tà áo ấy lưu giữ hơi thở thời gian, đi qua bao mùa gió mà vẫn giữ được vẻ đẹp mềm mại, thầm lặng và bền bỉ như chính tâm hồn người phụ nữ Việt. Từ cảm hứng đó, Sắc Việt tạo nên bộ sưu tập “Gấm Xưa Vấn Nguyệt”, như một nhịp thở dịu dàng của quá khứ vọng về hiện tại.',
      block2: 'Tên gọi GẤM XƯA VẤN NGUYỆT là sự hòa quyện của hai hình ảnh đẹp trong văn hóa Việt. “Gấm xưa” là hơi ấm của những xấp vải cổ truyền đã đi cùng năm tháng. “Vấn nguyệt” là bóng dáng người con gái khẽ vấn tóc dưới trăng, vừa dịu dàng vừa kiêu hãnh, ánh trăng soi lên dáng hình người phụ nữ, soi chiếu cả tiếng nói thẩm mỹ của thời đại. Vì thế mà khi hai hình ảnh ấy đứng cạnh nhau, “Gấm Xưa Vấn Nguyệt” trở thành biểu tượng của vẻ đẹp trong trang phục truyền thống của người phụ nữ được chiếu rọi trong bóng trăng thời hiện đại.',
      block3: 'Với mỗi blindbox được mở ra, chúng mình mong rằng bạn không chỉ nhìn thấy một món sưu tầm nhỏ bé, mà sẽ thấy cả một miền ký ức đang thức giấc, thấy vẻ đẹp Việt hiện lên trong sự mềm mại của gấm, trong ánh nguyệt tinh khôi và trong câu chuyện bất tận về người phụ nữ đã đi cùng dân tộc qua mọi mùa đổi thay.',
      transition: 'Khám phá các nhân vật trong bộ sưu tập',
      ctaTitle: 'Bạn đã sẵn sàng khám phá hộp mù Sắc Việt?',
      ctaDesc: 'Mỗi hộp là một bất ngờ – bạn sẽ nhận được ngẫu nhiên một trong những nhân vật của bộ sưu tập Gấm Xưa Vấn Nguyệt.',
      ctaButton: 'Đặt hàng qua Messenger',
    },
    en: {
      title: 'Collection',
      subtitle: 'Ancient Brocade & Moon',
      desc: 'A Thousand Years of Vietnamese Women\'s Attire',
      introLabel: 'Collection',
      introTitle: 'Gấm Xưa Vấn Nguyệt',
      introSubtitle: 'Millennia of Vietnamese women\'s garments',
      block1: 'There are garments woven not only from silk but from the gentleness and pride of Vietnamese women. These gowns breathe with the essence of time, weathering countless seasons while preserving a soft beauty—silent yet resilient—much like the souls of the women themselves. Drawing from this inspiration, Sac Viet presents the collection “Gấm Xưa Vấn Nguyệt” (Ancient Brocade Beneath the Moon), a tender echo of the past resonating in the present.',
      block2: 'The name "GẤM XƯA VẤN NGUYỆT" is a harmonious blend of two evocative cultural images. “Gấm xưa” (Ancient Brocade) represents the warmth of traditional fabrics that have endured through the years. “Vấn nguyệt” (Moonlit Grace) depicts the image of a lady gently tressing her hair under the moonlight—an act both modest and proud. As the moonlight illuminates her silhouette, it reflects the aesthetic voice of an entire era. Together, “Gấm Xưa Vấn Nguyệt” becomes a symbol of traditional feminine beauty, cast in the ethereal glow of the modern moon.',
      block3: 'With every blind box opened, we hope you discover more than just a miniature collectible; you awaken a landscape of memories. May you see the beauty of Vietnam emerge through the softness of brocade, the purity of moonlight, and the timeless story of women who have walked alongside the nation through every changing season.',
      transition: 'Discover the characters in the collection',
      ctaTitle: 'Ready to discover the Sắc Việt Blindbox?',
      ctaDesc: 'Each box is a surprise – you will randomly receive one character from the Gấm Xưa Vấn Nguyệt collection.',
      ctaButton: 'Order via Messenger',
    },
  }[lang as 'vi' | 'en'];

  return (
    <div className="min-h-screen bg-silk-white">
      {/* Banner */}
      <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center">
        <Image
          src="https://res.cloudinary.com/sacviet/image/upload/v1773684931/Hero_ngang_-_BST_pwi8uk.png"
          alt="Collection Banner"
          fill
          className="object-cover brightness-75"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-silk-white to-transparent" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            {t.title}
          </h1>
          <h2 className="text-2xl md:text-3xl text-mist-pink font-medium drop-shadow-md">
            {t.subtitle}
          </h2>
          <p className="text-lg text-white/80 mt-2">{t.desc}</p>
        </div>
      </div>

      {/* Collection Introduction */}
      <section className="py-24 md:py-32 bg-silk-white overflow-hidden">
        <div className="max-w-[900px] mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.3em] text-silk-red/60 font-medium mb-4 block">
              {t.introLabel}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary-text mb-6">
              {t.introTitle}
            </h2>
            <div className="w-12 h-[1px] bg-silk-red/30 mx-auto mb-6" />
            <p className="text-lg md:text-xl text-secondary-text italic font-serif opacity-80">
              {t.introSubtitle}
            </p>
          </div>

          {/* Narrative Blocks */}
          <div className="max-w-[700px] mx-auto space-y-20">
            {/* Block 1 */}
            <div className="text-center">
              <p className="text-lg md:text-xl text-primary-text leading-relaxed font-light">
                {t.block1}
              </p>
            </div>

            {/* Divider */}
            <div className="flex justify-center items-center space-x-4 opacity-20">
              <div className="w-8 h-[1px] bg-primary-text" />
              <div className="w-2 h-2 rounded-full border border-primary-text" />
              <div className="w-8 h-[1px] bg-primary-text" />
            </div>

            {/* Block 2 */}
            <div className="text-center">
              <p className="text-lg md:text-xl text-primary-text leading-relaxed font-light">
                {t.block2}
              </p>
            </div>

            {/* Divider */}
            <div className="flex justify-center items-center space-x-4 opacity-20">
              <div className="w-8 h-[1px] bg-primary-text" />
              <div className="w-2 h-2 rounded-full border border-primary-text" />
              <div className="w-8 h-[1px] bg-primary-text" />
            </div>

            {/* Block 3 */}
            <div className="text-center">
              <p className="text-lg md:text-xl text-primary-text leading-relaxed font-light">
                {t.block3}
              </p>
            </div>
          </div>

          {/* Transition */}
          <div className="mt-32 text-center">
            <div className="w-[1px] h-12 bg-silk-red/20 mx-auto mb-8" />
            <p className="text-sm uppercase tracking-[0.2em] text-secondary-text/60 font-medium">
              {t.transition}
            </p>
          </div>
        </div>
      </section>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CollectionGrid lang={lang} />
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

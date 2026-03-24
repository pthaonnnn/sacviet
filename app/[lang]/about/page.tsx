import Image from 'next/image';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = {
    vi: {
      title: 'Về Sắc Việt',
      storyTitle: 'Câu Chuyện Thương Hiệu',
      storyDesc: 'Sắc Việt ra đời với sứ mệnh mang những giá trị văn hóa truyền thống Việt Nam đến gần hơn với giới trẻ thông qua hình thức art toy (đồ chơi nghệ thuật) hiện đại. Chúng tôi tin rằng, mỗi hộp mù không chỉ là một món đồ sưu tầm, mà còn là một cánh cửa mở ra những câu chuyện lịch sử đầy tự hào.',
      manifesto: {
        headline: 'GIỚI TRẺ KHÔNG LÃNG QUÊN DI SẢN VĂN HÓA,\nCHÚNG MÌNH CHỈ ĐANG TÌM MỘT CÁCH MỚI\nĐỂ KHIẾN VĂN HÓA ĐƯỢC LẮNG NGHE',
        intro: 'Văn hóa không phải là một bảo tàng tĩnh lặng, mà là một dòng chảy không ngừng nghỉ qua từng thế hệ. Chúng mình tin rằng mỗi người trẻ đều mang trong mình một sợi dây liên kết vô hình với cội nguồn, chỉ cần một "ngôn ngữ" phù hợp để đánh thức nó.',
        quote: '“If you talk to a man in a language he understands, that goes to his head. If you talk to him in his language, that goes to his heart.”',
        bodyCol1: 'Tại Sắc Việt, chúng mình không chọn cách tiếp cận truyền thống khô khan. Thay vào đó, chúng mình biến di sản thành những người bạn đồng hành gần gũi. Mỗi nhân vật, mỗi sắc màu đều được nghiên cứu kỹ lưỡng từ chất liệu lịch sử nhưng được thể hiện bằng ngôn ngữ của nghệ thuật đương đại.',
        bodyCol2: 'Chúng mình tin rằng khi văn hóa được kể bằng sự sáng tạo và niềm đam mê, nó sẽ tự tìm được đường đến trái tim của mọi lứa tuổi. Không cần những lời giáo điều, chính sự tò mò và niềm vui khi cầm trên tay một món đồ nghệ thuật sẽ là khởi đầu cho một hành trình tìm về di sản.',
        closing: 'Cùng Sắc Việt khám phá những câu chuyện Việt theo cách riêng nhất.',
      },
      visionTitle: 'Tầm Nhìn & Sứ Mệnh',
      visionDesc: 'Trở thành thương hiệu sáng tạo văn hóa Việt Nam hàng đầu, kết nối di sản dân tộc với văn hóa sưu tầm đương đại.',
      missionDesc: 'Đưa di sản Việt Nam vào các sản phẩm sưu tầm hiện đại, tạo ra những trải nghiệm văn hóa độc đáo và ý nghĩa.',
      valuesTitle: 'Giá Trị Cốt Lõi',
      values: [
        { title: 'Tôn trọng', desc: 'Tôn trọng và bảo tồn các giá trị văn hóa truyền thống Việt Nam.' },
        { title: 'Sáng tạo', desc: 'Kể chuyện văn hóa qua lăng kính nghệ thuật sáng tạo và hiện đại.' },
        { title: 'Trải nghiệm', desc: 'Mang đến trải nghiệm sưu tầm ý nghĩa và đầy bất ngờ cho người dùng.' },
      ],
      cta: {
        label: 'KHÁM PHÁ HÀNH TRÌNH VĂN HÓA',
        headline: 'Mỗi chiếc blindbox là một câu chuyện Việt đang chờ được mở ra.',
        supporting: 'Từ những tà áo cổ truyền đến những câu chuyện lịch sử, bộ sưu tập của Sắc Việt là nơi những giá trị văn hóa được kể lại bằng góc nhìn hiện đại.',
        button: 'Khám phá bộ sưu tập',
        secondary: 'Hoặc ghé thăm cửa hàng',
      },
    },
    en: {
      title: 'About Sắc Việt',
      storyTitle: 'Brand Story',
      storyDesc: 'Sắc Việt was born with the mission to bring traditional Vietnamese cultural values closer to the youth through modern art toys. We believe that each blindbox is not just a collectible item, but a door opening to proud historical stories.',
      manifesto: {
        headline: 'THE YOUTH ARE NOT FORGETTING THEIR HERITAGE;\nWE ARE SIMPLY FINDING NEW WAYS\nTO MAKE CULTURE HEARD',
        intro: 'Culture is not a silent museum; it is a continuous flow through generations. We believe that every young person carries an invisible connection to their roots, needing only the right "language" to awaken it.',
        quote: '“If you talk to a man in a language he understands, that goes to his head. If you talk to him in his language, that goes to his heart.”',
        bodyCol1: 'At Sac Viet, we don\'t choose a dry, traditional approach. Instead, we transform heritage into close companions. Every character and color is carefully researched from historical materials but expressed through the language of contemporary art.',
        bodyCol2: 'We believe that when culture is told with creativity and passion, it will naturally find its way to the hearts of all ages. Without dogmatic words, it is curiosity and the joy of holding an art piece that begins the journey back to heritage.',
        closing: 'Join Sac Viet in exploring Vietnamese stories in the most unique way.',
      },
      visionTitle: 'Vision & Mission',
      visionDesc: 'To become the leading Vietnamese cultural creative brand, connecting national heritage with contemporary collectible culture.',
      missionDesc: 'To bring Vietnamese heritage into modern collectible products, creating unique and meaningful cultural experiences.',
      valuesTitle: 'Core Values',
      values: [
        { title: 'Respect', desc: 'Respect and preserve traditional Vietnamese cultural values.' },
        { title: 'Creativity', desc: 'Tell cultural stories through a creative and modern artistic lens.' },
        { title: 'Experience', desc: 'Provide a meaningful and surprising collectible experience for users.' },
      ],
      cta: {
        label: 'DISCOVER THE COLLECTION',
        headline: 'Every blindbox holds a Vietnamese story waiting to be discovered.',
        supporting: 'From traditional garments to historical inspirations, the Sac Viet collection retells Vietnamese culture through a modern artistic lens.',
        button: 'Explore the Collection',
        secondary: 'Or visit the shop',
      },
    },
  }[lang as 'vi' | 'en'];

  return (
    <div className="min-h-screen bg-silk-white">
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <Image
          src="https://res.cloudinary.com/sacviet/image/upload/v1773482433/%E1%BA%A2nh_b%C3%ACa_hero_section___gemini_xzxuph.png"
          alt="About Sắc Việt"
          fill
          className="object-cover brightness-75"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-silk-white to-transparent" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            {t.title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-32">
        {/* Story */}
        <section className="text-center">
          <h2 className="font-serif text-4xl font-bold text-silk-red mb-8">{t.storyTitle}</h2>
          <p className="text-xl text-secondary-text leading-relaxed">
            {t.storyDesc}
          </p>
        </section>

        {/* Cultural Manifesto */}
        <section className="relative py-24 bg-mist-pink/10 rounded-[4rem] border-y border-lotus-pink/10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-px bg-lotus-pink/30" />
          
          <div className="max-w-3xl mx-auto text-center space-y-12">
            {/* Headline */}
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-silk-red leading-tight tracking-tight whitespace-pre-line">
              {t.manifesto.headline}
            </h2>

            {/* Intro */}
            <p className="text-xl md:text-2xl text-primary-text font-serif italic leading-relaxed max-w-2xl mx-auto">
              {t.manifesto.intro}
            </p>

            {/* Quote */}
            <div className="relative p-8 md:p-12 bg-white/60 backdrop-blur-sm rounded-3xl border border-lotus-pink/20 shadow-sm">
              <span className="absolute top-4 left-6 text-6xl text-lotus-pink/20 font-serif">“</span>
              <p className="font-serif text-lg md:text-xl italic text-secondary-text leading-relaxed relative z-10">
                {t.manifesto.quote}
              </p>
              <span className="absolute bottom-0 right-6 text-6xl text-lotus-pink/20 font-serif translate-y-4">”</span>
            </div>

            {/* Body Text (2 Columns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-left">
              <p className="text-lg text-secondary-text leading-loose">
                {t.manifesto.bodyCol1}
              </p>
              <p className="text-lg text-secondary-text leading-loose">
                {t.manifesto.bodyCol2}
              </p>
            </div>

            {/* Closing */}
            <div className="pt-8">
              <p className="font-serif text-2xl text-silk-red font-medium">
                {t.manifesto.closing}
              </p>
              <div className="mt-6 flex justify-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-lotus-pink/40" />
                <span className="w-2 h-2 rounded-full bg-lotus-pink/20" />
                <span className="w-2 h-2 rounded-full bg-lotus-pink/40" />
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center bg-mist-pink/50 p-12 rounded-3xl border border-lotus-pink/20">
          <div>
            <h2 className="font-serif text-3xl font-bold text-primary-text mb-6">{t.visionTitle}</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-lg text-silk-red mb-2">Tầm Nhìn / Vision</h3>
                <p className="text-secondary-text leading-relaxed">{t.visionDesc}</p>
              </div>
              <div>
                <h3 className="font-bold text-lg text-silk-red mb-2">Sứ Mệnh / Mission</h3>
                <p className="text-secondary-text leading-relaxed">{t.missionDesc}</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://res.cloudinary.com/sacviet/image/upload/v1773482432/Logo_-_Avt_agwijs.png"
              alt="Vision and Mission"
              fill
              className="object-cover"
            />
          </div>
        </section>

        {/* Core Values */}
        <section className="text-center">
          <h2 className="font-serif text-4xl font-bold text-jade-green mb-16">{t.valuesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {t.values.map((val, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-mist-pink flex items-center justify-center mb-6 shadow-md border border-lotus-pink/30">
                  <span className="text-3xl text-silk-red">✦</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-primary-text mb-4">{val.title}</h3>
                <p className="text-secondary-text leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Final CTA */}
      <section className="relative w-full py-28 overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-mist-pink/20 to-transparent" />
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 border border-silk-red rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 border border-lotus-pink rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-block mb-6">
            <span className="font-serif text-sm tracking-[0.2em] text-secondary-text uppercase">
              {t.cta.label}
            </span>
            <div className="h-px w-12 bg-lotus-pink/40 mx-auto mt-2" />
          </div>

          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary-text mb-8 leading-tight max-w-2xl mx-auto">
            {t.cta.headline}
          </h2>

          <p className="text-lg md:text-xl text-secondary-text mb-12 leading-relaxed max-w-2xl mx-auto">
            {t.cta.supporting}
          </p>

          <div className="flex flex-col items-center space-y-6">
            <a
              href={`/${lang}/collection`}
              className="px-10 py-4 bg-silk-red text-white rounded-full font-serif text-lg shadow-lg hover:bg-silk-red/90 transition-all hover:scale-105 active:scale-95"
            >
              {t.cta.button}
            </a>
            
            <a
              href={`/${lang}/product`}
              className="text-secondary-text hover:text-silk-red transition-colors font-serif italic border-b border-transparent hover:border-silk-red"
            >
              {t.cta.secondary}
            </a>
          </div>

          {/* Subtle Motif */}
          <div className="mt-16 opacity-20">
            <svg width="60" height="60" viewBox="0 0 100 100" className="mx-auto fill-silk-red">
              <path d="M50 10 C60 30 90 40 90 50 C90 60 60 70 50 90 C40 70 10 60 10 50 C10 40 40 30 50 10" />
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}

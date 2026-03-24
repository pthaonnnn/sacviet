export interface ContentBlock {
  type: 'paragraph' | 'full-width-image' | 'image-caption' | 'two-column' | 'quote' | 'gallery';
  text?: string;
  image?: string;
  caption?: string;
  images?: string[];
  reverse?: boolean;
}

export interface BlogPost {
  title: string;
  date: string;
  author: string;
  excerpt: string;
  coverImage: string;
  content: ContentBlock[];
}

export const BLOG_POSTS: Record<string, Record<string, BlogPost>> = {
  'history-ao-tu-than': {
    vi: {
      title: 'Hành trình của Áo Tứ Thân: Từ đồng ruộng đến cung đình',
      date: '15 Tháng 3, 2026',
      author: 'Sắc Việt Team',
      excerpt: 'Khám phá vẻ đẹp mộc mạc nhưng đầy chiều sâu của chiếc áo tứ thân - biểu tượng của người phụ nữ Kinh Bắc xưa.',
      coverImage: 'https://res.cloudinary.com/sacviet/image/upload/v1773482433/%E1%BA%A2nh_b%C3%ACa_hero_section___gemini_xzxuph.png',
      content: [
        {
          type: 'paragraph',
          text: 'Áo tứ thân không chỉ là một trang phục, mà là cả một bầu trời ký ức của làng quê Việt Nam. Hình ảnh những người bà, người mẹ trong tà áo nâu sồng, thắt lưng bao xanh đã in đậm vào tâm khảm của biết bao thế hệ.',
        },
        {
          type: 'full-width-image',
          image: 'https://res.cloudinary.com/sacviet/image/upload/v1774366271/%E1%BA%A2nh_%C3%A1o_t%E1%BB%A9_th%C3%A2n_x%C6%B0a_snbjni.jpg',
        },
        {
          type: 'paragraph',
          text: 'Ra đời từ rất sớm, áo tứ thân được thiết kế để phù hợp với công việc đồng áng của người phụ nữ. Bốn thân áo tượng trưng cho tứ thân phụ mẫu (bố mẹ mình và bố mẹ chồng), thể hiện đạo hiếu và sự gắn kết gia đình.',
        },
        {
          type: 'quote',
          text: '“Cái nết đánh chết cái đẹp, nhưng tà áo tứ thân lại là nơi cái nết và cái đẹp hòa quyện làm một.”',
        },
        {
          type: 'two-column',
          image: 'https://res.cloudinary.com/sacviet/image/upload/v1774367748/cac-lop-ao-tu-than_kskqkj.jpg',
          text: 'Sự tinh tế của áo tứ thân nằm ở cách phối màu. Không rực rỡ phô trương, những gam màu trầm mặc như nâu, đen, gụ lại tôn lên vẻ đẹp đằm thắm, chịu thương chịu khó của người phụ nữ Việt.',
        },
        {
          type: 'gallery',
          images: [
            'https://res.cloudinary.com/sacviet/image/upload/v1774367743/ao-tu-than-vuong_te9qrw.jpg',
            'https://res.cloudinary.com/sacviet/image/upload/v1774366734/%C3%A1o_t%E1%BB%A9_th%C3%A2n_tmdzki.png',
          ],
        },
        {
          type: 'image-caption',
          image: 'https://res.cloudinary.com/sacviet/image/upload/v1774367747/dai-that-lung-bao_cqrik0.jpg',
          caption: 'Chi tiết dải thắt lưng bao - điểm nhấn duyên dáng của bộ trang phục.',
        },
      ],
    },
    en: {
      title: 'The Journey of Ao Tu Than: From Fields to Courts',
      date: 'March 15, 2026',
      author: 'Sac Viet Team',
      excerpt: 'Discover the rustic yet profound beauty of Ao Tu Than - the symbol of ancient Kinh Bac women.',
      coverImage: 'https://res.cloudinary.com/sacviet/image/upload/v1773482433/%E1%BA%A2nh_b%C3%ACa_hero_section___gemini_xzxuph.png',
      content: [
        {
          type: 'paragraph',
          text: 'Ao Tu Than is not just a garment; it is a whole sky of memories of the Vietnamese countryside. The image of grandmothers and mothers in brown tunics and blue belts is deeply etched in the hearts of many generations.',
        },
        {
          type: 'full-width-image',
          image: 'https://res.cloudinary.com/sacviet/image/upload/v1774366271/%E1%BA%A2nh_%C3%A1o_t%E1%BB%A9_th%C3%A2n_x%C6%B0a_snbjni.jpg',
        },
        {
          type: 'paragraph',
          text: 'Born very early, Ao Tu Than was designed to suit women\'s farm work. The four panels of the shirt symbolize the four parents (one\'s own and the spouse\'s), expressing filial piety and family bonding.',
        },
        {
          type: 'quote',
          text: '“Virtue kills beauty, but the Ao Tu Than is where virtue and beauty blend into one.”',
        },
        {
          type: 'two-column',
          image: 'https://res.cloudinary.com/sacviet/image/upload/v1774367748/cac-lop-ao-tu-than_kskqkj.jpg',
          text: 'The sophistication of Ao Tu Than lies in the color coordination. Not brilliantly ostentatious, the quiet colors like brown, black, and mahogany enhance the gentle, hardworking beauty of Vietnamese women.',
        },
        {
          type: 'gallery',
          images: [
            'https://res.cloudinary.com/sacviet/image/upload/v1774367743/ao-tu-than-vuong_te9qrw.jpg',
            'https://res.cloudinary.com/sacviet/image/upload/v1774366734/%C3%A1o_t%E1%BB%A9_th%C3%A2n_tmdzki.png',
          ],
        },
        {
          type: 'image-caption',
          image: 'https://res.cloudinary.com/sacviet/image/upload/v1774367747/dai-that-lung-bao_cqrik0.jpg',
          caption: 'Details of the silk belt - a graceful highlight of the outfit.',
        },
      ],
    },
  },
};

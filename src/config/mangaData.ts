import { MangaDetail, getMangaTheme } from '@/types/manga';

// Mock data for manga details
export const mangaDatabase: Record<string, MangaDetail> = {
  'doraemon': {
    id: '1',
    title: 'Doraemon',
    slug: 'doraemon',
    alternativeTitles: ['ドラえもん', 'Chú Mèo Máy Đến Từ Tương Lai'],
    posterUrl: 'https://picsum.photos/seed/doraemon/300/400',
    bannerUrl: 'https://picsum.photos/seed/doraemon-banner/1200/400',
    description: 'Doraemon là một chú mèo máy đến từ thế kỷ 22, được gửi về quá khứ để giúp đỡ Nobita - một cậu bé học kém và hay gặp xui xẻo. Với chiếc túi thần kỳ chứa đầy bảo bối từ tương lai, Doraemon cùng Nobita trải qua vô số cuộc phiêu lưu thú vị.',
    author: 'Fujiko F. Fujio',
    status: 'completed',
    releaseYear: 1969,
    rating: 4.8,
    views: 50000000,
    follows: 1500000,
    genres: ['Comedy', 'Slice of Life', 'Sci-Fi'],
    tags: ['Robot', 'Time Travel', 'Friendship', 'Adventure'],
    chapters: [
      { id: '1', name: 'Chapter 1: Doraemon Đến Rồi!', slug: 'chapter-1', updatedAt: '2 năm trước', views: 500000 },
      { id: '2', name: 'Chapter 2: Cánh Cửa Thần Kỳ', slug: 'chapter-2', updatedAt: '2 năm trước', views: 450000 },
      { id: '3', name: 'Chapter 3: Chong Chóng Tre', slug: 'chapter-3', updatedAt: '2 năm trước', views: 420000 },
      { id: '4', name: 'Chapter 4: Đèn Pin Biến Nhỏ', slug: 'chapter-4', updatedAt: '2 năm trước', views: 400000 },
      { id: '5', name: 'Chapter 5: Bánh Mì Ghi Nhớ', slug: 'chapter-5', updatedAt: '2 năm trước', views: 380000 },
    ],
    theme: getMangaTheme('doraemon')
  },
  'naruto': {
    id: '2',
    title: 'Naruto',
    slug: 'naruto',
    alternativeTitles: ['ナルト', 'Naruto Shippuden'],
    posterUrl: 'https://picsum.photos/seed/naruto/300/400',
    bannerUrl: 'https://picsum.photos/seed/naruto-banner/1200/400',
    description: 'Naruto Uzumaki là một ninja trẻ tuổi với ước mơ trở thành Hokage - người lãnh đạo mạnh nhất trong làng. Mang trong mình con cáo chín đuôi bị phong ấn từ nhỏ, Naruto phải vượt qua nhiều thử thách để chứng minh bản thân.',
    author: 'Masashi Kishimoto',
    status: 'completed',
    releaseYear: 1999,
    rating: 4.9,
    views: 100000000,
    follows: 3000000,
    genres: ['Action', 'Adventure', 'Fantasy'],
    tags: ['Ninja', 'Shounen', 'Martial Arts', 'Supernatural'],
    chapters: [
      { id: '1', name: 'Chapter 1: Uzumaki Naruto', slug: 'chapter-1', updatedAt: '1 năm trước', views: 2000000 },
      { id: '2', name: 'Chapter 2: Konohamaru', slug: 'chapter-2', updatedAt: '1 năm trước', views: 1800000 },
      { id: '3', name: 'Chapter 3: Sasuke Uchiha', slug: 'chapter-3', updatedAt: '1 năm trước', views: 1900000 },
      { id: '4', name: 'Chapter 4: Kakashi Hatake', slug: 'chapter-4', updatedAt: '1 năm trước', views: 1700000 },
      { id: '5', name: 'Chapter 5: Team 7', slug: 'chapter-5', updatedAt: '1 năm trước', views: 1600000 },
    ],
    theme: getMangaTheme('naruto')
  },
  'one-piece': {
    id: '3',
    title: 'One Piece',
    slug: 'one-piece',
    alternativeTitles: ['ワンピース', 'Vua Hải Tặc', 'Đảo Hải Tặc'],
    posterUrl: 'https://picsum.photos/seed/onepiece/300/400',
    bannerUrl: 'https://picsum.photos/seed/onepiece-banner/1200/400',
    description: 'Monkey D. Luffy, một chàng trai trẻ có khả năng giãn người như cao su sau khi ăn phải trái ác quỷ Gomu Gomu. Cùng với băng Mũ Rơm, Luffy lên đường tìm kiếm kho báu One Piece để trở thành Vua Hải Tặc.',
    author: 'Eiichiro Oda',
    status: 'ongoing',
    releaseYear: 1997,
    rating: 4.95,
    views: 150000000,
    follows: 5000000,
    genres: ['Action', 'Adventure', 'Comedy', 'Fantasy'],
    tags: ['Pirates', 'Shounen', 'Supernatural', 'Treasure Hunt'],
    chapters: [
      { id: '1', name: 'Chapter 1134: Nika', slug: 'chapter-1134', updatedAt: '2 ngày trước', views: 5000000 },
      { id: '2', name: 'Chapter 1133: Gear 5', slug: 'chapter-1133', updatedAt: '9 ngày trước', views: 4800000 },
      { id: '3', name: 'Chapter 1132: Egghead', slug: 'chapter-1132', updatedAt: '16 ngày trước', views: 4600000 },
    ],
    theme: getMangaTheme('one-piece')
  },
  'dragon-ball': {
    id: '4',
    title: 'Dragon Ball',
    slug: 'dragon-ball',
    alternativeTitles: ['ドラゴンボール', 'Bảy Viên Ngọc Rồng', '7 Viên Ngọc Rồng'],
    posterUrl: 'https://picsum.photos/seed/dragonball/300/400',
    bannerUrl: 'https://picsum.photos/seed/dragonball-banner/1200/400',
    description: 'Son Goku, một cậu bé có đuôi khỉ với sức mạnh phi thường, bắt đầu cuộc hành trình tìm kiếm 7 viên ngọc rồng - những viên ngọc có thể triệu hồi rồng thần và thực hiện mọi điều ước.',
    author: 'Akira Toriyama',
    status: 'completed',
    releaseYear: 1984,
    rating: 4.85,
    views: 120000000,
    follows: 4000000,
    genres: ['Action', 'Adventure', 'Comedy', 'Fantasy'],
    tags: ['Martial Arts', 'Shounen', 'Supernatural', 'Aliens'],
    chapters: [
      { id: '1', name: 'Chapter 1: Bulma và Son Goku', slug: 'chapter-1', updatedAt: '3 năm trước', views: 3000000 },
      { id: '2', name: 'Chapter 2: Không Có Quả Cầu!', slug: 'chapter-2', updatedAt: '3 năm trước', views: 2800000 },
      { id: '3', name: 'Chapter 3: Rùa Tiên Sinh', slug: 'chapter-3', updatedAt: '3 năm trước', views: 2700000 },
    ],
    theme: getMangaTheme('dragon-ball')
  },
  // Default manga with no custom theme
  'vo-luyen-dinh-phong': {
    id: '5',
    title: 'Võ Luyện Đỉnh Phong',
    slug: 'vo-luyen-dinh-phong',
    alternativeTitles: ['Martial Peak', '武炼巅峰'],
    posterUrl: 'https://picsum.photos/seed/voluyen/300/400',
    bannerUrl: 'https://picsum.photos/seed/voluyen-banner/1200/400',
    description: 'Hành trình tu luyện võ đạo của Dương Khai, từ một đệ tử quét dọn thấp kém đến đỉnh cao của võ đạo. Một thế giới nơi sức mạnh là tất cả.',
    author: 'Momo',
    status: 'ongoing',
    releaseYear: 2017,
    rating: 4.5,
    views: 66400000,
    follows: 2000000,
    genres: ['Action', 'Fantasy', 'Martial Arts'],
    tags: ['Cultivation', 'Manhua', 'Xuanhuan'],
    chapters: [
      { id: '1', name: 'Chapter 3860', slug: 'chapter-3860', updatedAt: '6 ngày trước', views: 100000 },
      { id: '2', name: 'Chapter 3859', slug: 'chapter-3859', updatedAt: '11 ngày trước', views: 95000 },
      { id: '3', name: 'Chapter 3858', slug: 'chapter-3858', updatedAt: '13 ngày trước', views: 90000 },
    ],
    theme: getMangaTheme('default')
  }
};

// Function to get manga by slug
export function getMangaBySlug(slug: string): MangaDetail | null {
  return mangaDatabase[slug] || null;
}

// Function to get all manga slugs for static generation
export function getAllMangaSlugs(): string[] {
  return Object.keys(mangaDatabase);
}

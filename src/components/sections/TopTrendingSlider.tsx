"use client";

import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import MangaCard from "@/components/manga/MangaCard";

interface Chapter {
  name: string;
  slug: string;
  updatedAt: string;
}

interface TrendingManga {
  id: string;
  rank: number;
  title: string;
  slug: string;
  posterUrl: string;
  rating: number;
  views: number;
  chapters: Chapter[];
  isHot?: boolean;
}

const trendingMangas: TrendingManga[] = [
  {
    id: "1",
    rank: 1,
    title: "Võ Luyện Đỉnh Phong",
    slug: "vo-luyen-dinh-phong",
    posterUrl: "https://picsum.photos/seed/manga1/200/280",
    rating: 3.3,
    views: 66400000,
    isHot: true,
    chapters: [
      { name: "Chapter #3860", slug: "chapter-3860", updatedAt: "6 ngày trước" },
      { name: "Chapter #3859", slug: "chapter-3859", updatedAt: "11 ngày trước" },
    ],
  },
  {
    id: "2",
    rank: 2,
    title: "Đại Quản Gia Là Ma Hoàng",
    slug: "dai-quan-gia-la-ma-hoang",
    posterUrl: "https://picsum.photos/seed/manga2/200/280",
    rating: 5,
    views: 162230,
    chapters: [
      { name: "Chapter #795", slug: "chapter-795", updatedAt: "16 giờ trước" },
      { name: "Chapter #794", slug: "chapter-794", updatedAt: "16 giờ trước" },
    ],
  },
  {
    id: "3",
    rank: 3,
    title: "Chàng Rể Mạnh Nhất Lịch Sử",
    slug: "chang-re-manh-nhat-lich-su",
    posterUrl: "https://picsum.photos/seed/manga3/200/280",
    rating: 5,
    views: 2280000,
    chapters: [
      { name: "Chapter #362", slug: "chapter-362", updatedAt: "6 ngày trước" },
      { name: "Chapter #361", slug: "chapter-361", updatedAt: "6 ngày trước" },
    ],
  },
  {
    id: "4",
    rank: 4,
    title: "Ta Có Một Sơn Trại",
    slug: "ta-co-mot-son-trai",
    posterUrl: "https://picsum.photos/seed/manga4/200/280",
    rating: 4.2,
    views: 96460,
    chapters: [
      { name: "Chapter #1259", slug: "chapter-1259", updatedAt: "5 ngày trước" },
      { name: "Chapter #1258", slug: "chapter-1258", updatedAt: "5 ngày trước" },
    ],
  },
  {
    id: "5",
    rank: 5,
    title: "Nguyên Tôn",
    slug: "nguyen-ton",
    posterUrl: "https://picsum.photos/seed/manga5/200/280",
    rating: 4.6,
    views: 13280000,
    isHot: true,
    chapters: [
      { name: "Chapter 951", slug: "chapter-951", updatedAt: "9 tháng trước" },
      { name: "Chapter 950", slug: "chapter-950", updatedAt: "9 tháng trước" },
    ],
  },
  {
    id: "6",
    rank: 6,
    title: "Shangri-La Frontier",
    slug: "shangri-la-frontier",
    posterUrl: "https://picsum.photos/seed/manga6/200/280",
    rating: 3.5,
    views: 434130,
    chapters: [
      { name: "Chapter #247", slug: "chapter-247", updatedAt: "11 ngày trước" },
      { name: "Chapter #246", slug: "chapter-246", updatedAt: "15 ngày trước" },
    ],
  },
  {
    id: "7",
    rank: 7,
    title: "Solo Leveling",
    slug: "solo-leveling",
    posterUrl: "https://picsum.photos/seed/manga7/200/280",
    rating: 4.9,
    views: 25000000,
    isHot: true,
    chapters: [
      { name: "Chapter #200", slug: "chapter-200", updatedAt: "2 ngày trước" },
      { name: "Chapter #199", slug: "chapter-199", updatedAt: "5 ngày trước" },
    ],
  },
];

const TopTrendingSlider = () => {
  return (
    <section className="top-trending py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-main uppercase">Top Thịnh Hành</h2>
            <p className="text-sm text-muted">Truyện được mọi người yêu thích.</p>
          </div>
        </div>

        {/* Slider */}
        <Splide
          options={{
            type: "loop",
            perPage: 3,
            perMove: 1,
            gap: "1.5rem",
            autoplay: true,
            interval: 4000,
            speed: 600,
            pauseOnHover: true,
            pagination: false,
            arrows: true,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            breakpoints: {
              1280: { perPage: 3 },
              1024: { perPage: 2 },
              768: { perPage: 1 },
            },
          }}
          aria-label="Top Thịnh Hành"
          className="trending-slider gpu-accelerate"
        >
          {trendingMangas.map((manga) => (
            <SplideSlide key={manga.id}>
              <MangaCard
                id={manga.id}
                title={manga.title}
                slug={manga.slug}
                posterUrl={manga.posterUrl}
                rating={manga.rating}
                views={manga.views}
                chapters={manga.chapters}
                isHot={manga.isHot}
                rank={manga.rank}
              />
            </SplideSlide>
          ))}
        </Splide>
      </div>
    </section>
  );
};

export default TopTrendingSlider;

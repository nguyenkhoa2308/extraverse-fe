"use client";

import { useState, useRef } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import MangaCard from "@/components/manga/MangaCard";

// ============ INTERFACES ============
interface Chapter {
  name: string;
  slug: string;
  updatedAt: string;
}

interface MangaItem {
  id: string;
  title: string;
  slug: string;
  posterUrl: string;
  rating: number;
  views: number;
  chapters: Chapter[];
}

interface RankingManga {
  id: string;
  rank: number;
  title: string;
  slug: string;
  posterUrl: string;
  rating: number;
  views: number;
  latestChapter: string;
  updatedAt: string;
}

type TimeRange = "day" | "week" | "month";

// ============ MOCK DATA - LATEST UPDATES ============
const latestMangas: MangaItem[] = [
  {
    id: "1",
    title: "Nước Mắt Trên Đóa Hoa Tàn",
    slug: "nuoc-mat-tren-doa-hoa-tan",
    posterUrl: "https://picsum.photos/seed/latest1/200/280",
    rating: 0,
    views: 17500,
    chapters: [
      { name: "Chapter #83", slug: "chapter-83", updatedAt: "2 ngày trước" },
      { name: "Chapter #82", slug: "chapter-82", updatedAt: "12 ngày trước" },
    ],
  },
  {
    id: "2",
    title: "Ngã Lão Ma Thần",
    slug: "nga-lao-ma-than",
    posterUrl: "https://picsum.photos/seed/latest2/200/280",
    rating: 5,
    views: 51500,
    chapters: [
      { name: "Chapter #291", slug: "chapter-291", updatedAt: "2 ngày trước" },
      { name: "Chapter #290", slug: "chapter-290", updatedAt: "6 ngày trước" },
    ],
  },
  {
    id: "3",
    title: "Đại Quản Gia Là Ma Hoàng",
    slug: "dai-quan-gia-la-ma-hoang",
    posterUrl: "https://picsum.photos/seed/latest3/200/280",
    rating: 5,
    views: 162800,
    chapters: [
      { name: "Chapter #795", slug: "chapter-795", updatedAt: "2 ngày trước" },
      { name: "Chapter #794", slug: "chapter-794", updatedAt: "2 ngày trước" },
    ],
  },
  {
    id: "4",
    title: "The Fragrant Flower Blooms With Dignity",
    slug: "the-fragrant-flower-blooms",
    posterUrl: "https://picsum.photos/seed/latest4/200/280",
    rating: 3.8,
    views: 254520,
    chapters: [
      { name: "Chapter #173", slug: "chapter-173", updatedAt: "2 ngày trước" },
      { name: "Chapter #172", slug: "chapter-172", updatedAt: "12 ngày trước" },
    ],
  },
  {
    id: "5",
    title: "Gia Đình Mới Của Tôi",
    slug: "gia-dinh-moi-cua-toi",
    posterUrl: "https://picsum.photos/seed/latest5/200/280",
    rating: 0,
    views: 107440,
    chapters: [
      { name: "Chapter #98", slug: "chapter-98", updatedAt: "2 ngày trước" },
      { name: "Chapter #97", slug: "chapter-97", updatedAt: "2 ngày trước" },
    ],
  },
  {
    id: "6",
    title: "Huyền Thoại Game Thủ - Tái Xuất",
    slug: "huyen-thoai-game-thu",
    posterUrl: "https://picsum.photos/seed/latest6/200/280",
    rating: 3.8,
    views: 21470,
    chapters: [
      { name: "Chapter #222", slug: "chapter-222", updatedAt: "2 ngày trước" },
      { name: "Chapter #221", slug: "chapter-221", updatedAt: "2 ngày trước" },
    ],
  },
  // Page 2
  {
    id: "7",
    title: "Võ Luyện Đỉnh Phong",
    slug: "vo-luyen-dinh-phong",
    posterUrl: "https://picsum.photos/seed/latest7/200/280",
    rating: 3.3,
    views: 66400000,
    chapters: [
      { name: "Chapter #3860", slug: "chapter-3860", updatedAt: "6 ngày trước" },
      { name: "Chapter #3859", slug: "chapter-3859", updatedAt: "11 ngày trước" },
    ],
  },
  {
    id: "8",
    title: "Solo Leveling",
    slug: "solo-leveling",
    posterUrl: "https://picsum.photos/seed/latest8/200/280",
    rating: 4.9,
    views: 25000000,
    chapters: [
      { name: "Chapter #200", slug: "chapter-200", updatedAt: "2 ngày trước" },
      { name: "Chapter #199", slug: "chapter-199", updatedAt: "5 ngày trước" },
    ],
  },
  {
    id: "9",
    title: "Nguyên Tôn",
    slug: "nguyen-ton",
    posterUrl: "https://picsum.photos/seed/latest9/200/280",
    rating: 4.6,
    views: 13280000,
    chapters: [
      { name: "Chapter #951", slug: "chapter-951", updatedAt: "9 tháng trước" },
      { name: "Chapter #950", slug: "chapter-950", updatedAt: "9 tháng trước" },
    ],
  },
  {
    id: "10",
    title: "Ta Có Một Sơn Trại",
    slug: "ta-co-mot-son-trai",
    posterUrl: "https://picsum.photos/seed/latest10/200/280",
    rating: 4.2,
    views: 96460,
    chapters: [
      { name: "Chapter #1259", slug: "chapter-1259", updatedAt: "5 ngày trước" },
      { name: "Chapter #1258", slug: "chapter-1258", updatedAt: "5 ngày trước" },
    ],
  },
  {
    id: "11",
    title: "Chàng Rể Mạnh Nhất Lịch Sử",
    slug: "chang-re-manh-nhat-lich-su",
    posterUrl: "https://picsum.photos/seed/latest11/200/280",
    rating: 5,
    views: 2280000,
    chapters: [
      { name: "Chapter #362", slug: "chapter-362", updatedAt: "6 ngày trước" },
      { name: "Chapter #361", slug: "chapter-361", updatedAt: "6 ngày trước" },
    ],
  },
  {
    id: "12",
    title: "Shangri-La Frontier",
    slug: "shangri-la-frontier",
    posterUrl: "https://picsum.photos/seed/latest12/200/280",
    rating: 3.5,
    views: 434130,
    chapters: [
      { name: "Chapter #247", slug: "chapter-247", updatedAt: "11 ngày trước" },
      { name: "Chapter #246", slug: "chapter-246", updatedAt: "15 ngày trước" },
    ],
  },
  // Page 3
  {
    id: "13",
    title: "Tower of God",
    slug: "tower-of-god",
    posterUrl: "https://picsum.photos/seed/latest13/200/280",
    rating: 4.7,
    views: 8900000,
    chapters: [
      { name: "Chapter #580", slug: "chapter-580", updatedAt: "2 giờ trước" },
      { name: "Chapter #579", slug: "chapter-579", updatedAt: "1 tuần trước" },
    ],
  },
  {
    id: "14",
    title: "The Beginning After The End",
    slug: "the-beginning-after-the-end",
    posterUrl: "https://picsum.photos/seed/latest14/200/280",
    rating: 4.8,
    views: 4500000,
    chapters: [
      { name: "Chapter #195", slug: "chapter-195", updatedAt: "1 giờ trước" },
      { name: "Chapter #194", slug: "chapter-194", updatedAt: "3 ngày trước" },
    ],
  },
  {
    id: "15",
    title: "Omniscient Reader's Viewpoint",
    slug: "omniscient-readers-viewpoint",
    posterUrl: "https://picsum.photos/seed/latest15/200/280",
    rating: 4.9,
    views: 5600000,
    chapters: [
      { name: "Chapter #180", slug: "chapter-180", updatedAt: "30 phút trước" },
      { name: "Chapter #179", slug: "chapter-179", updatedAt: "1 ngày trước" },
    ],
  },
  {
    id: "16",
    title: "Nano Machine",
    slug: "nano-machine",
    posterUrl: "https://picsum.photos/seed/latest16/200/280",
    rating: 4.6,
    views: 3200000,
    chapters: [
      { name: "Chapter #165", slug: "chapter-165", updatedAt: "3 giờ trước" },
      { name: "Chapter #164", slug: "chapter-164", updatedAt: "1 tuần trước" },
    ],
  },
  {
    id: "17",
    title: "Martial Peak",
    slug: "martial-peak",
    posterUrl: "https://picsum.photos/seed/latest17/200/280",
    rating: 4.5,
    views: 6700000,
    chapters: [
      { name: "Chapter #3500", slug: "chapter-3500", updatedAt: "4 giờ trước" },
      { name: "Chapter #3499", slug: "chapter-3499", updatedAt: "1 ngày trước" },
    ],
  },
  {
    id: "18",
    title: "Return of the Mount Hua Sect",
    slug: "return-of-the-mount-hua-sect",
    posterUrl: "https://picsum.photos/seed/latest18/200/280",
    rating: 4.8,
    views: 2800000,
    chapters: [
      { name: "Chapter #125", slug: "chapter-125", updatedAt: "6 giờ trước" },
      { name: "Chapter #124", slug: "chapter-124", updatedAt: "2 ngày trước" },
    ],
  },
  // Page 4
  {
    id: "19",
    title: "The Greatest Estate Developer",
    slug: "the-greatest-estate-developer",
    posterUrl: "https://picsum.photos/seed/latest19/200/280",
    rating: 4.7,
    views: 1900000,
    chapters: [
      { name: "Chapter #140", slug: "chapter-140", updatedAt: "8 giờ trước" },
      { name: "Chapter #139", slug: "chapter-139", updatedAt: "3 ngày trước" },
    ],
  },
  {
    id: "20",
    title: "Eleceed",
    slug: "eleceed",
    posterUrl: "https://picsum.photos/seed/latest20/200/280",
    rating: 4.9,
    views: 4100000,
    chapters: [
      { name: "Chapter #290", slug: "chapter-290", updatedAt: "10 giờ trước" },
      { name: "Chapter #289", slug: "chapter-289", updatedAt: "4 ngày trước" },
    ],
  },
  {
    id: "21",
    title: "The S-Classes That I Raised",
    slug: "the-s-classes-that-i-raised",
    posterUrl: "https://picsum.photos/seed/latest21/200/280",
    rating: 4.6,
    views: 2100000,
    chapters: [
      { name: "Chapter #85", slug: "chapter-85", updatedAt: "12 giờ trước" },
      { name: "Chapter #84", slug: "chapter-84", updatedAt: "5 ngày trước" },
    ],
  },
  {
    id: "22",
    title: "Overgeared",
    slug: "overgeared",
    posterUrl: "https://picsum.photos/seed/latest22/200/280",
    rating: 4.5,
    views: 3500000,
    chapters: [
      { name: "Chapter #200", slug: "chapter-200", updatedAt: "14 giờ trước" },
      { name: "Chapter #199", slug: "chapter-199", updatedAt: "6 ngày trước" },
    ],
  },
  {
    id: "23",
    title: "Trash of the Count's Family",
    slug: "trash-of-the-counts-family",
    posterUrl: "https://picsum.photos/seed/latest23/200/280",
    rating: 4.8,
    views: 2600000,
    chapters: [
      { name: "Chapter #130", slug: "chapter-130", updatedAt: "16 giờ trước" },
      { name: "Chapter #129", slug: "chapter-129", updatedAt: "7 ngày trước" },
    ],
  },
  {
    id: "24",
    title: "Reincarnation of the Suicidal Battle God",
    slug: "reincarnation-of-the-suicidal-battle-god",
    posterUrl: "https://picsum.photos/seed/latest24/200/280",
    rating: 4.7,
    views: 1800000,
    chapters: [
      { name: "Chapter #100", slug: "chapter-100", updatedAt: "18 giờ trước" },
      { name: "Chapter #99", slug: "chapter-99", updatedAt: "8 ngày trước" },
    ],
  },
];

// ============ MOCK DATA - TOP RANKING ============
const rankingData: Record<TimeRange, RankingManga[]> = {
  day: [
    { id: "1", rank: 1, title: "Chưởng Môn Khiêm Tốn Chút", slug: "chuong-mon-khiem-ton-chut", posterUrl: "https://picsum.photos/seed/rank1/100/140", rating: 2.1, views: 244000, latestChapter: "Chapter #581", updatedAt: "6 ngày trước" },
    { id: "2", rank: 2, title: "Trọng Sinh Địa Cầu Tiên Tôn", slug: "trong-sinh-dia-cau-tien-ton", posterUrl: "https://picsum.photos/seed/rank2/100/140", rating: 3.6, views: 199000, latestChapter: "Chapter 299", updatedAt: "4 tháng trước" },
    { id: "3", rank: 3, title: "Thiết Huyết Kiếm Sĩ Hồi Quy", slug: "thiet-huyet-kiem-si-hoi-quy", posterUrl: "https://picsum.photos/seed/rank3/100/140", rating: 3.3, views: 186000, latestChapter: "Chapter #138", updatedAt: "15 ngày trước" },
    { id: "4", rank: 4, title: "Cao Võ: Hạ Cánh Đến Một Vạn Năm Sau", slug: "cao-vo-ha-canh", posterUrl: "https://picsum.photos/seed/rank4/100/140", rating: 3.3, views: 163000, latestChapter: "Chapter 246", updatedAt: "4 tháng trước" },
    { id: "5", rank: 5, title: "Tinh Giáp Hồn Tướng", slug: "tinh-giap-hon-tuong", posterUrl: "https://picsum.photos/seed/rank5/100/140", rating: 5, views: 159000, latestChapter: "Chapter #234", updatedAt: "4 tháng trước" },
  ],
  week: [
    { id: "1", rank: 1, title: "Solo Leveling", slug: "solo-leveling", posterUrl: "https://picsum.photos/seed/rankw1/100/140", rating: 4.9, views: 890000, latestChapter: "Chapter #200", updatedAt: "2 ngày trước" },
    { id: "2", rank: 2, title: "Võ Luyện Đỉnh Phong", slug: "vo-luyen-dinh-phong", posterUrl: "https://picsum.photos/seed/rankw2/100/140", rating: 3.3, views: 750000, latestChapter: "Chapter #3860", updatedAt: "6 ngày trước" },
    { id: "3", rank: 3, title: "Tower of God", slug: "tower-of-god", posterUrl: "https://picsum.photos/seed/rankw3/100/140", rating: 4.7, views: 620000, latestChapter: "Chapter #580", updatedAt: "2 giờ trước" },
    { id: "4", rank: 4, title: "Nguyên Tôn", slug: "nguyen-ton", posterUrl: "https://picsum.photos/seed/rankw4/100/140", rating: 4.6, views: 540000, latestChapter: "Chapter #951", updatedAt: "9 tháng trước" },
    { id: "5", rank: 5, title: "Martial Peak", slug: "martial-peak", posterUrl: "https://picsum.photos/seed/rankw5/100/140", rating: 4.5, views: 480000, latestChapter: "Chapter #3500", updatedAt: "4 giờ trước" },
  ],
  month: [
    { id: "1", rank: 1, title: "Võ Luyện Đỉnh Phong", slug: "vo-luyen-dinh-phong", posterUrl: "https://picsum.photos/seed/rankm1/100/140", rating: 3.3, views: 3500000, latestChapter: "Chapter #3860", updatedAt: "6 ngày trước" },
    { id: "2", rank: 2, title: "Solo Leveling", slug: "solo-leveling", posterUrl: "https://picsum.photos/seed/rankm2/100/140", rating: 4.9, views: 2800000, latestChapter: "Chapter #200", updatedAt: "2 ngày trước" },
    { id: "3", rank: 3, title: "Nguyên Tôn", slug: "nguyen-ton", posterUrl: "https://picsum.photos/seed/rankm3/100/140", rating: 4.6, views: 2400000, latestChapter: "Chapter #951", updatedAt: "9 tháng trước" },
    { id: "4", rank: 4, title: "Tower of God", slug: "tower-of-god", posterUrl: "https://picsum.photos/seed/rankm4/100/140", rating: 4.7, views: 2100000, latestChapter: "Chapter #580", updatedAt: "2 giờ trước" },
    { id: "5", rank: 5, title: "Martial Peak", slug: "martial-peak", posterUrl: "https://picsum.photos/seed/rankm5/100/140", rating: 4.5, views: 1800000, latestChapter: "Chapter #3500", updatedAt: "4 giờ trước" },
  ],
};

// ============ HELPER FUNCTIONS ============
const formatViews = (views: number): string => {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(2)}M lượt xem`;
  } else if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K lượt xem`;
  }
  return `${views} lượt xem`;
};

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      {[...Array(fullStars)].map((_, i) => (
        <Star
          key={`full-${i}`}
          className="w-4 h-4 text-yellow-400 fill-yellow-400"
          strokeWidth={1.5}
        />
      ))}
      {hasHalfStar && (
        <div className="relative w-4 h-4">
          <Star className="absolute w-4 h-4 text-gray-300 fill-gray-300" strokeWidth={1.5} />
          <div className="absolute overflow-hidden w-1/2 h-full">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" strokeWidth={1.5} />
          </div>
        </div>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star
          key={`empty-${i}`}
          className="w-4 h-4 text-gray-300 fill-gray-300"
          strokeWidth={1.5}
        />
      ))}
      <span className="text-xs text-muted ml-1 font-medium">{rating}</span>
    </div>
  );
};

const groupMangasIntoPages = (mangas: MangaItem[], itemsPerPage: number = 6) => {
  const pages: MangaItem[][] = [];
  for (let i = 0; i < mangas.length; i += itemsPerPage) {
    pages.push(mangas.slice(i, i + itemsPerPage));
  }
  return pages;
};

// ============ SUB COMPONENTS ============
const RankingItem = ({ manga }: { manga: RankingManga }) => {
  const getRankBgColor = (rank: number) => {
    switch (rank) {
      case 1: return "bg-[#FFD35A] text-white";
      case 2: return "bg-[#DF7861] text-white";
      case 3: return "bg-[#596FB7] text-white";
      case 4: return "bg-[#133E87] text-white";
      case 5: return "bg-[#133E87] text-white";
      default: return "bg-main text-white";
    }
  };

  return (
    <div className="flex items-start gap-3 group pb-4 border-b border-gray-100 last:border-0">
      {/* Poster */}
      <div className="flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
        <Link href={`/truyen/${manga.slug}`} className="block">
          <Image
            src={manga.posterUrl}
            alt={manga.title}
            width={70}
            height={95}
            className="w-[70px] h-[95px] rounded-lg object-cover shadow-sm"
          />
        </Link>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col h-[95px] justify-between">
        <div className="pr-8">
            <Link href={`/truyen/${manga.slug}`}>
            <h3 className="font-bold text-foreground text-sm line-clamp-1 hover:text-main transition-colors leading-tight">
                {manga.title}
            </h3>
            </Link>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
             {renderStars(manga.rating)}
          </div>
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full whitespace-nowrap">
            {formatViews(manga.views)}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs mt-auto pt-1">
          <Link
            href={`/truyen/${manga.slug}/${manga.latestChapter.toLowerCase().replace(/\s+/g, " ").replace("#", "")}`}
            className="text-main font-bold hover:text-blue-700 transition-colors"
          >
            {manga.latestChapter}
          </Link>
          <span className="text-muted">{manga.updatedAt}</span>
        </div>
      </div>

      {/* Rank Badge - Absolute Top Right of Row handled by Flex layout if we change structure, but user wants it on the right. 
          Actually the mock shows the rank circle aligned somewhat with the title top row or floating right.
          Let's place it absolutely or simply as the last flex item aligned top.
      */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm ${getRankBgColor(manga.rank)}`}>
        {String(manga.rank).padStart(2, "0")}
      </div>
    </div>
  );
};

// ============ MAIN COMPONENT ============
const LatestAndRankingSection = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>("day");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const splideRef = useRef<any>(null);
  const pages = groupMangasIntoPages(latestMangas, 6);

  const tabs: { key: TimeRange; label: string }[] = [
    { key: "day", label: "Ngày" },
    { key: "week", label: "Tuần" },
    { key: "month", label: "Tháng" },
  ];

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Latest Updates (2/3) */}
          <div className="lg:w-2/3 latest-updates">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-main uppercase">Mới Cập Nhật</h2>
                <p className="text-sm text-muted">Truyện mới được cập nhật.</p>
              </div>
              <div className="flex items-center gap-6">
                <Link
                  href="/moi-cap-nhat"
                  className="text-main hover:underline font-medium text-sm"
                >
                  Xem tất cả
                </Link>
                <div className="flex items-center gap-2">
                  <button
                    className="w-9 h-9 rounded-full border border-main text-main hover:bg-main hover:text-white flex items-center justify-center transition-all active:scale-95"
                    onClick={() => splideRef.current?.go("<")}
                    aria-label="Previous slide"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                  </button>
                  <button
                    className="w-9 h-9 rounded-full border border-main text-main hover:bg-main hover:text-white flex items-center justify-center transition-all active:scale-95"
                    onClick={() => splideRef.current?.go(">")}
                    aria-label="Next slide"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Slider */}
            <Splide
              ref={splideRef}
              options={{
                type: "slide",
                perPage: 1,
                perMove: 1,
                gap: "1rem",
                autoplay: false,
                pagination: false,
                arrows: false,
                speed: 500,
                easing: "cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              aria-label="Mới Cập Nhật"
              className="latest-slider gpu-accelerate"
            >
              {pages.map((page, pageIndex) => (
                <SplideSlide key={pageIndex}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                    {page.map((manga) => (
                      <MangaCard
                        key={manga.id}
                        id={manga.id}
                        title={manga.title}
                        slug={manga.slug}
                        posterUrl={manga.posterUrl}
                        rating={manga.rating}
                        views={manga.views}
                        chapters={manga.chapters}
                      />
                    ))}
                  </div>
                </SplideSlide>
              ))}
            </Splide>
          </div>

          {/* Right Column - Top Ranking (1/3) */}
          <div className="lg:w-1/3">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-main uppercase">Top Theo Dõi</h2>
                <p className="text-sm text-muted">Truyện mới được cập nhật.</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-4 border-b border-border">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setTimeRange(tab.key)}
                  className={`pb-2 text-sm font-medium transition-all duration-300 relative ${
                    timeRange === tab.key
                      ? "text-main"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {tab.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-0.5 bg-main transition-all duration-300 ${
                      timeRange === tab.key ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Ranking List */}
            <div className="space-y-4">
              {rankingData[timeRange].map((manga) => (
                <RankingItem key={manga.id} manga={manga} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestAndRankingSection;

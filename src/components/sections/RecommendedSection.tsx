"use client";

import MangaCarousel, { CarouselManga } from "@/components/manga/MangaCarousel";

const recommendedMangas: CarouselManga[] = [
  {
    id: "1",
    title: "Thánh Nữ, Xin Hãy Dừng Ngay Những...",
    slug: "thanh-nu-xin-hay-dung-ngay",
    posterUrl: "https://picsum.photos/seed/rec1/180/240",
    rating: 3.6,
    latestChapter: "Chapter 142",
    chapterSlug: "chapter-142",
    updatedAt: "5 tháng trước",
  },
  {
    id: "2",
    title: "Toàn Chức Pháp Sư",
    slug: "toan-chuc-phap-su",
    posterUrl: "https://picsum.photos/seed/rec2/180/240",
    rating: 3.7,
    latestChapter: "Chapter 1181",
    chapterSlug: "chapter-1181",
    updatedAt: "2 năm trước",
  },
  {
    id: "3",
    title: "Ta Vô Địch Lúc Nào",
    slug: "ta-vo-dich-luc-nao",
    posterUrl: "https://picsum.photos/seed/rec3/180/240",
    rating: 3.7,
    latestChapter: "Chapter #280",
    chapterSlug: "chapter-280",
    updatedAt: "2 tháng trước",
  },
  {
    id: "4",
    title: "Đại Tượng Vô Hình",
    slug: "dai-tuong-vo-hinh",
    posterUrl: "https://picsum.photos/seed/rec4/180/240",
    rating: 4.7,
    latestChapter: "Chapter #531",
    chapterSlug: "chapter-531",
    updatedAt: "15 ngày trước",
  },
  {
    id: "5",
    title: "Ngự Linh Thế Giới",
    slug: "ngu-linh-the-gioi",
    posterUrl: "https://picsum.photos/seed/rec5/180/240",
    rating: 3.6,
    latestChapter: "Chapter 922",
    chapterSlug: "chapter-922",
    updatedAt: "9 tháng trước",
  },
  {
    id: "6",
    title: "Thể Thao Cực Hạn",
    slug: "the-thao-cuc-han",
    posterUrl: "https://picsum.photos/seed/rec6/180/240",
    rating: 4.4,
    latestChapter: "Chapter 559",
    chapterSlug: "chapter-559",
    updatedAt: "5 tháng trước",
  },
  {
    id: "7",
    title: "Ta Là Đại Thần Tiên",
    slug: "ta-la-dai-than-tien",
    posterUrl: "https://picsum.photos/seed/rec7/180/240",
    rating: 3.1,
    latestChapter: "Chapter #809",
    chapterSlug: "chapter-809",
    updatedAt: "7 tháng trước",
  },
  {
    id: "8",
    title: "Toàn Cầu Cao Võ",
    slug: "toan-cau-cao-vo",
    posterUrl: "https://picsum.photos/seed/rec8/180/240",
    rating: 4.2,
    latestChapter: "Chapter 326",
    chapterSlug: "chapter-326",
    updatedAt: "4 tháng trước",
  },
  {
    id: "9",
    title: "Võ Luyện Đỉnh Phong",
    slug: "vo-luyen-dinh-phong",
    posterUrl: "https://picsum.photos/seed/rec9/180/240",
    rating: 3.3,
    latestChapter: "Chapter #3860",
    chapterSlug: "chapter-3860",
    updatedAt: "6 ngày trước",
  },
  {
    id: "10",
    title: "Solo Leveling",
    slug: "solo-leveling",
    posterUrl: "https://picsum.photos/seed/rec10/180/240",
    rating: 4.9,
    latestChapter: "Chapter #200",
    chapterSlug: "chapter-200",
    updatedAt: "2 ngày trước",
  },
  {
    id: "11",
    title: "One Punch Man",
    slug: "one-punch-man",
    posterUrl: "https://picsum.photos/seed/rec11/180/240",
    rating: 4.8,
    latestChapter: "Chapter #250",
    chapterSlug: "chapter-250",
    updatedAt: "1 tuần trước",
  },
  {
    id: "12",
    title: "Jujutsu Kaisen",
    slug: "jujutsu-kaisen",
    posterUrl: "https://picsum.photos/seed/rec12/180/240",
    rating: 4.7,
    latestChapter: "Chapter #271",
    chapterSlug: "chapter-271",
    updatedAt: "3 ngày trước",
  },
  {
    id: "13",
    title: "Chainsaw Man",
    slug: "chainsaw-man",
    posterUrl: "https://picsum.photos/seed/rec13/180/240",
    rating: 4.6,
    latestChapter: "Chapter #189",
    chapterSlug: "chapter-189",
    updatedAt: "5 ngày trước",
  },
  {
    id: "14",
    title: "Blue Lock",
    slug: "blue-lock",
    posterUrl: "https://picsum.photos/seed/rec14/180/240",
    rating: 4.5,
    latestChapter: "Chapter #285",
    chapterSlug: "chapter-285",
    updatedAt: "4 ngày trước",
  },
  {
    id: "15",
    title: "Spy x Family",
    slug: "spy-x-family",
    posterUrl: "https://picsum.photos/seed/rec15/180/240",
    rating: 4.7,
    latestChapter: "Chapter #110",
    chapterSlug: "chapter-110",
    updatedAt: "2 tuần trước",
  },
  {
    id: "16",
    title: "My Hero Academia",
    slug: "my-hero-academia",
    posterUrl: "https://picsum.photos/seed/rec16/180/240",
    rating: 4.4,
    latestChapter: "Chapter #430",
    chapterSlug: "chapter-430",
    updatedAt: "1 tháng trước",
  },
];

const RecommendedSection = () => {
  return (
    <MangaCarousel
      title="Gợi Ý Cho Bạn"
      subtitle="Gợi ý theo sở thích của bạn."
      mangas={recommendedMangas}
      showViewAll={true}
      viewAllHref="/goi-y"
    />
  );
};

export default RecommendedSection;

"use client";

import MangaCarousel, { CarouselManga } from "@/components/manga/MangaCarousel";

const completedMangas: CarouselManga[] = [
  {
    id: "1",
    title: "Kurosagi",
    slug: "kurosagi",
    posterUrl: "https://picsum.photos/seed/comp1/180/240",
    rating: 2,
    latestChapter: "Chapter 219",
    chapterSlug: "chapter-219",
    updatedAt: "11 năm trước",
  },
  {
    id: "2",
    title: "Springtime For Blossom",
    slug: "springtime-for-blossom",
    posterUrl: "https://picsum.photos/seed/comp2/180/240",
    rating: 0,
    latestChapter: "Chapter #34 - END",
    chapterSlug: "chapter-34",
    updatedAt: "4 tháng trước",
  },
  {
    id: "3",
    title: "Toàn Chức Pháp Sư",
    slug: "toan-chuc-phap-su",
    posterUrl: "https://picsum.photos/seed/comp3/180/240",
    rating: 3.7,
    latestChapter: "Chapter 1181",
    chapterSlug: "chapter-1181",
    updatedAt: "2 năm trước",
  },
  {
    id: "4",
    title: "A Wonderful New World",
    slug: "a-wonderful-new-world",
    posterUrl: "https://picsum.photos/seed/comp4/180/240",
    rating: 0,
    latestChapter: "Chapter #262 END",
    chapterSlug: "chapter-262",
    updatedAt: "4 tháng trước",
  },
  {
    id: "5",
    title: "Seinen Shoyo Yo, Haru Wo Musabore",
    slug: "seinen-shoyo-yo",
    posterUrl: "https://picsum.photos/seed/comp5/180/240",
    rating: 3.5,
    latestChapter: "Chapter 31",
    chapterSlug: "chapter-31",
    updatedAt: "4 tháng trước",
  },
  {
    id: "6",
    title: "Đại Thiên Tài Bất Khả Chiến Bại",
    slug: "dai-thien-tai-bat-kha-chien-bai",
    posterUrl: "https://picsum.photos/seed/comp6/180/240",
    rating: 2.1,
    latestChapter: "Chapter 206.9",
    chapterSlug: "chapter-206-9",
    updatedAt: "4 tháng trước",
  },
  {
    id: "7",
    title: "Kubo-San Wa Boku (Mobu) Wo...",
    slug: "kubo-san-wa-boku",
    posterUrl: "https://picsum.photos/seed/comp7/180/240",
    rating: 3.8,
    latestChapter: "Chapter #145.6",
    chapterSlug: "chapter-145-6",
    updatedAt: "2 tháng trước",
  },
  {
    id: "8",
    title: "Minamoto-kun Monogatari",
    slug: "minamoto-kun-monogatari",
    posterUrl: "https://picsum.photos/seed/comp8/180/240",
    rating: 4.2,
    latestChapter: "Chapter #353",
    chapterSlug: "chapter-353",
    updatedAt: "2 tháng trước",
  },
  {
    id: "9",
    title: "Kimetsu no Yaiba",
    slug: "kimetsu-no-yaiba",
    posterUrl: "https://picsum.photos/seed/comp9/180/240",
    rating: 4.8,
    latestChapter: "Chapter #205 - END",
    chapterSlug: "chapter-205",
    updatedAt: "3 năm trước",
  },
  {
    id: "10",
    title: "Attack on Titan",
    slug: "attack-on-titan",
    posterUrl: "https://picsum.photos/seed/comp10/180/240",
    rating: 4.9,
    latestChapter: "Chapter #139 - END",
    chapterSlug: "chapter-139",
    updatedAt: "2 năm trước",
  },
  {
    id: "11",
    title: "Naruto",
    slug: "naruto",
    posterUrl: "https://picsum.photos/seed/comp11/180/240",
    rating: 4.7,
    latestChapter: "Chapter #700 - END",
    chapterSlug: "chapter-700",
    updatedAt: "8 năm trước",
  },
  {
    id: "12",
    title: "Bleach",
    slug: "bleach",
    posterUrl: "https://picsum.photos/seed/comp12/180/240",
    rating: 4.5,
    latestChapter: "Chapter #686 - END",
    chapterSlug: "chapter-686",
    updatedAt: "7 năm trước",
  },
  {
    id: "13",
    title: "Death Note",
    slug: "death-note",
    posterUrl: "https://picsum.photos/seed/comp13/180/240",
    rating: 4.9,
    latestChapter: "Chapter #108 - END",
    chapterSlug: "chapter-108",
    updatedAt: "15 năm trước",
  },
  {
    id: "14",
    title: "Fullmetal Alchemist",
    slug: "fullmetal-alchemist",
    posterUrl: "https://picsum.photos/seed/comp14/180/240",
    rating: 4.8,
    latestChapter: "Chapter #116 - END",
    chapterSlug: "chapter-116",
    updatedAt: "13 năm trước",
  },
  {
    id: "15",
    title: "Tokyo Ghoul",
    slug: "tokyo-ghoul",
    posterUrl: "https://picsum.photos/seed/comp15/180/240",
    rating: 4.6,
    latestChapter: "Chapter #179 - END",
    chapterSlug: "chapter-179",
    updatedAt: "6 năm trước",
  },
  {
    id: "16",
    title: "Fairy Tail",
    slug: "fairy-tail",
    posterUrl: "https://picsum.photos/seed/comp16/180/240",
    rating: 4.3,
    latestChapter: "Chapter #545 - END",
    chapterSlug: "chapter-545",
    updatedAt: "5 năm trước",
  },
];

const CompletedSection = () => {
  return (
    <MangaCarousel
      title="Đã Hoàn Thành"
      subtitle="Gợi ý theo sở thích của bạn."
      mangas={completedMangas}
      showViewAll={true}
      viewAllHref="/da-hoan-thanh"
    />
  );
};

export default CompletedSection;

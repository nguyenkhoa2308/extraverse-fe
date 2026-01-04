"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

export interface CarouselManga {
  id: string;
  title: string;
  slug: string;
  posterUrl: string;
  rating: number;
  latestChapter: string;
  chapterSlug: string;
  updatedAt: string;
}

interface MangaCarouselProps {
  title: string;
  subtitle: string;
  mangas: CarouselManga[];
  showViewAll?: boolean;
  viewAllHref?: string;
}

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(fullStars)].map((_, i) => (
        <Star
          key={`full-${i}`}
          className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400"
          strokeWidth={1.5}
        />
      ))}
      {hasHalfStar && (
        <div className="relative w-3.5 h-3.5">
          <Star className="absolute w-3.5 h-3.5 text-gray-300 fill-gray-300" strokeWidth={1.5} />
          <div className="absolute overflow-hidden w-1/2 h-full">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" strokeWidth={1.5} />
          </div>
        </div>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star
          key={`empty-${i}`}
          className="w-3.5 h-3.5 text-gray-300 fill-gray-300"
          strokeWidth={1.5}
        />
      ))}
      <span className="text-xs text-muted ml-1 font-medium">{rating}</span>
    </div>
  );
};

const CarouselCard = ({ manga }: { manga: CarouselManga }) => (
  <div className="group">
    {/* Poster */}
    <div className="relative overflow-hidden rounded-lg mb-3">
      <Link href={`/truyen/${manga.slug}`} className="block aspect-[3/4]">
        <Image
          src={manga.posterUrl}
          alt={manga.title}
          width={180}
          height={240}
          className="w-full h-full object-cover will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-105"
        />
      </Link>
    </div>

    {/* Info */}
    <div className="space-y-1.5">
      <Link href={`/truyen/${manga.slug}`}>
        <h3 className="font-semibold text-foreground text-sm line-clamp-2 hover:text-main transition-colors leading-tight">
          {manga.title}
        </h3>
      </Link>

      {renderStars(manga.rating)}

      <div className="pt-1">
        <Link
          href={`/truyen/${manga.slug}/${manga.chapterSlug}`}
          className="text-main font-bold text-sm hover:text-blue-700 transition-colors"
        >
          {manga.latestChapter}
        </Link>
        <p className="text-muted text-xs">{manga.updatedAt}</p>
      </div>
    </div>
  </div>
);

const MangaCarousel = ({
  title,
  subtitle,
  mangas,
  showViewAll = false,
  viewAllHref = "#",
}: MangaCarouselProps) => {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-main uppercase flex items-center gap-2">
              <span className="w-1 h-6 bg-main rounded-full"></span>
              {title}
            </h2>
            <p className="text-sm text-muted">{subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            {showViewAll && (
              <Link
                href={viewAllHref}
                className="text-main text-sm font-medium hover:text-blue-700 transition-colors"
              >
                Xem tất cả
              </Link>
            )}
            <div className="flex items-center gap-2">
              <button
                className="w-9 h-9 rounded-full border border-main text-main hover:bg-main hover:text-white flex items-center justify-center transition-all"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                className="w-9 h-9 rounded-full border border-main text-main hover:bg-main hover:text-white flex items-center justify-center transition-all"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Navigation]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          slidesPerView={2}
          spaceBetween={16}
          breakpoints={{
            480: { slidesPerView: 3 },
            640: { slidesPerView: 4 },
            768: { slidesPerView: 5 },
            1024: { slidesPerView: 6 },
            1280: { slidesPerView: 7 },
            1536: { slidesPerView: 8 },
          }}
        >
          {mangas.map((manga) => (
            <SwiperSlide key={manga.id}>
              <CarouselCard manga={manga} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default MangaCarousel;

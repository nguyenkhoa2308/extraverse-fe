"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

export interface Chapter {
  name: string;
  slug: string;
  updatedAt: string;
}

export interface MangaCardProps {
  id: string;
  title: string;
  slug: string;
  posterUrl: string;
  rating: number;
  views: number;
  chapters: Chapter[];
  isHot?: boolean;
  rank?: number;
}

const formatViews = (views: number): string => {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(2)}M lượt xem`;
  } else if (views >= 1000) {
    return `${(views / 1000).toFixed(2)}K lượt xem`;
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
          className="w-5 h-5 text-yellow-400 fill-yellow-400"
          strokeWidth={1.5}
        />
      ))}
      {hasHalfStar && (
        <div className="relative w-5 h-5">
          <Star className="absolute w-5 h-5 text-gray-300 fill-gray-300" strokeWidth={1.5} />
          <div className="absolute overflow-hidden w-1/2 h-full">
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" strokeWidth={1.5} />
          </div>
        </div>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star
          key={`empty-${i}`}
          className="w-5 h-5 text-gray-300 fill-gray-300"
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
};

const RankNumber = ({ rank }: { rank: number }) => {
  const rankSvgs: { [key: number]: React.ReactNode } = {
    1: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="65" viewBox="0 0 32 65" fill="none" className="rank-svg">
        <path d="M19.0979 1H31V64H15.3353V16.6879V15.4342L14.1129 15.713L4.15686 17.984L1.20327 6.04715L19.0979 1Z" strokeWidth="2" />
      </svg>
    ),
    2: (
      <svg xmlns="http://www.w3.org/2000/svg" width="59" height="77" viewBox="0 0 59 77" fill="none" className="rank-svg">
        <path d="M28.222 60.9129H58V76H1V61.7008L28.5152 40.3718L28.5152 40.3719L28.5257 40.3636C35.4513 34.8455 38.4874 31.1186 38.4874 25.9551C38.4874 23.3328 37.5702 21.1313 35.8852 19.593C34.2107 18.0641 31.874 17.2767 29.1805 17.2767C23.8926 17.2767 19.7986 20.2982 14.2688 26.609L1.80485 16.0778C5.5601 11.3021 9.27649 7.61654 13.6656 5.08384C18.2679 2.42817 23.6804 1 30.778 1C38.672 1 45.294 3.39823 49.9277 7.45726C54.5512 11.5074 57.2545 17.2599 57.2545 24.1166V24.3329C57.2545 30.193 55.7684 34.5832 52.9681 38.4997C50.1403 42.4547 45.943 45.9704 40.4167 50.0176L27.6427 59.0979L25.0892 60.9129H28.222Z" strokeWidth="2" />
      </svg>
    ),
    3: (
      <svg xmlns="http://www.w3.org/2000/svg" width="62" height="77" viewBox="0 0 62 77" fill="none" className="rank-svg">
        <path d="M34.493 15.9314H6.23944V1H59.4718V14.5263L41.5971 29.6483L40.0529 30.9547L42.0285 31.3885C47.3297 32.5524 52.0756 34.5961 55.485 37.8364C58.8655 41.0493 61 45.5011 61 51.6569V51.8725C61 59.177 57.9949 65.1782 52.9682 69.3705C47.9265 73.5754 40.7983 76 32.5282 76C18.3855 76 8.5626 71.2301 1.39151 63.6584L13.3236 51.8697C18.7877 57.0622 24.5127 60.098 31.5458 60.098C34.7551 60.098 37.4519 59.3062 39.3693 57.7937C41.3116 56.2616 42.3697 54.053 42.3697 51.4412V51.2255C42.3697 48.4351 41.0569 46.184 38.6697 44.6776C36.3331 43.2032 33.0093 42.4608 28.9261 42.4608H20.7334L18.0507 32.9002L35.1577 17.6784L37.1212 15.9314H34.493Z" strokeWidth="2" />
      </svg>
    ),
    4: (
      <svg xmlns="http://www.w3.org/2000/svg" width="71" height="76" viewBox="0 0 71 76" fill="none" className="rank-svg">
        <path d="M40.2342 1H60.2485V45.7078V46.7078H61.2485H70V60.339H61.2485H60.2485V61.339V75H41.6497V61.339V60.339H40.6497H4.29656L1.09028 46.8334L40.2342 1ZM21.5878 45.1704L20.1985 46.8156H22.3519H40.6497H41.6497V45.8156V24.1475V21.4134L39.8857 23.5023L21.5878 45.1704Z" strokeWidth="2" />
      </svg>
    ),
    5: (
      <svg xmlns="http://www.w3.org/2000/svg" width="61" height="76" viewBox="0 0 61 76" fill="none" className="rank-svg">
        <path d="M8.82308 1H56.6998V16.0308H24.1658H23.2208L23.1674 16.9743L22.5287 28.2572L22.4339 29.9304L23.9514 29.2192C27.248 27.6742 30.6166 26.6527 35.4503 26.6527C41.9302 26.6527 48.0753 28.468 52.5801 32.1729C57.058 35.8556 60 41.4721 60 49.2829V49.4958C60 57.5223 56.9491 63.8603 51.7612 68.2084C46.5538 72.5728 39.1089 75 30.2339 75C17.7096 75 8.84675 70.8077 1.38783 64.0996L11.937 51.7464C17.8052 56.5415 23.463 59.437 29.9145 59.437C33.4693 59.437 36.4554 58.5773 38.5746 56.8911C40.7215 55.1829 41.8796 52.7028 41.8796 49.7087V49.4958C41.8796 46.475 40.6206 44.0241 38.4401 42.3551C36.2882 40.708 33.3122 39.874 29.9145 39.874C25.3101 39.874 21.4454 41.4103 17.9741 43.4455L6.78235 37.2179L8.82308 1Z" strokeWidth="2" />
      </svg>
    ),
    6: (
      <svg xmlns="http://www.w3.org/2000/svg" width="62" height="78" viewBox="0 0 62 78" fill="none" className="rank-svg">
        <path d="M49.8393 21.5048C45.4437 18.356 41.1133 16.25 35.1834 16.25C30.4544 16.25 26.8636 18.0017 24.3539 21.0624C21.8767 24.0834 20.523 28.2915 20.0294 33.1124L19.7956 35.3966L21.6272 34.012C25.5004 31.0844 30.1185 28.4286 37.2215 28.4286C43.6142 28.4286 49.5642 30.4534 53.9011 34.2358C58.2214 38.0038 61 43.5648 61 50.7857V51C61 59.0681 57.7732 65.541 52.5912 70.0106C47.395 74.4925 40.1824 77 32.1799 77C21.6919 77 15.1968 73.9802 9.93161 68.7211C4.5933 63.3889 1 55.2108 1 41.3571V41.1429C1 29.611 3.80854 19.5674 9.40831 12.4298C14.9821 5.32525 23.3968 1 34.8616 1C44.8812 1 51.629 3.51789 58.4943 8.48979L49.8393 21.5048ZM31.3218 62.8214C34.8107 62.8214 37.6755 61.7033 39.6738 59.7673C41.6718 57.8316 42.7266 55.1518 42.7266 52.1786V51.9643C42.7266 48.9747 41.6067 46.2943 39.5558 44.3653C37.5069 42.4383 34.5947 41.3214 31.1073 41.3214C27.6257 41.3214 24.7617 42.4082 22.7609 44.3166C20.7584 46.2265 19.7024 48.8826 19.7024 51.8571V52.0714C19.7024 55.0595 20.8211 57.764 22.8677 59.7187C24.9141 61.6732 27.8273 62.8214 31.3218 62.8214Z" strokeWidth="2" />
      </svg>
    ),
    7: (
      <svg xmlns="http://www.w3.org/2000/svg" width="58" height="75" viewBox="0 0 58 75" fill="none" className="rank-svg">
        <path d="M3.45179 74L35.7311 17.9634L36.5946 16.4643H34.8646H1V1H57V15.3819L24.1635 74H3.45179Z" strokeWidth="2" />
      </svg>
    ),
  };

  return (
    <div className="rank-number-wrapper">
      {rankSvgs[rank]}
    </div>
  );
};

const MangaCard = ({
  title,
  slug,
  posterUrl,
  rating,
  views,
  chapters,
  isHot,
  rank,
}: MangaCardProps) => {
  const cardContent = (
    <div className="flex gap-3 group">
      {/* Poster */}
      <div className="flex-shrink-0 relative overflow-hidden rounded-lg shadow-xl">
        <Link href={`/truyen/${slug}`} className="block w-[180px] h-[240px]">
          <Image
            src={posterUrl}
            alt={title}
            width={200}
            height={280}
            className="w-full h-full object-cover will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-105"
          />
          {isHot && (
            <span className="absolute top-2 left-2 px-2 py-0.5 bg-red-600/90 backdrop-blur-sm text-white text-[10px] font-bold rounded-sm shadow-sm">
              HOT
            </span>
          )}
        </Link>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
        {/* Title */}
        <Link href={`/truyen/${slug}`}>
          <h3 className="font-bold text-foreground text-lg uppercase leading-tight line-clamp-2 hover:text-main transition-colors">
            {title}
          </h3>
        </Link>

        {/* Rating & Views */}
        <div className="flex flex-col gap-3 mt-3">
          <div className="flex items-center gap-2">
            {renderStars(rating)}
            <span className="text-sm text-muted font-medium">{rating}</span>
          </div>
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm text-muted border border-gray-300 bg-white w-fit">
            {formatViews(views)}
          </span>
        </div>

        {/* Chapters */}
        <div className="w-full mt-3">
          {chapters.slice(0, 2).map((chapter, index) => (
            <div
              key={chapter.slug}
              className={`flex items-center justify-between text-sm py-2 ${
                index !== chapters.length - 1 ? "border-b border-gray-200" : ""
              }`}
            >
              <Link
                href={`/truyen/${slug}/${chapter.slug}`}
                className="text-main font-bold hover:text-blue-700 transition-colors truncate pr-2"
              >
                {chapter.name}
              </Link>
              <span className="text-muted text-xs whitespace-nowrap flex-shrink-0">
                {chapter.updatedAt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (rank) {
    return (
      <div className="trending-item relative group" data-rank={rank}>
        <div className="relative min-h-[240px] pl-4">
          {/* Rank Number - Absolute Background */}
          <div className="absolute top-0 left-0 z-0 opacity-80 pointer-events-none scale-110 origin-top-left">
            <RankNumber rank={rank} />
          </div>

          {/* Main Content */}
          <div className="relative z-10 pt-8 pl-8">
            {cardContent}
          </div>
        </div>
      </div>
    );
  }

  return cardContent;
};

export default MangaCard;

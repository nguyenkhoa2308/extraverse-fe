"use client";

import Link from "next/link";
import { Star, Eye, Clock } from "lucide-react";
import { MangaDetail } from "@/types/manga";

interface MangaGridProps {
  mangas: MangaDetail[];
  columns?: 2 | 3 | 4 | 5 | 6;
}

// Format number with K, M suffix
function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return num.toString();
}

export default function MangaGrid({ mangas, columns = 5 }: MangaGridProps) {
  const gridCols = {
    2: "grid-cols-2",
    3: "grid-cols-2 sm:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
    5: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
    6: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6",
  };

  if (mangas.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted text-lg">Không có truyện nào</p>
      </div>
    );
  }

  return (
    <div className={`grid ${gridCols[columns]} gap-4`}>
      {mangas.map((manga) => (
        <Link
          key={manga.id}
          href={`/truyen/${manga.slug}`}
          className="group manga-card rounded-xl overflow-hidden bg-card-bg hover:shadow-lg transition-all duration-300"
        >
          {/* Poster */}
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={manga.posterUrl}
              alt={manga.title}
              className="w-full h-full object-cover manga-poster transition-transform duration-500 group-hover:scale-110"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Rating badge */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/60 text-white text-xs font-bold flex items-center gap-1">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              {manga.rating.toFixed(1)}
            </div>

            {/* Status badge */}
            <div
              className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-white text-xs font-medium ${
                manga.status === "ongoing"
                  ? "bg-green-500"
                  : manga.status === "completed"
                  ? "bg-blue-500"
                  : "bg-orange-500"
              }`}
            >
              {manga.status === "ongoing"
                ? "Đang ra"
                : manga.status === "completed"
                ? "Hoàn thành"
                : "Tạm ngưng"}
            </div>

            {/* Hover info */}
            <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <div className="flex items-center gap-3 text-white text-xs">
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {formatNumber(manga.views)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {manga.chapters[0]?.updatedAt || "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-3">
            <h3 className="font-bold text-sm line-clamp-2 text-foreground group-hover:text-main transition-colors">
              {manga.title}
            </h3>
            <p className="text-xs text-muted mt-1">
              Chapter {manga.chapters.length > 0 ? manga.chapters[0].name.replace(/chapter\s*/i, "") : "N/A"}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

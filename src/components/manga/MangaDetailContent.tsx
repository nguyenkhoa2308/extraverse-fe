"use client";

import Link from "next/link";
import {
  Star,
  Eye,
  Heart,
  BookOpen,
  Clock,
  User,
  Calendar,
  ChevronRight,
  Play,
  BookMarked
} from "lucide-react";
import { MangaDetail } from "@/types/manga";
import { MangaThemeProvider } from "./MangaThemeProvider";
import { ThemeDecorator } from "./ThemeDecorations";

interface MangaDetailContentProps {
  manga: MangaDetail;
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

// Get cursor URLs based on manga slug
function getCursorStyles(slug: string): string {
  const cursors: Record<string, { default: string; pointer: string }> = {
    doraemon: {
      default: "/cursors/doraemon.svg",
      pointer: "/cursors/doraemon-pointer.svg",
    },
    naruto: {
      default: "/cursors/naruto.svg",
      pointer: "/cursors/naruto-pointer.svg",
    },
    "one-piece": {
      default: "/cursors/one-piece.svg",
      pointer: "/cursors/one-piece-pointer.svg",
    },
    "dragon-ball": {
      default: "/cursors/dragon-ball.svg",
      pointer: "/cursors/dragon-ball-pointer.svg",
    },
  };

  const cursor = cursors[slug];
  if (!cursor) return "";

  return `
    .manga-theme-page-${slug} {
      cursor: url('${cursor.default}') 16 16, auto !important;
    }
    .manga-theme-page-${slug} a,
    .manga-theme-page-${slug} button,
    .manga-theme-page-${slug} [role="button"],
    .manga-theme-page-${slug} .cursor-pointer {
      cursor: url('${cursor.pointer}') 16 16, pointer !important;
    }
  `;
}

export default function MangaDetailContent({ manga }: MangaDetailContentProps) {
  const theme = manga.theme!;
  const firstChapter = manga.chapters[manga.chapters.length - 1];
  const latestChapter = manga.chapters[0];

  return (
    <MangaThemeProvider theme={theme}>
      {/* Custom cursor styles */}
      <style dangerouslySetInnerHTML={{ __html: getCursorStyles(manga.slug) }} />

      {/* Theme-specific decorations */}
      <ThemeDecorator slug={manga.slug} />

      <div
        className={`manga-theme-page manga-theme-page-${manga.slug} min-h-screen relative`}
        style={{
          backgroundColor: theme.backgroundColor,
          color: theme.textColor
        }}
      >
        {/* Gradient Side Borders */}
        <div
          className="fixed left-0 top-0 w-2 h-full z-30"
          style={{ background: theme.gradient || theme.primaryColor }}
        />
        <div
          className="fixed right-0 top-0 w-2 h-full z-30"
          style={{ background: theme.gradient || theme.primaryColor }}
        />

        {/* Banner Section */}
        <div className="relative h-[300px] md:h-[400px] overflow-hidden">
          {/* Banner Image */}
          <div className="absolute inset-0">
            <img
              src={manga.bannerUrl || manga.posterUrl}
              alt={manga.title}
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay with theme color */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${theme.backgroundColor} 0%, ${theme.backgroundColor}80 30%, transparent 60%, ${theme.primaryColor}40 100%)`
              }}
            />
          </div>

          {/* Decorative corner elements */}
          <div
            className="absolute top-0 left-0 w-32 h-32"
            style={{
              background: `linear-gradient(135deg, ${theme.primaryColor}30 0%, transparent 70%)`
            }}
          />
          <div
            className="absolute top-0 right-0 w-32 h-32"
            style={{
              background: `linear-gradient(-135deg, ${theme.primaryColor}30 0%, transparent 70%)`
            }}
          />
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 -mt-32 relative z-20">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Column - Poster & Actions */}
            <div className="lg:w-[280px] flex-shrink-0">
              {/* Poster with themed glow */}
              <div
                className="relative rounded-xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-300"
                style={{
                  boxShadow: `0 20px 60px ${theme.primaryColor}60, 0 0 40px ${theme.primaryColor}30`
                }}
              >
                <img
                  src={manga.posterUrl}
                  alt={manga.title}
                  className="w-full aspect-[3/4] object-cover"
                />
                {/* Shimmer effect */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: `linear-gradient(45deg, transparent 30%, ${theme.primaryColor}40 50%, transparent 70%)`
                  }}
                />
                {/* Rating Badge */}
                <div
                  className="absolute top-3 left-3 px-3 py-1 rounded-full flex items-center gap-1 text-white text-sm font-bold"
                  style={{
                    backgroundColor: theme.primaryColor,
                    boxShadow: `0 4px 15px ${theme.primaryColor}80`
                  }}
                >
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  {manga.rating.toFixed(1)}
                </div>
              </div>

              {/* Action Buttons with glow effects */}
              <div className="mt-4 space-y-3">
                <Link
                  href={`/truyen/${manga.slug}/${firstChapter?.slug || 'chapter-1'}`}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-bold transition-all duration-300 hover:scale-105"
                  style={{
                    background: theme.gradient || theme.primaryColor,
                    boxShadow: `0 4px 20px ${theme.primaryColor}60`
                  }}
                >
                  <Play className="w-5 h-5" />
                  Đọc Từ Đầu
                </Link>

                <Link
                  href={`/truyen/${manga.slug}/${latestChapter?.slug}`}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 border-2 hover:shadow-lg"
                  style={{
                    borderColor: theme.primaryColor,
                    color: theme.primaryColor
                  }}
                >
                  <BookOpen className="w-5 h-5" />
                  Đọc Mới Nhất
                </Link>

                <button
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105"
                  style={{
                    backgroundColor: theme.accentColor,
                    color: 'white',
                    boxShadow: `0 4px 20px ${theme.accentColor}50`
                  }}
                >
                  <Heart className="w-5 h-5" />
                  Theo Dõi
                </button>
              </div>

              {/* Stats with themed backgrounds */}
              <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                <div
                  className="p-3 rounded-xl transition-transform hover:scale-105"
                  style={{ backgroundColor: `${theme.primaryColor}15` }}
                >
                  <Eye className="w-5 h-5 mx-auto mb-1" style={{ color: theme.primaryColor }} />
                  <div className="font-bold text-sm">{formatNumber(manga.views)}</div>
                  <div className="text-xs opacity-70">Lượt xem</div>
                </div>
                <div
                  className="p-3 rounded-xl transition-transform hover:scale-105"
                  style={{ backgroundColor: `${theme.accentColor}15` }}
                >
                  <Heart className="w-5 h-5 mx-auto mb-1" style={{ color: theme.accentColor }} />
                  <div className="font-bold text-sm">{formatNumber(manga.follows)}</div>
                  <div className="text-xs opacity-70">Theo dõi</div>
                </div>
                <div
                  className="p-3 rounded-xl transition-transform hover:scale-105"
                  style={{ backgroundColor: `${theme.secondaryColor}15` }}
                >
                  <BookMarked className="w-5 h-5 mx-auto mb-1" style={{ color: theme.secondaryColor }} />
                  <div className="font-bold text-sm">{manga.chapters.length}</div>
                  <div className="text-xs opacity-70">Chapters</div>
                </div>
              </div>
            </div>

            {/* Right Column - Info & Chapters */}
            <div className="flex-1 lg:pt-32">
              {/* Title with gradient */}
              <h1
                className="text-3xl md:text-4xl font-bold mb-2"
                style={{
                  background: theme.gradient || theme.primaryColor,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {manga.title}
              </h1>
              {manga.alternativeTitles && manga.alternativeTitles.length > 0 && (
                <p className="text-sm opacity-70 mb-4">
                  {manga.alternativeTitles.join(" • ")}
                </p>
              )}

              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" style={{ color: theme.primaryColor }} />
                  <span>{manga.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" style={{ color: theme.primaryColor }} />
                  <span>{manga.releaseYear}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" style={{ color: theme.primaryColor }} />
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-medium text-white"
                    style={{
                      backgroundColor: manga.status === 'ongoing'
                        ? '#4CAF50'
                        : manga.status === 'completed'
                        ? theme.primaryColor
                        : '#FF9800'
                    }}
                  >
                    {manga.status === 'ongoing' ? 'Đang tiến hành' :
                     manga.status === 'completed' ? 'Hoàn thành' : 'Tạm ngưng'}
                  </span>
                </div>
              </div>

              {/* Genres with hover glow */}
              <div className="flex flex-wrap gap-2 mb-6">
                {manga.genres.map((genre) => (
                  <Link
                    key={genre}
                    href={`/the-loai/${genre.toLowerCase()}`}
                    className="px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-110"
                    style={{
                      backgroundColor: `${theme.primaryColor}20`,
                      color: theme.primaryColor,
                      boxShadow: `0 0 0 0 ${theme.primaryColor}00`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = `0 0 20px ${theme.primaryColor}50`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = `0 0 0 0 ${theme.primaryColor}00`;
                    }}
                  >
                    {genre}
                  </Link>
                ))}
              </div>

              {/* Description Card */}
              <div
                className="mb-8 p-4 rounded-xl"
                style={{ backgroundColor: `${theme.primaryColor}08` }}
              >
                <h2
                  className="text-lg font-bold mb-3 flex items-center gap-2"
                  style={{ color: theme.primaryColor }}
                >
                  <span
                    className="w-1 h-6 rounded-full"
                    style={{ backgroundColor: theme.primaryColor }}
                  />
                  Nội Dung
                </h2>
                <p className="leading-relaxed opacity-90">
                  {manga.description}
                </p>
              </div>

              {/* Tags */}
              <div className="mb-8">
                <h2
                  className="text-lg font-bold mb-3 flex items-center gap-2"
                  style={{ color: theme.primaryColor }}
                >
                  <span
                    className="w-1 h-6 rounded-full"
                    style={{ backgroundColor: theme.primaryColor }}
                  />
                  Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {manga.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`}
                      className="px-3 py-1 rounded-lg text-sm border transition-all duration-300 hover:scale-105"
                      style={{
                        borderColor: `${theme.primaryColor}40`,
                        color: theme.mutedColor
                      }}
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Chapter List with themed styling */}
              <div>
                <h2
                  className="text-lg font-bold mb-3 flex items-center gap-2"
                  style={{ color: theme.primaryColor }}
                >
                  <span
                    className="w-1 h-6 rounded-full"
                    style={{ backgroundColor: theme.primaryColor }}
                  />
                  Danh Sách Chapters
                </h2>

                <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {manga.chapters.map((chapter, index) => (
                    <Link
                      key={chapter.id}
                      href={`/truyen/${manga.slug}/${chapter.slug}`}
                      className="flex items-center justify-between p-3 rounded-xl transition-all duration-300 hover:scale-[1.01] group"
                      style={{
                        backgroundColor: index % 2 === 0
                          ? `${theme.primaryColor}08`
                          : `${theme.primaryColor}04`,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = `${theme.primaryColor}20`;
                        e.currentTarget.style.boxShadow = `0 4px 15px ${theme.primaryColor}20`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = index % 2 === 0
                          ? `${theme.primaryColor}08`
                          : `${theme.primaryColor}04`;
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <BookOpen
                          className="w-5 h-5 transition-colors"
                          style={{ color: theme.primaryColor }}
                        />
                        <span className="font-medium transition-colors" style={{ color: theme.textColor }}>
                          {chapter.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm opacity-70">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {chapter.updatedAt}
                        </span>
                        {chapter.views && (
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {formatNumber(chapter.views)}
                          </span>
                        )}
                        <ChevronRight
                          className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                          style={{ color: theme.primaryColor }}
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom decorative gradient */}
        <div
          className="h-20 mt-8"
          style={{
            background: `linear-gradient(to top, ${theme.primaryColor}10, transparent)`
          }}
        />
      </div>
    </MangaThemeProvider>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  List,
  Settings,
  ChevronUp,
  ChevronDown,
  Maximize,
  Minimize,
  Sun,
  Moon,
} from "lucide-react";
import { MangaDetail, MangaTheme, Chapter } from "@/types/manga";
import {
  MangaThemeProvider,
  ThemeBackground,
  CustomCursorStyle,
} from "./MangaThemeProvider";

interface ChapterReaderProps {
  manga: MangaDetail;
  currentChapter: Chapter;
  chapterIndex: number;
}

// Mock chapter images - in real app, this would come from API
const generateChapterImages = (chapterSlug: string, count: number = 15) => {
  return Array.from({ length: count }, (_, i) => ({
    id: `${chapterSlug}-page-${i + 1}`,
    url: `https://picsum.photos/seed/${chapterSlug}-${i}/800/1200`,
    page: i + 1,
  }));
};

export default function ChapterReader({
  manga,
  currentChapter,
  chapterIndex,
}: ChapterReaderProps) {
  const theme = manga.theme!;
  const [showControls, setShowControls] = useState(true);
  const [showChapterList, setShowChapterList] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [readingMode, setReadingMode] = useState<"vertical" | "horizontal">("vertical");
  const [readerBg, setReaderBg] = useState<"light" | "dark" | "theme">("theme");

  const chapterImages = generateChapterImages(currentChapter.slug);

  const prevChapter = manga.chapters[chapterIndex + 1];
  const nextChapter = manga.chapters[chapterIndex - 1];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && prevChapter) {
        window.location.href = `/truyen/${manga.slug}/${prevChapter.slug}`;
      } else if (e.key === "ArrowRight" && nextChapter) {
        window.location.href = `/truyen/${manga.slug}/${nextChapter.slug}`;
      } else if (e.key === "Escape") {
        setShowChapterList(false);
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prevChapter, nextChapter, manga.slug]);

  // Hide controls on scroll
  useEffect(() => {
    let lastScroll = 0;
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll > lastScroll && currentScroll > 100) {
        setShowControls(false);
      } else {
        setShowControls(true);
      }
      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  const getBackgroundColor = () => {
    switch (readerBg) {
      case "light":
        return "#ffffff";
      case "dark":
        return "#1a1a1a";
      case "theme":
      default:
        return theme.backgroundColor;
    }
  };

  return (
    <MangaThemeProvider theme={theme}>
      <CustomCursorStyle cursor={theme.cursor} />
      <ThemeBackground elements={theme.backgroundElements} />

      <div
        className="manga-theme-page min-h-screen relative z-10 transition-colors duration-300"
        style={{ backgroundColor: getBackgroundColor() }}
      >
        {/* Top Navigation Bar */}
        <nav
          className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
            showControls ? "translate-y-0" : "-translate-y-full"
          }`}
          style={{
            background: `linear-gradient(to bottom, ${theme.primaryColor}ee, ${theme.primaryColor}00)`,
          }}
        >
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              {/* Left - Back & Title */}
              <div className="flex items-center gap-3">
                <Link
                  href={`/truyen/${manga.slug}`}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                >
                  <ChevronLeft className="w-6 h-6" />
                </Link>
                <div className="text-white">
                  <h1 className="font-bold text-sm md:text-base line-clamp-1">
                    {manga.title}
                  </h1>
                  <p className="text-xs opacity-80">{currentChapter.name}</p>
                </div>
              </div>

              {/* Right - Actions */}
              <div className="flex items-center gap-2">
                <Link
                  href="/"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                  title="Trang chủ"
                >
                  <Home className="w-5 h-5" />
                </Link>
                <button
                  onClick={() => setShowChapterList(!showChapterList)}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                  title="Danh sách chapter"
                >
                  <List className="w-5 h-5" />
                </button>
                <button
                  onClick={toggleFullscreen}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                  title="Toàn màn hình"
                >
                  {isFullscreen ? (
                    <Minimize className="w-5 h-5" />
                  ) : (
                    <Maximize className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Chapter List Sidebar */}
        <div
          className={`fixed top-0 right-0 h-full w-80 z-50 transform transition-transform duration-300 ${
            showChapterList ? "translate-x-0" : "translate-x-full"
          }`}
          style={{ backgroundColor: theme.backgroundColor }}
        >
          <div className="p-4 border-b" style={{ borderColor: `${theme.primaryColor}30` }}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold" style={{ color: theme.primaryColor }}>
                Danh sách Chapter
              </h3>
              <button
                onClick={() => setShowChapterList(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/10 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="overflow-y-auto h-[calc(100%-60px)] custom-scrollbar">
            {manga.chapters.map((chapter, idx) => (
              <Link
                key={chapter.id}
                href={`/truyen/${manga.slug}/${chapter.slug}`}
                className={`block px-4 py-3 border-b transition-colors ${
                  chapter.slug === currentChapter.slug
                    ? "font-bold"
                    : "hover:bg-black/5"
                }`}
                style={{
                  borderColor: `${theme.primaryColor}15`,
                  backgroundColor:
                    chapter.slug === currentChapter.slug
                      ? `${theme.primaryColor}20`
                      : "transparent",
                  color:
                    chapter.slug === currentChapter.slug
                      ? theme.primaryColor
                      : theme.textColor,
                }}
                onClick={() => setShowChapterList(false)}
              >
                {chapter.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Overlay when sidebar open */}
        {showChapterList && (
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setShowChapterList(false)}
          />
        )}

        {/* Reader Content */}
        <div className="pt-16 pb-20">
          <div
            className={`container mx-auto ${
              readingMode === "vertical" ? "max-w-3xl" : "max-w-full"
            }`}
          >
            {readingMode === "vertical" ? (
              // Vertical Reading Mode
              <div className="flex flex-col items-center gap-1">
                {chapterImages.map((image) => (
                  <div key={image.id} className="w-full">
                    <img
                      src={image.url}
                      alt={`Trang ${image.page}`}
                      className="w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ) : (
              // Horizontal Reading Mode (Webtoon style single page)
              <div className="flex items-center justify-center min-h-[80vh]">
                <img
                  src={chapterImages[0].url}
                  alt="Trang 1"
                  className="max-h-[90vh] w-auto"
                />
              </div>
            )}
          </div>
        </div>

        {/* Bottom Navigation */}
        <nav
          className={`fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 ${
            showControls ? "translate-y-0" : "translate-y-full"
          }`}
          style={{
            background: `linear-gradient(to top, ${theme.primaryColor}ee, ${theme.primaryColor}00)`,
          }}
        >
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              {/* Prev Chapter */}
              {prevChapter ? (
                <Link
                  href={`/truyen/${manga.slug}/${prevChapter.slug}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span className="hidden sm:inline">Chap trước</span>
                </Link>
              ) : (
                <div className="w-32" />
              )}

              {/* Center - Settings */}
              <div className="flex items-center gap-2">
                {/* Background toggle */}
                <button
                  onClick={() =>
                    setReaderBg(
                      readerBg === "theme"
                        ? "light"
                        : readerBg === "light"
                        ? "dark"
                        : "theme"
                    )
                  }
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                  title="Đổi nền"
                >
                  {readerBg === "dark" ? (
                    <Moon className="w-5 h-5" />
                  ) : (
                    <Sun className="w-5 h-5" />
                  )}
                </button>

                {/* Reading mode toggle */}
                <button
                  onClick={() =>
                    setReadingMode(readingMode === "vertical" ? "horizontal" : "vertical")
                  }
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                  title={
                    readingMode === "vertical" ? "Chế độ ngang" : "Chế độ dọc"
                  }
                >
                  {readingMode === "vertical" ? (
                    <ChevronRight className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>

                {/* Scroll to top */}
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                  title="Lên đầu trang"
                >
                  <ChevronUp className="w-5 h-5" />
                </button>
              </div>

              {/* Next Chapter */}
              {nextChapter ? (
                <Link
                  href={`/truyen/${manga.slug}/${nextChapter.slug}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                >
                  <span className="hidden sm:inline">Chap sau</span>
                  <ChevronRight className="w-5 h-5" />
                </Link>
              ) : (
                <div className="w-32" />
              )}
            </div>
          </div>
        </nav>

        {/* Chapter End Navigation */}
        <div
          className="py-8 text-center"
          style={{ backgroundColor: `${theme.primaryColor}10` }}
        >
          <p className="text-lg font-bold mb-4" style={{ color: theme.primaryColor }}>
            Hết {currentChapter.name}
          </p>
          <div className="flex items-center justify-center gap-4">
            {prevChapter && (
              <Link
                href={`/truyen/${manga.slug}/${prevChapter.slug}`}
                className="px-6 py-3 rounded-xl font-bold transition-all hover:scale-105"
                style={{
                  backgroundColor: `${theme.primaryColor}20`,
                  color: theme.primaryColor,
                }}
              >
                ← Chap trước
              </Link>
            )}
            <Link
              href={`/truyen/${manga.slug}`}
              className="px-6 py-3 rounded-xl font-bold text-white transition-all hover:scale-105"
              style={{ backgroundColor: theme.primaryColor }}
            >
              Về trang truyện
            </Link>
            {nextChapter && (
              <Link
                href={`/truyen/${manga.slug}/${nextChapter.slug}`}
                className="px-6 py-3 rounded-xl font-bold transition-all hover:scale-105"
                style={{
                  backgroundColor: `${theme.primaryColor}20`,
                  color: theme.primaryColor,
                }}
              >
                Chap sau →
              </Link>
            )}
          </div>
        </div>
      </div>
    </MangaThemeProvider>
  );
}

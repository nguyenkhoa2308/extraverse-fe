"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const genres = [
  { name: "Manga (Nhật)", slug: "manga" },
  { name: "Manhua (Trung)", slug: "manhua" },
  { name: "Manhwa (Hàn)", slug: "manhwa" },
  { name: "Marvel Comics (Mỹ)", slug: "marvel-comics" },
  { name: "DC Comics (Mỹ)", slug: "dc-comics" },
];

const tags = [
  { name: "Action", count: 5377, slug: "action" },
  { name: "Romance", count: 5363, slug: "romance" },
  { name: "Comedy", count: 5078, slug: "comedy" },
  { name: "Fantasy", count: 3462, slug: "fantasy" },
  { name: "Drama", count: 3146, slug: "drama" },
  { name: "Adventure", count: 2839, slug: "adventure" },
  { name: "Ngôn Tình", count: 2610, slug: "ngon-tinh" },
  { name: "School Life", count: 2243, slug: "school-life" },
  { name: "Shoujo", count: 2051, slug: "shoujo" },
  { name: "Slice of Life", count: 1968, slug: "slice-of-life" },
  { name: "Supernatural", count: 1831, slug: "supernatural" },
  { name: "Shounen", count: 1815, slug: "shounen" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showGenres, setShowGenres] = useState(false);
  const [showTags, setShowTags] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleDarkMode = () => {
    // Add transition class before changing theme
    document.documentElement.classList.add("theme-transition");

    // Use requestAnimationFrame for smoother transition
    requestAnimationFrame(() => {
      setIsDarkMode(!isDarkMode);
      document.documentElement.classList.toggle("dark");
    });

    // Remove transition class after animation completes
    setTimeout(() => {
      document.documentElement.classList.remove("theme-transition");
    }, 400);
  };

  return (
    <header className="">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Mobile Menu Button */}
          <button
            type="button"
            className="xl:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M21 7.75H3C2.59 7.75 2.25 7.41 2.25 7C2.25 6.59 2.59 6.25 3 6.25H21C21.41 6.25 21.75 6.59 21.75 7C21.75 7.41 21.41 7.75 21 7.75Z" />
              <path d="M21 12.75H3C2.59 12.75 2.25 12.41 2.25 12C2.25 11.59 2.59 11.25 3 11.25H21C21.41 11.25 21.75 11.59 21.75 12C21.75 12.41 21.41 12.75 21 12.75Z" />
              <path d="M21 17.75H3C2.59 17.75 2.25 17.41 2.25 17C2.25 16.59 2.59 16.25 3 16.25H21C21.41 16.25 21.75 16.59 21.75 17C21.75 17.41 21.41 17.75 21 17.75Z" />
            </svg>
          </button>

          {/* Random Button Mobile */}
          <Link href="/random" className="xl:hidden p-2">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </Link>

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src={isDarkMode ? "/images/logo-dark.png" : "/images/logo.png"}
              alt="NetTruyen"
              width={150}
              height={40}
              className="h-8 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            <Link
              href="/random"
              className="px-4 py-2 hover:text-main font-medium transition-colors duration-300"
            >
              RANDOM
            </Link>
            <Link
              href="/hot"
              className="px-4 py-2 hover:text-main font-medium transition-colors duration-300"
            >
              HOT NHẤT
            </Link>

            {/* Thể loại Dropdown */}
            <div className="relative">
              <button
                type="button"
                className="flex items-center gap-1 px-4 py-2 hover:text-main font-medium transition-colors duration-300"
                onMouseEnter={() => setShowGenres(true)}
                onMouseLeave={() => setShowGenres(false)}
              >
                THỂ LOẠI
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {showGenres && (
                <div
                  className="absolute top-full left-0 bg-white dark:bg-gray-800 shadow-lg rounded-lg py-2 min-w-[200px] z-50"
                  onMouseEnter={() => setShowGenres(true)}
                  onMouseLeave={() => setShowGenres(false)}
                >
                  {genres.map((genre) => (
                    <Link
                      key={genre.slug}
                      href={`/the-loai/${genre.slug}`}
                      className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {genre.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Tags Dropdown */}
            <div className="relative">
              <button
                type="button"
                className="flex items-center gap-1 px-4 py-2 hover:text-main font-medium transition-colors duration-300"
                onMouseEnter={() => setShowTags(true)}
                onMouseLeave={() => setShowTags(false)}
              >
                TAGS
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {showTags && (
                <div
                  className="absolute top-full left-0 bg-white dark:bg-gray-800 shadow-lg rounded-lg py-2 min-w-[250px] max-h-[400px] overflow-y-auto z-50"
                  onMouseEnter={() => setShowTags(true)}
                  onMouseLeave={() => setShowTags(false)}
                >
                  {tags.map((tag) => (
                    <Link
                      key={tag.slug}
                      href={`/genre/${tag.slug}`}
                      className="flex items-center justify-between px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      <span>{tag.name}</span>
                      <span className="text-sm text-gray-400">
                        ({tag.count.toLocaleString()})
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/tags"
                    className="block px-4 py-2 text-blue-600 dark:text-blue-400 font-medium hover:bg-blue-50 dark:hover:bg-gray-700"
                  >
                    Xem tất cả
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Search Toggle Mobile */}
            <button
              type="button"
              className="xl:hidden p-2"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

            {/* Search Desktop */}
            <div className="hidden xl:flex items-center">
              <div className="relative flex items-center">
                <svg
                  className="absolute left-3 w-5 h-5 text-icon pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Tìm kiếm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-input-bg text-input-text placeholder:text-icon w-[330px] pl-10 pr-24 py-2 text-sm leading-6 rounded-xl outline-none transition-colors duration-300"
                />
                <Link
                  href="/tim-kiem"
                  className="absolute right-2.5 px-2 py-0.5 text-main text-sm rounded-xl bg-white/80 hover:bg-white font-bold transition-colors z-10"
                >
                  Nâng cao
                </Link>
              </div>
            </div>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="toggle-btn hidden xl:flex items-center justify-center relative w-[80px] h-[40px] rounded-full overflow-hidden"
              aria-label="Toggle dark mode"
              style={{
                backgroundImage: `url(${
                  isDarkMode
                    ? "/images/bg-darkmode.png"
                    : "/images/bg-lightmode.png"
                })`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Sliding icon */}
              <div
                className={`toggle-slider absolute h-full aspect-square flex items-center justify-center ${
                  isDarkMode ? "left-[40px]" : "left-0"
                }`}
              >
                <Image
                  src={
                    isDarkMode
                      ? "/images/btn-lightmode.png"
                      : "/images/btn-darkmode.png"
                  }
                  alt={
                    isDarkMode ? "Switch to light mode" : "Switch to dark mode"
                  }
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
            </button>

            {/* Login Button */}
            <button
              type="button"
              className="hidden xl:flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              ĐĂNG NHẬP
            </button>

            {/* Avatar Mobile */}
            <button
              type="button"
              className="xl:hidden p-1"
              aria-label="User account"
            >
              <Image
                src="/images/no-avatar.png"
                alt="Avatar"
                width={32}
                height={32}
                className="rounded-full"
              />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {isSearchOpen && (
          <div className="xl:hidden py-4 border-t border-border">
            <div className="relative flex items-center">
              <svg
                className="absolute left-4 w-5 h-5 text-icon pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Tìm kiếm truyện..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-input-bg text-input-text placeholder:text-icon w-full pl-12 pr-4 py-2 text-sm leading-6 rounded-xl border border-input-border focus:outline-none focus:border-main transition-colors"
                autoFocus
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="xl:hidden fixed inset-0 top-14 bg-[#2f3642] z-40 overflow-y-auto">
          <nav className="container mx-auto px-4 py-4">
            <Link
              href="/random"
              className="block py-3 text-gray-200 font-medium border-b border-gray-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Random
            </Link>
            <Link
              href="/hot"
              className="block py-3 text-gray-200 font-medium border-b border-gray-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Hot nhất
            </Link>

            <div className="py-3 border-b border-gray-600">
              <p className="font-semibold text-white mb-2">Thể loại</p>
              <div className="grid grid-cols-2 gap-2">
                {genres.map((genre) => (
                  <Link
                    key={genre.slug}
                    href={`/the-loai/${genre.slug}`}
                    className="text-gray-400 hover:text-blue-400"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {genre.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="py-3 border-b border-gray-600">
              <p className="font-semibold text-white mb-2">Tags phổ biến</p>
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 8).map((tag) => (
                  <Link
                    key={tag.slug}
                    href={`/genre/${tag.slug}`}
                    className="px-3 py-1 bg-[#3d4450] text-gray-300 rounded-full text-sm hover:bg-blue-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {tag.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Dark Mode Toggle Mobile */}
            <div className="flex items-center gap-3 py-3 w-full text-gray-200 font-medium">
              <button
                type="button"
                onClick={toggleDarkMode}
                className="toggle-btn relative w-[80px] h-[40px] rounded-full overflow-hidden flex-shrink-0"
                aria-label="Toggle dark mode"
                style={{
                  backgroundImage: `url(${
                    isDarkMode
                      ? "/images/bg-darkmode.png"
                      : "/images/bg-lightmode.png"
                  })`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div
                  className={`toggle-slider absolute h-full aspect-square flex items-center justify-center ${
                    isDarkMode ? "left-[40px]" : "left-0"
                  }`}
                >
                  <Image
                    src={
                      isDarkMode
                        ? "/images/btn-lightmode.png"
                        : "/images/btn-darkmode.png"
                    }
                    alt={
                      isDarkMode
                        ? "Switch to light mode"
                        : "Switch to dark mode"
                    }
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </button>
              <span>{isDarkMode ? "Chế độ sáng" : "Chế độ tối"}</span>
            </div>

            <button
              type="button"
              className="w-full mt-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-lg font-medium"
            >
              Đăng nhập
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

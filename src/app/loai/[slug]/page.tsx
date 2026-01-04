import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Home, Globe, BookOpen } from "lucide-react";
import { Header, Footer } from "@/components/layout";
import MangaGrid from "@/components/manga/MangaGrid";
import {
  getComicTypeBySlug,
  getAllComicTypeSlugs,
  getMangasByComicType,
  comicTypes,
} from "@/config/genresData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params
export async function generateStaticParams() {
  return getAllComicTypeSlugs().map((slug) => ({ slug }));
}

// Generate metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const comicType = getComicTypeBySlug(slug);

  if (!comicType) {
    return { title: "Không tìm thấy loại truyện" };
  }

  return {
    title: `Truyện ${comicType.name} - Đọc ${comicType.name} online`,
    description: comicType.description,
  };
}

export default async function ComicTypePage({ params }: PageProps) {
  const { slug } = await params;
  const comicType = getComicTypeBySlug(slug);

  if (!comicType) {
    notFound();
  }

  const mangas = getMangasByComicType(slug);
  const otherTypes = comicTypes.filter((t) => t.slug !== slug);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Banner */}
        <div
          className="relative py-12 md:py-20 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${comicType.color}25 0%, ${comicType.color}08 50%, transparent 100%)`,
          }}
        >
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-20 blur-3xl"
              style={{ backgroundColor: comicType.color }}
            />
            <div
              className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-15 blur-3xl"
              style={{ backgroundColor: comicType.color }}
            />
            {/* Flag pattern */}
            <div className="absolute top-10 right-10 text-[150px] opacity-10">
              {comicType.flag}
            </div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted mb-6">
              <Link href="/" className="hover:text-main transition-colors flex items-center gap-1">
                <Home className="w-4 h-4" />
                Trang chủ
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/loai" className="hover:text-main transition-colors">
                Loại truyện
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">{comicType.name}</span>
            </nav>

            {/* Comic Type Info */}
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div
                className="w-24 h-24 md:w-32 md:h-32 rounded-2xl flex items-center justify-center text-6xl md:text-7xl shadow-lg"
                style={{
                  backgroundColor: `${comicType.color}20`,
                  boxShadow: `0 10px 40px ${comicType.color}30`,
                }}
              >
                {comicType.flag}
              </div>
              <div className="flex-1">
                <h1
                  className="text-4xl md:text-5xl font-bold mb-3"
                  style={{ color: comicType.color }}
                >
                  {comicType.name}
                </h1>
                <p className="text-muted text-lg mb-4 max-w-2xl">
                  {comicType.description}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <span
                    className="px-4 py-2 rounded-full font-bold text-white"
                    style={{ backgroundColor: comicType.color }}
                  >
                    {comicType.count.toLocaleString()} truyện
                  </span>
                  <span className="flex items-center gap-2 text-muted">
                    <Globe className="w-4 h-4" />
                    {comicType.country}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Other Comic Types Navigation */}
        <div className="border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide">
              {comicTypes.map((type) => (
                <Link
                  key={type.id}
                  href={`/loai/${type.slug}`}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                    type.slug === slug
                      ? "text-white font-bold"
                      : "bg-card-bg hover:bg-card-bg-hover"
                  }`}
                  style={{
                    backgroundColor: type.slug === slug ? type.color : undefined,
                  }}
                >
                  <span>{type.flag}</span>
                  <span>{type.name}</span>
                  <span
                    className={`text-xs ${
                      type.slug === slug ? "text-white/80" : "text-muted"
                    }`}
                  >
                    ({type.count.toLocaleString()})
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-8">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-border">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" style={{ color: comicType.color }} />
              <h2 className="text-lg font-bold text-foreground">
                Danh sách {comicType.name}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <select className="px-3 py-2 rounded-lg bg-card-bg border border-border text-sm">
                <option>Tất cả thể loại</option>
                <option>Action</option>
                <option>Romance</option>
                <option>Comedy</option>
                <option>Fantasy</option>
              </select>
              <select className="px-3 py-2 rounded-lg bg-card-bg border border-border text-sm">
                <option>Mới cập nhật</option>
                <option>Xem nhiều nhất</option>
                <option>Đánh giá cao</option>
                <option>Mới nhất</option>
              </select>
              <select className="px-3 py-2 rounded-lg bg-card-bg border border-border text-sm">
                <option>Tất cả</option>
                <option>Đang tiến hành</option>
                <option>Hoàn thành</option>
              </select>
            </div>
          </div>

          {/* Manga Grid */}
          <MangaGrid mangas={mangas} columns={5} />

          {/* Pagination */}
          {mangas.length > 0 && (
            <div className="flex justify-center mt-8">
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 rounded-lg bg-card-bg border border-border hover:bg-card-bg-hover transition-colors">
                  Trước
                </button>
                <button
                  className="px-4 py-2 rounded-lg text-white"
                  style={{ backgroundColor: comicType.color }}
                >
                  1
                </button>
                <button className="px-4 py-2 rounded-lg bg-card-bg border border-border hover:bg-card-bg-hover transition-colors">
                  2
                </button>
                <button className="px-4 py-2 rounded-lg bg-card-bg border border-border hover:bg-card-bg-hover transition-colors">
                  3
                </button>
                <span className="px-2">...</span>
                <button className="px-4 py-2 rounded-lg bg-card-bg border border-border hover:bg-card-bg-hover transition-colors">
                  100
                </button>
                <button className="px-4 py-2 rounded-lg bg-card-bg border border-border hover:bg-card-bg-hover transition-colors">
                  Sau
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

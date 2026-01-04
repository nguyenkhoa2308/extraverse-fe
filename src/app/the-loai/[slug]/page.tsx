import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { Header, Footer } from "@/components/layout";
import MangaGrid from "@/components/manga/MangaGrid";
import {
  getGenreBySlug,
  getAllGenreSlugs,
  getMangasByGenre,
  genres,
} from "@/config/genresData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params
export async function generateStaticParams() {
  return getAllGenreSlugs().map((slug) => ({ slug }));
}

// Generate metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const genre = getGenreBySlug(slug);

  if (!genre) {
    return { title: "Không tìm thấy thể loại" };
  }

  return {
    title: `Truyện ${genre.name} - Đọc truyện online`,
    description: genre.description,
  };
}

export default async function GenrePage({ params }: PageProps) {
  const { slug } = await params;
  const genre = getGenreBySlug(slug);

  if (!genre) {
    notFound();
  }

  const mangas = getMangasByGenre(slug);
  const otherGenres = genres.filter((g) => g.slug !== slug).slice(0, 8);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Banner */}
        <div
          className="relative py-12 md:py-16"
          style={{
            background: `linear-gradient(135deg, ${genre.color}20 0%, ${genre.color}05 100%)`,
          }}
        >
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted mb-6">
              <Link href="/" className="hover:text-main transition-colors flex items-center gap-1">
                <Home className="w-4 h-4" />
                Trang chủ
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/the-loai" className="hover:text-main transition-colors">
                Thể loại
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">{genre.name}</span>
            </nav>

            {/* Genre Info */}
            <div className="flex items-start gap-6">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
                style={{ backgroundColor: `${genre.color}30` }}
              >
                {genre.icon}
              </div>
              <div className="flex-1">
                <h1
                  className="text-3xl md:text-4xl font-bold mb-2"
                  style={{ color: genre.color }}
                >
                  Truyện {genre.name}
                </h1>
                <p className="text-muted mb-3">{genre.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span
                    className="px-3 py-1 rounded-full font-medium"
                    style={{
                      backgroundColor: `${genre.color}20`,
                      color: genre.color,
                    }}
                  >
                    {genre.count.toLocaleString()} truyện
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: genre.color }}
          />
          <div
            className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: genre.color }}
          />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="flex-1">
              {/* Filter Bar */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                <h2 className="text-lg font-bold text-foreground">
                  Danh sách truyện
                </h2>
                <div className="flex items-center gap-2">
                  <select className="px-3 py-2 rounded-lg bg-card-bg border border-border text-sm">
                    <option>Mới cập nhật</option>
                    <option>Xem nhiều nhất</option>
                    <option>Đánh giá cao</option>
                    <option>A-Z</option>
                  </select>
                </div>
              </div>

              {/* Manga Grid */}
              <MangaGrid mangas={mangas} columns={5} />

              {/* Pagination placeholder */}
              {mangas.length > 0 && (
                <div className="flex justify-center mt-8">
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 rounded-lg bg-card-bg border border-border hover:bg-card-bg-hover transition-colors">
                      Trước
                    </button>
                    <button
                      className="px-4 py-2 rounded-lg text-white"
                      style={{ backgroundColor: genre.color }}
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
                      Sau
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:w-72">
              {/* Other Genres */}
              <div className="bg-card-bg rounded-xl p-4">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <span
                    className="w-1 h-5 rounded-full"
                    style={{ backgroundColor: genre.color }}
                  />
                  Thể loại khác
                </h3>
                <div className="flex flex-wrap gap-2">
                  {otherGenres.map((g) => (
                    <Link
                      key={g.id}
                      href={`/the-loai/${g.slug}`}
                      className="px-3 py-1.5 rounded-full text-sm font-medium transition-all hover:scale-105"
                      style={{
                        backgroundColor: `${g.color}15`,
                        color: g.color,
                      }}
                    >
                      {g.icon} {g.name}
                    </Link>
                  ))}
                  <Link
                    href="/the-loai"
                    className="px-3 py-1.5 rounded-full text-sm font-medium bg-main/10 text-main hover:bg-main/20 transition-colors"
                  >
                    Xem tất cả →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

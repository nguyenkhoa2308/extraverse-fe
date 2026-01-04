import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Home, Tag as TagIcon } from "lucide-react";
import { Header, Footer } from "@/components/layout";
import MangaGrid from "@/components/manga/MangaGrid";
import {
  getTagBySlug,
  getAllTagSlugs,
  getMangasByTag,
  tags,
} from "@/config/genresData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params
export async function generateStaticParams() {
  return getAllTagSlugs().map((slug) => ({ slug }));
}

// Generate metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = getTagBySlug(slug);

  if (!tag) {
    return { title: "Không tìm thấy tag" };
  }

  return {
    title: `#${tag.name} - Đọc truyện online`,
    description: tag.description,
  };
}

export default async function TagPage({ params }: PageProps) {
  const { slug } = await params;
  const tag = getTagBySlug(slug);

  if (!tag) {
    notFound();
  }

  const mangas = getMangasByTag(slug);
  const relatedTags = tags.filter((t) => t.slug !== slug).slice(0, 10);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Banner */}
        <div
          className="relative py-12 md:py-16"
          style={{
            background: `linear-gradient(135deg, ${tag.color}15 0%, transparent 100%)`,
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
              <Link href="/tag" className="hover:text-main transition-colors">
                Tags
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">#{tag.name}</span>
            </nav>

            {/* Tag Info */}
            <div className="flex items-start gap-6">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: `${tag.color}20` }}
              >
                <TagIcon className="w-10 h-10" style={{ color: tag.color }} />
              </div>
              <div className="flex-1">
                <h1
                  className="text-3xl md:text-4xl font-bold mb-2"
                  style={{ color: tag.color }}
                >
                  #{tag.name}
                </h1>
                <p className="text-muted mb-3">{tag.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span
                    className="px-3 py-1 rounded-full font-medium"
                    style={{
                      backgroundColor: `${tag.color}20`,
                      color: tag.color,
                    }}
                  >
                    {tag.count.toLocaleString()} truyện
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: tag.color }}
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
                      style={{ backgroundColor: tag.color }}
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
              {/* Related Tags */}
              <div className="bg-card-bg rounded-xl p-4">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <span
                    className="w-1 h-5 rounded-full"
                    style={{ backgroundColor: tag.color }}
                  />
                  Tags liên quan
                </h3>
                <div className="flex flex-wrap gap-2">
                  {relatedTags.map((t) => (
                    <Link
                      key={t.id}
                      href={`/tag/${t.slug}`}
                      className="px-3 py-1.5 rounded-lg text-sm border transition-all hover:scale-105"
                      style={{
                        borderColor: `${t.color}40`,
                        color: t.color,
                      }}
                    >
                      #{t.name}
                    </Link>
                  ))}
                  <Link
                    href="/tag"
                    className="px-3 py-1.5 rounded-lg text-sm font-medium bg-main/10 text-main hover:bg-main/20 transition-colors"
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

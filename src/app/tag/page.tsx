import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Home, Hash } from "lucide-react";
import { Header, Footer } from "@/components/layout";
import { tags } from "@/config/genresData";

export const metadata: Metadata = {
  title: "Tags truyện - Đọc truyện online",
  description: "Danh sách tất cả tags truyện tranh",
};

export default function TagsPage() {
  // Group tags by first letter or category
  const popularTags = tags.filter((t) => t.count > 3000);
  const otherTags = tags.filter((t) => t.count <= 3000);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Banner */}
        <div className="relative py-12 md:py-16 bg-gradient-to-br from-main/10 via-transparent to-main/5">
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted mb-6">
              <Link href="/" className="hover:text-main transition-colors flex items-center gap-1">
                <Home className="w-4 h-4" />
                Trang chủ
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">Tags</span>
            </nav>

            {/* Page Title */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-main/20 flex items-center justify-center">
                <Hash className="w-8 h-8 text-main" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-main">
                  Tags Truyện
                </h1>
                <p className="text-muted mt-1">
                  Khám phá {tags.length} tags truyện tranh
                </p>
              </div>
            </div>
          </div>

          {/* Decorative */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-main/10 blur-3xl" />
        </div>

        {/* Tags Content */}
        <div className="container mx-auto px-4 py-8">
          {/* Popular Tags */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-main rounded-full" />
              Tags Phổ Biến
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {popularTags.map((tag) => (
                <Link
                  key={tag.id}
                  href={`/tag/${tag.slug}`}
                  className="group relative overflow-hidden rounded-xl p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg border border-transparent hover:border-opacity-50"
                  style={{
                    backgroundColor: `${tag.color}08`,
                    borderColor: tag.color,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3
                        className="text-lg font-bold group-hover:translate-x-1 transition-transform"
                        style={{ color: tag.color }}
                      >
                        #{tag.name}
                      </h3>
                      <p className="text-sm text-muted mt-1 line-clamp-1">
                        {tag.description}
                      </p>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-sm font-bold"
                      style={{
                        backgroundColor: `${tag.color}20`,
                        color: tag.color,
                      }}
                    >
                      {tag.count.toLocaleString()}
                    </span>
                  </div>

                  {/* Hover decoration */}
                  <div
                    className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full opacity-0 group-hover:opacity-20 transition-opacity"
                    style={{ backgroundColor: tag.color }}
                  />
                </Link>
              ))}
            </div>
          </section>

          {/* Other Tags */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-main rounded-full" />
              Tất Cả Tags
            </h2>
            <div className="bg-card-bg rounded-xl p-6">
              <div className="flex flex-wrap gap-3">
                {otherTags.map((tag) => (
                  <Link
                    key={tag.id}
                    href={`/tag/${tag.slug}`}
                    className="group px-4 py-2 rounded-lg border transition-all duration-300 hover:scale-105 hover:shadow-md flex items-center gap-2"
                    style={{
                      borderColor: `${tag.color}30`,
                      backgroundColor: `${tag.color}05`,
                    }}
                  >
                    <span
                      className="font-medium group-hover:font-bold transition-all"
                      style={{ color: tag.color }}
                    >
                      #{tag.name}
                    </span>
                    <span className="text-xs text-muted">
                      ({tag.count.toLocaleString()})
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Tag Cloud Visual */}
          <section className="mt-10">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-main rounded-full" />
              Tag Cloud
            </h2>
            <div className="bg-card-bg rounded-xl p-8 flex flex-wrap items-center justify-center gap-4">
              {tags.map((tag) => {
                // Size based on count
                const size = Math.min(Math.max(tag.count / 1000, 0.8), 2);
                return (
                  <Link
                    key={tag.id}
                    href={`/tag/${tag.slug}`}
                    className="transition-all duration-300 hover:scale-110"
                    style={{
                      fontSize: `${size}rem`,
                      color: tag.color,
                      opacity: 0.7 + (tag.count / 10000) * 0.3,
                    }}
                  >
                    #{tag.name}
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

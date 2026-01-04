import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Home, Layers } from "lucide-react";
import { Header, Footer } from "@/components/layout";
import { genres } from "@/config/genresData";

export const metadata: Metadata = {
  title: "Thể loại truyện - Đọc truyện online",
  description: "Danh sách tất cả thể loại truyện tranh",
};

export default function GenresPage() {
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
              <span className="text-foreground font-medium">Thể loại</span>
            </nav>

            {/* Page Title */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-main/20 flex items-center justify-center">
                <Layers className="w-8 h-8 text-main" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-main">
                  Thể Loại Truyện
                </h1>
                <p className="text-muted mt-1">
                  Khám phá {genres.length} thể loại truyện tranh
                </p>
              </div>
            </div>
          </div>

          {/* Decorative */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-main/10 blur-3xl" />
        </div>

        {/* Genres Grid */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {genres.map((genre) => (
              <Link
                key={genre.id}
                href={`/the-loai/${genre.slug}`}
                className="group relative overflow-hidden rounded-xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                style={{
                  backgroundColor: `${genre.color}10`,
                }}
              >
                {/* Background gradient on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${genre.color}20 0%, ${genre.color}05 100%)`,
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-4xl">{genre.icon}</span>
                    <span
                      className="px-2 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${genre.color}20`,
                        color: genre.color,
                      }}
                    >
                      {genre.count.toLocaleString()}
                    </span>
                  </div>

                  <h2
                    className="text-xl font-bold mb-2 group-hover:translate-x-1 transition-transform"
                    style={{ color: genre.color }}
                  >
                    {genre.name}
                  </h2>

                  <p className="text-sm text-muted line-clamp-2">
                    {genre.description}
                  </p>

                  {/* Arrow indicator */}
                  <div
                    className="mt-4 flex items-center gap-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: genre.color }}
                  >
                    Xem truyện
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Corner decoration */}
                <div
                  className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: genre.color }}
                />
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Home, Globe, BookOpen, TrendingUp } from "lucide-react";
import { Header, Footer } from "@/components/layout";
import { comicTypes } from "@/config/genresData";

export const metadata: Metadata = {
  title: "Loại truyện - Manga, Manhua, Manhwa, Comic",
  description: "Khám phá các loại truyện tranh từ Nhật Bản, Trung Quốc, Hàn Quốc và phương Tây",
};

export default function ComicTypesPage() {
  // Calculate total
  const totalCount = comicTypes.reduce((sum, type) => sum + type.count, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Banner */}
        <div className="relative py-12 md:py-16 bg-gradient-to-br from-main/10 via-transparent to-main/5 overflow-hidden">
          {/* Background flags */}
          <div className="absolute inset-0 flex items-center justify-around opacity-5 text-[200px]">
            {comicTypes.slice(0, 4).map((type) => (
              <span key={type.id}>{type.flag}</span>
            ))}
          </div>

          <div className="container mx-auto px-4 relative z-10">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted mb-6">
              <Link href="/" className="hover:text-main transition-colors flex items-center gap-1">
                <Home className="w-4 h-4" />
                Trang chủ
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">Loại truyện</span>
            </nav>

            {/* Page Title */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-main/20 flex items-center justify-center">
                <Globe className="w-8 h-8 text-main" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-main">
                  Loại Truyện
                </h1>
                <p className="text-muted mt-1">
                  {totalCount.toLocaleString()} truyện từ {comicTypes.length} loại khác nhau
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Comic Types Grid */}
        <div className="container mx-auto px-4 py-8">
          {/* Featured Types */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {comicTypes.map((type, index) => (
              <Link
                key={type.id}
                href={`/loai/${type.slug}`}
                className={`group relative overflow-hidden rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${
                  index < 3 ? "md:col-span-1" : ""
                }`}
                style={{
                  background: `linear-gradient(135deg, ${type.color}15 0%, ${type.color}05 100%)`,
                }}
              >
                {/* Background gradient on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${type.color}25 0%, ${type.color}10 100%)`,
                  }}
                />

                {/* Flag background */}
                <div className="absolute -right-4 -bottom-4 text-[120px] opacity-10 group-hover:opacity-20 transition-opacity">
                  {type.flag}
                </div>

                {/* Content */}
                <div className="relative z-10 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center text-4xl"
                      style={{ backgroundColor: `${type.color}20` }}
                    >
                      {type.flag}
                    </div>
                    <div
                      className="px-3 py-1 rounded-full text-sm font-bold text-white"
                      style={{ backgroundColor: type.color }}
                    >
                      {type.count.toLocaleString()}
                    </div>
                  </div>

                  <h2
                    className="text-2xl font-bold mb-2 group-hover:translate-x-1 transition-transform"
                    style={{ color: type.color }}
                  >
                    {type.name}
                  </h2>

                  <p className="text-sm text-muted mb-3 line-clamp-2">
                    {type.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted flex items-center gap-1">
                      <Globe className="w-4 h-4" />
                      {type.country}
                    </span>
                    <span
                      className="flex items-center gap-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: type.color }}
                    >
                      Xem truyện
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>

                {/* Border glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 0 2px ${type.color}40`,
                  }}
                />
              </Link>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="bg-card-bg rounded-2xl p-6 mb-10">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-main" />
              Thống kê nhanh
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {comicTypes.map((type) => (
                <Link
                  key={type.id}
                  href={`/loai/${type.slug}`}
                  className="text-center p-4 rounded-xl transition-all hover:scale-105"
                  style={{ backgroundColor: `${type.color}10` }}
                >
                  <div className="text-3xl mb-2">{type.flag}</div>
                  <div className="font-bold" style={{ color: type.color }}>
                    {type.name}
                  </div>
                  <div className="text-sm text-muted">
                    {type.count.toLocaleString()} truyện
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Comparison Table */}
          <div className="bg-card-bg rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-border">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-main" />
                So sánh các loại truyện
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-bold text-foreground">Loại</th>
                    <th className="text-left p-4 font-bold text-foreground">Xuất xứ</th>
                    <th className="text-left p-4 font-bold text-foreground">Đặc điểm</th>
                    <th className="text-center p-4 font-bold text-foreground">Số lượng</th>
                    <th className="text-center p-4 font-bold text-foreground">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {comicTypes.map((type) => (
                    <tr
                      key={type.id}
                      className="border-b border-border/50 hover:bg-card-bg-hover transition-colors"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{type.flag}</span>
                          <span className="font-bold" style={{ color: type.color }}>
                            {type.name}
                          </span>
                        </div>
                      </td>
                      <td className="p-4 text-muted">{type.country}</td>
                      <td className="p-4 text-sm text-muted max-w-xs">
                        {type.description}
                      </td>
                      <td className="p-4 text-center">
                        <span
                          className="px-3 py-1 rounded-full text-sm font-bold text-white"
                          style={{ backgroundColor: type.color }}
                        >
                          {type.count.toLocaleString()}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <Link
                          href={`/loai/${type.slug}`}
                          className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105"
                          style={{
                            backgroundColor: `${type.color}15`,
                            color: type.color,
                          }}
                        >
                          Xem truyện
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

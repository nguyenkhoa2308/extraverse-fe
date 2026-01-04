import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import MangaDetailContent from "@/components/manga/MangaDetailContent";
import { getMangaBySlug, getAllMangaSlugs } from "@/config/mangaData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params for all manga
export async function generateStaticParams() {
  const slugs = getAllMangaSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const manga = getMangaBySlug(slug);

  if (!manga) {
    return {
      title: "Không tìm thấy truyện",
    };
  }

  return {
    title: `${manga.title} - Đọc truyện online`,
    description: manga.description,
    openGraph: {
      title: manga.title,
      description: manga.description,
      images: [manga.posterUrl],
    },
  };
}

export default async function MangaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const manga = getMangaBySlug(slug);

  if (!manga) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <MangaDetailContent manga={manga} />
      </main>
      <Footer />
    </div>
  );
}

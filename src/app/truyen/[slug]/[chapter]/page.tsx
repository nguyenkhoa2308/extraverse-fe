import { notFound } from "next/navigation";
import { Metadata } from "next";
import ChapterReader from "@/components/manga/ChapterReader";
import { getMangaBySlug, getAllMangaSlugs, mangaDatabase } from "@/config/mangaData";

interface PageProps {
  params: Promise<{ slug: string; chapter: string }>;
}

// Generate static params for all chapters
export async function generateStaticParams() {
  const paths: { slug: string; chapter: string }[] = [];

  Object.values(mangaDatabase).forEach((manga) => {
    manga.chapters.forEach((chapter) => {
      paths.push({
        slug: manga.slug,
        chapter: chapter.slug,
      });
    });
  });

  return paths;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, chapter: chapterSlug } = await params;
  const manga = getMangaBySlug(slug);

  if (!manga) {
    return { title: "Không tìm thấy truyện" };
  }

  const chapter = manga.chapters.find((c) => c.slug === chapterSlug);

  if (!chapter) {
    return { title: "Không tìm thấy chapter" };
  }

  return {
    title: `${chapter.name} - ${manga.title}`,
    description: `Đọc ${chapter.name} của ${manga.title} online miễn phí`,
    openGraph: {
      title: `${chapter.name} - ${manga.title}`,
      description: `Đọc ${chapter.name} của ${manga.title} online miễn phí`,
      images: [manga.posterUrl],
    },
  };
}

export default async function ChapterPage({ params }: PageProps) {
  const { slug, chapter: chapterSlug } = await params;
  const manga = getMangaBySlug(slug);

  if (!manga) {
    notFound();
  }

  const chapterIndex = manga.chapters.findIndex((c) => c.slug === chapterSlug);
  const currentChapter = manga.chapters[chapterIndex];

  if (!currentChapter) {
    notFound();
  }

  return (
    <ChapterReader
      manga={manga}
      currentChapter={currentChapter}
      chapterIndex={chapterIndex}
    />
  );
}

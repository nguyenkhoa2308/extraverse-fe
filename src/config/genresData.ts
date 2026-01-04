// Genre and Tag data configuration

export interface Genre {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  icon: string;
  count: number;
}

// Comic Type (by country/format)
export interface ComicType {
  id: string;
  name: string;
  slug: string;
  description: string;
  country: string;
  flag: string;
  color: string;
  count: number;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  count: number;
}

// Comic Types data (by country/format)
export const comicTypes: ComicType[] = [
  {
    id: "1",
    name: "Manga",
    slug: "manga",
    description: "Truyện tranh Nhật Bản - đọc từ phải sang trái, nổi tiếng với phong cách vẽ đặc trưng và đa dạng thể loại",
    country: "Nhật Bản",
    flag: "🇯🇵",
    color: "#E74C3C",
    count: 15678,
  },
  {
    id: "2",
    name: "Manhua",
    slug: "manhua",
    description: "Truyện tranh Trung Quốc - thường có chủ đề tu tiên, võ thuật, xuyên không với màu sắc rực rỡ",
    country: "Trung Quốc",
    flag: "🇨🇳",
    color: "#F44336",
    count: 8945,
  },
  {
    id: "3",
    name: "Manhwa",
    slug: "manhwa",
    description: "Truyện tranh Hàn Quốc - định dạng dọc, màu sắc đẹp, thường có chủ đề hiện đại và romance",
    country: "Hàn Quốc",
    flag: "🇰🇷",
    color: "#2196F3",
    count: 6543,
  },
  {
    id: "4",
    name: "Comic",
    slug: "comic",
    description: "Truyện tranh phương Tây - Marvel, DC và các nhà xuất bản Mỹ/Châu Âu với siêu anh hùng",
    country: "Mỹ/Châu Âu",
    flag: "🇺🇸",
    color: "#3F51B5",
    count: 2345,
  },
  {
    id: "5",
    name: "Webtoon",
    slug: "webtoon",
    description: "Truyện tranh kỹ thuật số định dạng dọc, tối ưu cho đọc trên điện thoại",
    country: "Quốc tế",
    flag: "🌐",
    color: "#00E676",
    count: 4567,
  },
  {
    id: "6",
    name: "Light Novel",
    slug: "light-novel",
    description: "Tiểu thuyết nhẹ Nhật Bản có minh họa, thường được chuyển thể thành manga/anime",
    country: "Nhật Bản",
    flag: "🇯🇵",
    color: "#9C27B0",
    count: 1234,
  },
];

// Genres data
export const genres: Genre[] = [
  {
    id: "1",
    name: "Action",
    slug: "action",
    description: "Truyện hành động với những pha chiến đấu gay cấn, kịch tính",
    color: "#E74C3C",
    icon: "⚔️",
    count: 5377,
  },
  {
    id: "2",
    name: "Romance",
    slug: "romance",
    description: "Truyện tình cảm lãng mạn, ngọt ngào",
    color: "#E91E63",
    icon: "💕",
    count: 5363,
  },
  {
    id: "3",
    name: "Comedy",
    slug: "comedy",
    description: "Truyện hài hước, vui nhộn mang lại tiếng cười",
    color: "#FF9800",
    icon: "😂",
    count: 5078,
  },
  {
    id: "4",
    name: "Fantasy",
    slug: "fantasy",
    description: "Truyện giả tưởng với thế giới ma thuật, phép thuật",
    color: "#9C27B0",
    icon: "🧙",
    count: 3462,
  },
  {
    id: "5",
    name: "Adventure",
    slug: "adventure",
    description: "Truyện phiêu lưu khám phá thế giới mới",
    color: "#4CAF50",
    icon: "🗺️",
    count: 4521,
  },
  {
    id: "6",
    name: "Sci-Fi",
    slug: "sci-fi",
    description: "Truyện khoa học viễn tưởng về công nghệ tương lai",
    color: "#00BCD4",
    icon: "🚀",
    count: 1892,
  },
  {
    id: "7",
    name: "Slice of Life",
    slug: "slice-of-life",
    description: "Truyện đời thường, cuộc sống hàng ngày",
    color: "#8BC34A",
    icon: "🌸",
    count: 3245,
  },
  {
    id: "8",
    name: "Horror",
    slug: "horror",
    description: "Truyện kinh dị, rùng rợn",
    color: "#37474F",
    icon: "👻",
    count: 1456,
  },
  {
    id: "9",
    name: "Mystery",
    slug: "mystery",
    description: "Truyện bí ẩn, trinh thám",
    color: "#673AB7",
    icon: "🔍",
    count: 2134,
  },
  {
    id: "10",
    name: "Drama",
    slug: "drama",
    description: "Truyện chính kịch đầy cảm xúc",
    color: "#3F51B5",
    icon: "🎭",
    count: 4567,
  },
  {
    id: "11",
    name: "Sports",
    slug: "sports",
    description: "Truyện thể thao, thi đấu",
    color: "#FF5722",
    icon: "⚽",
    count: 987,
  },
  {
    id: "12",
    name: "Martial Arts",
    slug: "martial-arts",
    description: "Truyện võ thuật, kiếm hiệp",
    color: "#795548",
    icon: "🥋",
    count: 2876,
  },
];

// Tags data
export const tags: Tag[] = [
  {
    id: "1",
    name: "Shounen",
    slug: "shounen",
    description: "Truyện dành cho nam thiếu niên",
    color: "#2196F3",
    count: 6234,
  },
  {
    id: "2",
    name: "Shoujo",
    slug: "shoujo",
    description: "Truyện dành cho nữ thiếu niên",
    color: "#E91E63",
    count: 3456,
  },
  {
    id: "3",
    name: "Seinen",
    slug: "seinen",
    description: "Truyện dành cho nam trưởng thành",
    color: "#607D8B",
    count: 2345,
  },
  {
    id: "4",
    name: "Josei",
    slug: "josei",
    description: "Truyện dành cho nữ trưởng thành",
    color: "#9C27B0",
    count: 1234,
  },
  {
    id: "5",
    name: "Isekai",
    slug: "isekai",
    description: "Truyện xuyên không sang thế giới khác",
    color: "#00BCD4",
    count: 4567,
  },
  {
    id: "6",
    name: "Harem",
    slug: "harem",
    description: "Truyện có nhiều nhân vật nữ yêu nhân vật nam chính",
    color: "#F44336",
    count: 2345,
  },
  {
    id: "7",
    name: "School Life",
    slug: "school-life",
    description: "Truyện về cuộc sống học đường",
    color: "#4CAF50",
    count: 3678,
  },
  {
    id: "8",
    name: "Supernatural",
    slug: "supernatural",
    description: "Truyện siêu nhiên, huyền bí",
    color: "#673AB7",
    count: 4123,
  },
  {
    id: "9",
    name: "Mecha",
    slug: "mecha",
    description: "Truyện về robot khổng lồ",
    color: "#FF9800",
    count: 876,
  },
  {
    id: "10",
    name: "Psychological",
    slug: "psychological",
    description: "Truyện tâm lý học, phân tích nhân vật",
    color: "#37474F",
    count: 1567,
  },
  {
    id: "11",
    name: "Historical",
    slug: "historical",
    description: "Truyện lịch sử, cổ đại",
    color: "#795548",
    count: 1890,
  },
  {
    id: "12",
    name: "Manhua",
    slug: "manhua",
    description: "Truyện tranh Trung Quốc",
    color: "#F44336",
    count: 5678,
  },
  {
    id: "13",
    name: "Manhwa",
    slug: "manhwa",
    description: "Truyện tranh Hàn Quốc",
    color: "#2196F3",
    count: 4321,
  },
  {
    id: "14",
    name: "Webtoon",
    slug: "webtoon",
    description: "Truyện tranh kỹ thuật số dọc",
    color: "#00E676",
    count: 3456,
  },
  {
    id: "15",
    name: "Cultivation",
    slug: "cultivation",
    description: "Truyện tu tiên, tu luyện",
    color: "#9C27B0",
    count: 2345,
  },
  {
    id: "16",
    name: "Reincarnation",
    slug: "reincarnation",
    description: "Truyện tái sinh, đầu thai",
    color: "#00BCD4",
    count: 3210,
  },
];

// Helper functions
export function getGenreBySlug(slug: string): Genre | null {
  return genres.find((g) => g.slug === slug) || null;
}

export function getTagBySlug(slug: string): Tag | null {
  return tags.find((t) => t.slug === slug) || null;
}

export function getAllGenreSlugs(): string[] {
  return genres.map((g) => g.slug);
}

export function getAllTagSlugs(): string[] {
  return tags.map((t) => t.slug);
}

// Mock manga data for genres/tags
import { mangaDatabase } from "./mangaData";

export function getMangasByGenre(genreSlug: string) {
  const genre = getGenreBySlug(genreSlug);
  if (!genre) return [];

  return Object.values(mangaDatabase).filter((manga) =>
    manga.genres.some((g) => g.toLowerCase() === genre.name.toLowerCase())
  );
}

export function getMangasByTag(tagSlug: string) {
  const tag = getTagBySlug(tagSlug);
  if (!tag) return [];

  return Object.values(mangaDatabase).filter((manga) =>
    manga.tags.some((t) => t.toLowerCase().replace(/\s+/g, "-") === tagSlug)
  );
}

// Comic type helpers
export function getComicTypeBySlug(slug: string): ComicType | null {
  return comicTypes.find((c) => c.slug === slug) || null;
}

export function getAllComicTypeSlugs(): string[] {
  return comicTypes.map((c) => c.slug);
}

export function getMangasByComicType(typeSlug: string) {
  // Mock: return all mangas for now, in real app filter by type
  return Object.values(mangaDatabase);
}

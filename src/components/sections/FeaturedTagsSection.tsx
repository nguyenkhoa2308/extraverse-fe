"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface FeaturedTag {
  id: string;
  name: string;
  slug: string;
  count: number;
  color: string;
  imageUrl: string;
}

const featuredTags: FeaturedTag[] = [
  {
    id: "1",
    name: "ACTION",
    slug: "action",
    count: 5377,
    color: "#596FB7",
    imageUrl: "/images/home/tag-img/action.png",
  },
  {
    id: "2",
    name: "ROMANCE",
    slug: "romance",
    count: 5363,
    color: "#DF7861",
    imageUrl: "/images/home/tag-img/romance.png",
  },
  {
    id: "3",
    name: "COMEDY",
    slug: "comedy",
    count: 5078,
    color: "#4CAF50",
    imageUrl: "/images/home/tag-img/comedy.png",
  },
  {
    id: "4",
    name: "FANTASY",
    slug: "fantasy",
    count: 3462,
    color: "#7C4DFF",
    imageUrl: "/images/home/tag-img/fantasy.png",
  },
];

const TagCard = ({ tag }: { tag: FeaturedTag }) => (
  <Link
    href={`/the-loai/${tag.slug}`}
    className="relative flex flex-col h-[235px] rounded-2xl overflow-hidden group cursor-pointer"
    aria-label={tag.name}
  >
    {/* Background SVG Shape */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 325 234"
      fill="none"
      className="absolute inset-0 duration-200 z-[-1] w-full h-full"
      preserveAspectRatio="none"
    >
      <path
        d="M0 222.626V11.5503C0 6.83781 5 4.49225e-05 14 4.49225e-05L44.5 0C53.5 0 65 4.27481 65 15.5749C65 26.875 57 25.5543 47.8528 31.15C38.7055 36.7456 23.9264 51.2352 77.7607 49.4022C94.5912 48.8291 97.6994 36.0883 97.6994 21.9063C97.6994 7.7244 115.644 3.35107e-05 139.571 3.35107e-05H291.104C305.061 3.351e-05 325 3.43323e-05 325 18.3306V37.2279C325 49.1427 305.061 53.0683 293.098 53.0683H230.5C195.399 53.0683 189.417 90.2899 230.5 90.2899H279.141C315.031 90.2899 325 98.5387 325 113.203V175.883C325 193.297 309.049 197.88 281.135 197.88H189.417C159.509 197.88 160.628 215.015 147 226.406C134.938 236.488 123.62 233.624 41.8712 233.624C17.9448 233.624 0 232.707 0 222.626Z"
        fill={tag.color}
      />
    </svg>

    {/* Tag Name with Arrow */}
    <h3 className="text-lg font-bold uppercase pt-1 px-[10px] m-0">
      <span className="text-white flex items-center gap-[10px] justify-end">
        {tag.name}
        <span className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-[#596fb7]">
          <ArrowUpRight className="w-5 h-5" />
        </span>
      </span>
    </h3>

    <div className="flex items-center gap-4 pr-8 mt-auto">
      {/* Character Image */}
        <img
          src={tag.imageUrl}
          alt={tag.name}
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-contain object-bottom drop-shadow-lg will-change-transform transition-all duration-500 group-hover:scale-115"
          
        />

      {/* Count */}
      <div className="flex flex-col items-center capitalize ml-auto text-white">
        <strong className="text-md font-bold block leading-tight">{tag.count}</strong>
        <span className="text-sm opacity-90">Bộ Truyện</span>
      </div>
    </div>
  </Link>
);

const FeaturedTagsSection = () => {
  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-main uppercase flex items-center gap-2">
            <span className="w-1 h-6 bg-main rounded-full"></span>
            Tags Nổi Bật
          </h2>
          <p className="text-sm text-muted">Các tags tại Hang Truyện</p>
        </div>

        {/* Tags Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredTags.map((tag) => (
            <TagCard key={tag.id} tag={tag} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTagsSection;

"use client";

import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import Image from "next/image";
import Link from "next/link";

interface SlideData {
  id: string;
  category: string;
  categorySlug: string;
  label: string;
  bgImage: string;
  leftImage: string;
  centerImage: string;
  rightImage: string;
  className?: string;
}

const slides: SlideData[] = [
  {
    id: "1",
    category: "Nhật Bản",
    categorySlug: "manga",
    label: "Truyện",
    bgImage: "/images/home/bg-slide1.png",
    leftImage: "/images/home/mb-11.png",
    centerImage: "/images/home/mb-12.png",
    rightImage: "/images/home/mb-13.png",
  },
  {
    id: "2",
    category: "DC COMICS",
    categorySlug: "dc-comics",
    label: "Truyện",
    bgImage: "/images/home/bg-slide2.png",
    leftImage: "/images/home/mb-21.png",
    centerImage: "/images/home/mb-22.png",
    rightImage: "/images/home/mb-23.png",
    className: "dc-comics",
  },
  {
    id: "3",
    category: "Hàn Quốc",
    categorySlug: "manhwa",
    label: "Truyện",
    bgImage: "/images/home/bg-slide3.png",
    leftImage: "/images/home/mb-31.png",
    centerImage: "/images/home/mb-32.png",
    rightImage: "/images/home/mb-33.png",
    className: "kor-comics",
  },
  {
    id: "4",
    category: "MARVEL COMICS",
    categorySlug: "marvel-comics",
    label: "Truyện",
    bgImage: "/images/home/bg-slide4.png",
    leftImage: "/images/home/mb-41.png",
    centerImage: "/images/home/mb-42.png",
    rightImage: "/images/home/mb-43.png",
    className: "marvel-comics",
  },
  {
    id: "5",
    category: "TRUNG QUỐC",
    categorySlug: "manhua",
    label: "Truyện",
    bgImage: "/images/home/bg-slide5.png",
    leftImage: "/images/home/mb-51.png",
    centerImage: "/images/home/mb-52.png",
    rightImage: "/images/home/mb-53.png",
    className: "chi-comics",
  },
];

const HeroSlider = () => {
  return (
    <section className="hero-slider relative w-full overflow-hidden gpu-accelerate">
      <Splide
        options={{
          type: "fade",
          rewind: true,
          autoplay: true,
          interval: 5000,
          speed: 1500,
          pauseOnHover: true,
          pauseOnFocus: true,
          arrows: true,
          pagination: false,
          drag: true,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          lazyLoad: "nearby",
        }}
        aria-label="Banner"
      >
        {slides.map((slide) => (
          <SplideSlide key={slide.id} className={slide.className}>
            <div className="sl-wrapper relative w-full h-[280px] sm:h-[320px] md:h-[380px] lg:h-[420px] xl:h-[460px]">
              {/* Background */}
              <Image
                src={slide.bgImage}
                alt="banner"
                fill
                className="object-cover"
                priority={slide.id === "1"}
              />

              {/* Content Wrapper */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                {/* Tag - Above images */}
                <div className="sm-tag text-center mb-2">
                  <span className="text-foreground text-sm font-bold uppercase">
                    {slide.label}
                  </span>
                  <span className="text-main block text-base font-black uppercase">
                    {slide.category}
                  </span>
                </div>

                {/* Images Container */}
                <div className="w-full max-w-7xl mx-auto px-16 relative flex items-end justify-center gap-4 lg:gap-8">
                  {/* Left Image */}
                  <div className="mb-banner mb-left hidden md:flex items-end flex-shrink-0">
                    <Link
                      href={`/the-loai/${slide.categorySlug}`}
                      aria-label={slide.category}
                      className="slide-img-wrapper block"
                    >
                      <Image
                        src={slide.leftImage}
                        alt=""
                        width={360}
                        height={200}
                        className="slide-img slide-img-left w-[240px] lg:w-[300px] xl:w-[360px] h-auto"
                      />
                    </Link>
                  </div>

                  {/* Center Image */}
                  <div className="mb-banner mb-mid flex-shrink-0">
                    <Link
                      href={`/the-loai/${slide.categorySlug}`}
                      aria-label={slide.category}
                      className="slide-img-wrapper block"
                    >
                      <Image
                        src={slide.centerImage}
                        alt=""
                        width={560}
                        height={280}
                        className="slide-img slide-img-center w-[300px] md:w-[380px] lg:w-[480px] xl:w-[560px] h-auto"
                      />
                    </Link>
                  </div>

                  {/* Right Image */}
                  <div className="mb-banner mb-right hidden md:flex items-end flex-shrink-0">
                    <Link
                      href={`/the-loai/${slide.categorySlug}`}
                      aria-label={slide.category}
                      className="slide-img-wrapper block"
                    >
                      <Image
                        src={slide.rightImage}
                        alt=""
                        width={360}
                        height={200}
                        className="slide-img slide-img-right w-[240px] lg:w-[300px] xl:w-[360px] h-auto"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SplideSlide>
        ))}
      </Splide>

      {/* Title */}
      <h1 className="main-title text-center py-3 text-main font-bold text-sm md:text-base">
        Extraverse - Đọc truyện tranh online mới nhất
      </h1>
    </section>
  );
};

export default HeroSlider;

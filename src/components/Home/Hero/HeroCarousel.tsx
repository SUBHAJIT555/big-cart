"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { CandyButtonLink } from "@/components/ui/candy-button";

import "swiper/css/pagination";
import "swiper/css";

const brandName = siteConfig.brand.name;

const slides = [
  {
    eyebrow: brandName,
    stat: null,
    statLabel: null,
    title: "Electronics, stationery, books & fashion",
    description:
      "Everything you need—gadgets, study supplies, books and fashion. Quality products at honest prices, delivered across India.",
    image: "/images/HomePageImages/1.webp",
    imageAlt: "Shopping collection",
    cta: "Shop Now",
  },
  {
    eyebrow: "Limited offer",
    stat: "30%",
    statLabel: "off",
    title: "Best deals on electronics & more",
    description:
      "Shop electronics, stationery, books, garments and more. Curated picks built for the Indian market.",
    image: "/images/HomePageImages/2.webp",
    imageAlt: "Sale products",
    cta: "Grab Deals",
  },
];

const HeroCarousel = () => {
  return (
    <Swiper
      spaceBetween={0}
      slidesPerView={1}
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      modules={[Autoplay, Pagination]}
      className="minimal-hero-carousel hero-carousel"
      observer
      observeParents
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-8 sm:gap-12 px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <div className="flex-1 min-w-0 max-w-lg">
              <div className="flex items-baseline gap-3 mb-5">
                <span className="minimal-hero__eyebrow">
                  {slide.eyebrow}
                </span>
                {slide.stat && (
                  <span className="minimal-hero__stat">
                    <span className="minimal-hero__stat-value">
                      {slide.stat}
                    </span>{" "}
                    {slide.statLabel}
                  </span>
                )}
              </div>

              <h1 className="minimal-hero__title">
                {slide.title}
              </h1>

              <p className="minimal-hero__description">
                {slide.description}
              </p>

              <CandyButtonLink href="/shop" className="text-base px-10 py-3">
                {slide.cta}
              </CandyButtonLink>
            </div>

            <div className="flex-shrink-0 mx-auto sm:mx-0">
              <div className="minimal-hero__image-wrap">
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  width={320}
                  height={320}
                  className="minimal-hero__image"
                  priority={index === 0}
                />
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeroCarousel;

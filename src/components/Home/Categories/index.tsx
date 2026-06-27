"use client";

import { useEffect, useMemo, useState } from "react";
import categoriesData from "@/constants/categoryData";
import {
  DiagonalCarousel,
  type DiagonalCarouselItem,
} from "@/components/ui/diagonal-carousel";
import { CandyButtonLink } from "@/components/ui/candy-button";

const Categories = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const items = useMemo<DiagonalCarouselItem[]>(
    () =>
      categoriesData.map((category) => ({
        src: category.img,
        title: category.title,
        alt: category.title,
        href: `/shop?category=${category.slug}`,
      })),
    []
  );

  const defaultActiveIndex = Math.min(2, Math.max(0, items.length - 1));

  return (
    <section className="minimal-categories overflow-hidden pt-14 lg:pt-16">
      <div className="minimal-categories__inner max-w-[1170px] w-full mx-auto px-4 sm:px-6 xl:px-0 pb-16">
        <div className="minimal-categories__header">
          <div>
            <p className="minimal-categories__eyebrow">Categories</p>
            <h2 className="minimal-categories__title">Browse by Category</h2>
            <p className="minimal-categories__desc">
              Swipe through our collections — tap the active card to shop that
              category.
            </p>
          </div>

          <CandyButtonLink
            href="/shop"
            className="text-base px-8 py-3 shrink-0"
          >
            View All
          </CandyButtonLink>
        </div>

        <DiagonalCarousel
          items={items}
          defaultActiveIndex={defaultActiveIndex}
          loop
          slideSize={isMobile ? 180 : 240}
          rotationStep={isMobile ? 22 : 28}
          verticalStep={isMobile ? 48 : 108}
          inactiveScale={isMobile ? 0.52 : 0.58}
          className="minimal-categories-carousel h-[420px] sm:h-[500px] lg:h-[540px]"
          viewportClassName="minimal-categories-carousel__viewport"
          controlsWrapperClassName="minimal-categories-carousel__controls"
          labelClassName="minimal-categories-carousel__label"
          imageClassName="minimal-categories-carousel__image ring-0"
        />
      </div>
    </section>
  );
};

export default Categories;

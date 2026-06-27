import React from "react";
import HeroCarousel from "./HeroCarousel";
import HeroFeature from "./HeroFeature";
import Image from "next/image";
import Link from "next/link";
import { CandyButtonLink } from "@/components/ui/candy-button";

const promos = [
  {
    title: "Electronics & Gadgets",
    label: "Starting at",
    price: "₹499",
    image: "/images/HomePageImages/3.webp",
    imageAlt: "Electronics",
    href: "/shop",
    cta: "Explore",
  },
  {
    title: "More Offers",
    label: "From just",
    price: "₹99",
    image: "/images/HomePageImages/4.webp",
    imageAlt: "Books and fashion",
    href: "/shop",
    cta: "View All",
  },
];

const Hero = () => {
  return (
    <section className="minimal-hero pb-10 lg:pb-14 pt-28 sm:pt-32 xl:pt-36">
      <div className="minimal-hero__bg" aria-hidden>
        <div className="minimal-hero__bg-gradient" />
        <div className="minimal-hero__bg-rays minimal-hero__bg-rays--light" />
        <div className="minimal-hero__bg-rays minimal-hero__bg-rays--dark" />
      </div>
      <div className="minimal-hero__inner max-w-[1170px] w-full mx-auto px-4 sm:px-6 xl:px-0">
        <div className="minimal-hero__grid">
          <div className="minimal-hero__main-col">
            <div className="minimal-hero__carousel-card">
              <HeroCarousel />
            </div>
          </div>

          <div className="minimal-hero__side-col">
            {promos.map((promo) => (
              <div
                key={promo.title}
                className="minimal-hero__promo-card p-6 sm:p-7 flex items-center justify-between gap-5"
              >
                <div className="min-w-0">
                  <Link
                    href={promo.href}
                    className="minimal-hero__promo-title"
                  >
                    {promo.title}
                  </Link>
                  <p className="minimal-hero__promo-label">
                    {promo.label}
                  </p>
                  <p className="minimal-hero__promo-price">
                    {promo.price}
                  </p>
                  <CandyButtonLink
                    href={promo.href}
                    className="text-base px-7 py-2.5"
                  >
                    {promo.cta}
                  </CandyButtonLink>
                </div>
                <div className="minimal-hero__promo-image-wrap flex-shrink-0">
                  <Image
                    src={promo.image}
                    alt={promo.imageAlt}
                    width={120}
                    height={140}
                    className="minimal-hero__promo-image"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <HeroFeature />
      </div>
    </section>
  );
};

export default Hero;

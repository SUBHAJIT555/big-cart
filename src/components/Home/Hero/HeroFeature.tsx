import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { candyIconClassName } from "@/components/ui/candy-button";

const featureData = [
  {
    img: "/images/icons/icon-01.svg",
    title: "Free Shipping",
    description: "On orders above ₹499",
  },
  {
    img: "/images/icons/icon-02.svg",
    title: "Easy Returns",
    description: "7-day return policy",
  },
  {
    img: "/images/icons/icon-03.svg",
    title: "Secure Payments",
    description: "UPI, cards & more",
  },
  {
    img: "/images/icons/icon-04.svg",
    title: "All-India Support",
    description: "We're here to help",
  },
];

interface CandyFeatureIconProps {
  src: string;
  alt: string;
}

const CandyFeatureIcon = ({ src, alt }: CandyFeatureIconProps) => (
  <span className={cn(candyIconClassName, "w-14 h-14")}>
    <Image
      src={src}
      alt={alt}
      width={24}
      height={24}
      className="relative z-[1] w-6 h-6 brightness-0 invert"
    />
  </span>
);

const HeroFeature = () => {
  return (
    <div className="minimal-hero__features">
      <div className="minimal-hero__features-grid">
        {featureData.map((item) => (
          <div key={item.title} className="minimal-hero__feature">
            <CandyFeatureIcon src={item.img} alt={item.title} />
            <div className="min-w-0">
              <h3 className="minimal-hero__feature-title">
                {item.title}
              </h3>
              <p className="minimal-hero__feature-desc">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroFeature;

import React from "react";
import { Product } from "@/types/product";
import { CandyButtonLink } from "@/components/ui/candy-button";
import NewArrivalCard from "./NewArrivalCard";

interface NewArrivalProps {
  products: Product[];
}

const NewArrival = ({ products }: NewArrivalProps) => {
  return (
    <section className="minimal-new-arrivals overflow-hidden pt-14 lg:pt-16">
      <div className="minimal-new-arrivals__inner max-w-[1170px] w-full mx-auto px-4 sm:px-6 xl:px-0 pb-16">
        <div className="minimal-new-arrivals__header">
          <div>
            <p className="minimal-new-arrivals__eyebrow">This Week&apos;s</p>
            <h2 className="minimal-new-arrivals__title">New Arrivals</h2>
            <p className="minimal-new-arrivals__desc">
              Fresh picks just landed — add to cart, save to wishlist, or
              preview without leaving the grid.
            </p>
          </div>

          <CandyButtonLink
            href="/shop"
            className="text-base px-8 py-3 shrink-0"
          >
            View All
          </CandyButtonLink>
        </div>

        <div className="minimal-new-arrivals__grid">
          {products.map((item) => (
            <NewArrivalCard item={item} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrival;

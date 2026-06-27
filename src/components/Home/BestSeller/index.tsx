import React from "react";
import { Product } from "@/types/product";
import { CandyButtonLink } from "@/components/ui/candy-button";
import BestSellerCard from "./BestSellerCard";

interface BestSellerProps {
  products: Product[];
}

const BestSeller = ({ products }: BestSellerProps) => {
  return (
    <section className="minimal-best-seller minimal-new-arrivals overflow-hidden pt-14 lg:pt-16">
      <div className="minimal-best-seller__inner max-w-[1170px] w-full mx-auto px-4 sm:px-6 xl:px-0 pb-16">
        <div className="minimal-best-seller__header">
          <div>
            <p className="minimal-best-seller__eyebrow">This Month</p>
            <h2 className="minimal-best-seller__title">Best Sellers</h2>
            <p className="minimal-best-seller__desc">
              Customer favorites across electronics, books, stationery, and
              fashion — tried, trusted, and top-rated.
            </p>
          </div>

          <CandyButtonLink
            href="/shop"
            className="text-base px-8 py-3 shrink-0"
          >
            View All
          </CandyButtonLink>
        </div>

        <div className="minimal-best-seller__grid">
          {products.map((item) => (
            <BestSellerCard item={item} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;

import React from "react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

const CART_ICON_PATH =
  "M6 2a1 1 0 0 1 .993 .883l.007 .117v1.068l13.071 .935a1 1 0 0 1 .929 1.024l-.01 .114l-1 7a1 1 0 0 1 -.877 .853l-.113 .006h-12v2h10a3 3 0 1 1 -2.995 3.176l-.005 -.176l.005 -.176c.017 -.288 .074 -.564 .166 -.824h-5.342a3 3 0 1 1 -5.824 1.176l-.005 -.176l.005 -.176a3.002 3.002 0 0 1 1.995 -2.654v-12.17h-1a1 1 0 0 1 -.993 -.883l-.007 -.117a1 1 0 0 1 .883 -.993l.117 -.007h2zm0 16a1 1 0 1 0 0 2a1 1 0 0 0 0 -2m11 0a1 1 0 1 0 0 2a1 1 0 0 0 0 -2";

interface LogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

const Logo = ({ className, iconClassName, textClassName }: LogoProps) => {
  return (
    <span
      className={cn("brand-logo inline-flex items-center gap-2", className)}
      aria-label={siteConfig.brand.name}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={cn("brand-logo__icon shrink-0 text-[#FF6B35]", iconClassName)}
        aria-hidden
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d={CART_ICON_PATH} />
      </svg>
      <span
        className={cn(
          "brand-logo__text whitespace-nowrap text-[#FF6B35] font-semibold tracking-[-0.01em]",
          textClassName
        )}
      >
        {siteConfig.brand.name}
      </span>
    </span>
  );
};

export default Logo;

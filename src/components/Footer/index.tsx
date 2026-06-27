import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Globe, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import Logo from "../Common/Logo";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Cart", href: "/cart" },
  { label: "FAQ", href: "/faqs" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Terms & Conditions", href: "/terms-of-use" },
  { label: "Refund Policy", href: "/refund-policy" },
];

const paymentMethods = [
  { src: "/images/payment/payment-01.svg", alt: "Visa", width: 66, height: 22 },
  { src: "/images/payment/payment-02.svg", alt: "PayPal", width: 18, height: 21 },
  { src: "/images/payment/payment-03.svg", alt: "Mastercard", width: 33, height: 24 },
  { src: "/images/payment/payment-04.svg", alt: "Apple Pay", width: 53, height: 22 },
  { src: "/images/payment/payment-05.svg", alt: "Google Pay", width: 56, height: 22 },
];

const Footer = () => {
  const year = new Date().getFullYear();
  const { brand } = siteConfig;

  return (
    <footer className="minimal-footer">
      <div className="minimal-footer__glow" aria-hidden />
      <div className="minimal-footer__pattern" aria-hidden />

      <div className="minimal-footer__inner max-w-[1170px] w-full mx-auto px-4 sm:px-6 xl:px-0">
        <div className="minimal-footer__top-bar" aria-hidden />

        <div className="minimal-footer__main">
          <div className="minimal-footer__brand">
            <Link href="/" className="minimal-footer__logo">
              <Logo iconClassName="size-6" textClassName="text-[1.0625rem]" />
            </Link>

            <p className="minimal-footer__brand-desc">{brand.description}</p>

            <a
              href={brand.url}
              className="minimal-footer__domain"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe className="size-3.5" strokeWidth={2} />
              {brand.domain}
            </a>
          </div>

          <div className="minimal-footer__col">
            <h2 className="minimal-footer__heading">Quick Links</h2>
            <ul className="minimal-footer__links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="minimal-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="minimal-footer__col">
            <h2 className="minimal-footer__heading">Legal</h2>
            <ul className="minimal-footer__links">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="minimal-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="minimal-footer__col minimal-footer__contact-col">
            <h2 className="minimal-footer__heading">Contact</h2>

            <div className="minimal-footer__contact-list">
              <div className="minimal-footer__contact-item">
                <span className="minimal-footer__icon-wrap" aria-hidden>
                  <MapPin className="size-4" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="minimal-footer__contact-label">Location</p>
                  <p className="minimal-footer__contact-value">
                    {brand.address.street}
                    <br />
                    {brand.address.city}, {brand.address.state} {brand.address.zip}
                  </p>
                </div>
              </div>

              <div className="minimal-footer__contact-item">
                <span className="minimal-footer__icon-wrap" aria-hidden>
                  <Mail className="size-4" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="minimal-footer__contact-label">Email</p>
                  <a
                    href={`mailto:${brand.email.general}`}
                    className="minimal-footer__contact-value minimal-footer__contact-link"
                  >
                    {brand.email.general}
                  </a>
                </div>
              </div>

              <div className="minimal-footer__contact-item">
                <span className="minimal-footer__icon-wrap" aria-hidden>
                  <Clock className="size-4" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="minimal-footer__contact-label">Support hours</p>
                  <p className="minimal-footer__contact-value">
                    {brand.businessHours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="minimal-footer__bottom">
          <p className="minimal-footer__copyright">
            &copy; {year} {brand.name}. All rights reserved.
          </p>

          <div className="minimal-footer__payments">
            <span className="minimal-footer__payments-label">We accept</span>
            <div className="minimal-footer__payment-icons">
              {paymentMethods.map((method) => (
                <Image
                  key={method.alt}
                  src={method.src}
                  alt={method.alt}
                  width={method.width}
                  height={method.height}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Mail, Sparkles, Tag, Zap } from "lucide-react";
import { newsletterSchema, type NewsletterFormData } from "@/lib/schemas";
import { siteConfig } from "@/config/site";
import { CandyButton } from "@/components/ui/candy-button";
import { cn } from "@/lib/utils";

const perks = [
  { icon: Tag, label: "Exclusive deals & offers" },
  { icon: Sparkles, label: "New arrivals before anyone else" },
  { icon: Zap, label: "No spam — unsubscribe anytime" },
];

const Newsletter = () => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterFormData) => {
    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append("formType", "newsletter");
      formData.append("email", data.email);

      const res = await fetch("/api/submit.php", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to subscribe");
      }

      setSuccess(true);
      reset();
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="minimal-newsletter overflow-hidden pt-14 lg:pt-16 pb-16 lg:pb-20">
      <div className="minimal-newsletter__wrap max-w-[1170px] w-full mx-auto px-4 sm:px-6 xl:px-0">
        <div className="minimal-newsletter__card">
          <div className="minimal-newsletter__glow" aria-hidden />
          <div className="minimal-newsletter__pattern" aria-hidden />

          <div className="minimal-newsletter__grid">
            <div className="minimal-newsletter__content">
              <div className="minimal-newsletter__icon-wrap">
                <Mail className="minimal-newsletter__icon" strokeWidth={1.75} />
              </div>

              <p className="minimal-newsletter__eyebrow">Newsletter</p>
              <h2 className="minimal-newsletter__title">
                Get the best of {siteConfig.brand.name} in your inbox
              </h2>
              <p className="minimal-newsletter__text">
                Join thousands of shoppers across India. One email, the good
                stuff — deals, drops, and updates worth opening.
              </p>

              <ul className="minimal-newsletter__perks">
                {perks.map(({ icon: Icon, label }) => (
                  <li key={label} className="minimal-newsletter__perk">
                    <span className="minimal-newsletter__perk-icon">
                      <Icon className="size-3.5" strokeWidth={2} />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="minimal-newsletter__form-col">
              <div className="minimal-newsletter__form-card">
                <p className="minimal-newsletter__form-label">
                  Subscribe for free
                </p>

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <div
                    className={cn(
                      "minimal-newsletter__combo",
                      errors.email && "minimal-newsletter__combo--error"
                    )}
                  >
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-label="Email address"
                      aria-invalid={Boolean(errors.email)}
                      className="minimal-newsletter__input"
                      {...register("email")}
                    />
                    <CandyButton
                      type="submit"
                      variant={success ? "success" : "default"}
                      disabled={submitting}
                      className="minimal-newsletter__submit"
                    >
                      {submitting
                        ? "Subscribing..."
                        : success
                          ? "Subscribed!"
                          : "Subscribe"}
                    </CandyButton>
                  </div>

                  {errors.email && (
                    <p className="minimal-newsletter__field-error">
                      {errors.email.message}
                    </p>
                  )}

                  {error && (
                    <p className="minimal-newsletter__message minimal-newsletter__message--error">
                      {error}
                    </p>
                  )}

                  {success && (
                    <p className="minimal-newsletter__message minimal-newsletter__message--success">
                      <Check className="size-4 shrink-0" strokeWidth={2.5} />
                      You&apos;re in — thank you for subscribing!
                    </p>
                  )}
                </form>

                <p className="minimal-newsletter__fine-print">
                  By subscribing you agree to hear from {siteConfig.brand.name}.
                  We never share your email.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

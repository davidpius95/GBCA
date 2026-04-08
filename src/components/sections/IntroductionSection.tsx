"use client";

import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/animations/FadeIn";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";

export function IntroductionSection() {
  const t = useTranslations("Introduction");

  const counters = [
    { target: 7, suffix: "+", label: t("counters.sectors") },
    { target: 6, suffix: "", label: t("counters.countries") },
    { target: 100, suffix: "+", label: t("counters.projects") },
    { target: 10, suffix: "+", label: t("counters.experience") },
  ];

  return (
    <section className="relative py-24 lg:py-32 bg-light overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#1B3A5C" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-500 text-sm font-medium tracking-widest uppercase mb-6">
              {t("title")}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-heading)] font-bold text-primary-900 leading-tight">
              {t("subtitle")}
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mt-8 text-lg md:text-xl text-gray-medium leading-relaxed text-center max-w-4xl mx-auto">
            {t("description")}
          </p>
        </FadeIn>

        {/* Counters */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {counters.map((counter, index) => (
            <div key={index} className="relative">
              <AnimatedCounter
                target={counter.target}
                suffix={counter.suffix}
                label={counter.label}
                duration={2 + index * 0.3}
              />
            </div>
          ))}
        </div>

        {/* Decorative line */}
        <FadeIn delay={0.4}>
          <div className="mt-16 flex items-center justify-center">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

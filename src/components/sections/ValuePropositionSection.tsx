"use client";

import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";

const pillarIcons = [
  // Expertise - map/compass
  <svg key="expertise" className="w-full h-full" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
    <circle cx="24" cy="24" r="12" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    <path d="M24 6V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M24 30V42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M6 24H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M30 24H42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="24" cy="24" r="4" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
  </svg>,
  // Versatility - grid/modules
  <svg key="versatility" className="w-full h-full" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
    <rect x="28" y="6" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
    <rect x="6" y="28" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
    <rect x="28" y="28" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.2" />
    <path d="M20 13H28" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
    <path d="M13 20V28" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
    <path d="M35 20V28" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
    <path d="M20 35H28" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
  </svg>,
  // Partnership - handshake/connect
  <svg key="partnership" className="w-full h-full" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="18" r="6" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
    <circle cx="36" cy="18" r="6" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
    <circle cx="24" cy="36" r="6" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15" />
    <path d="M17 21L21 33" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    <path d="M31 21L27 33" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    <path d="M18 18H30" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
  </svg>,
  // Ethics - shield/check
  <svg key="ethics" className="w-full h-full" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4L40 12V24C40 34 32 42 24 44C16 42 8 34 8 24V12L24 4Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.05" />
    <path d="M24 8L36 14V24C36 32 30 38 24 40C18 38 12 32 12 24V14L24 8Z" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    <path d="M18 24L22 28L30 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
];

const pillarKeys = ["expertise", "versatility", "partnership", "ethics"] as const;

export function ValuePropositionSection() {
  const t = useTranslations("Values");

  return (
    <section id="values" className="relative py-24 lg:py-32 bg-light overflow-hidden">
      {/* Background gradient accent */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-gold-400/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-primary-500/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-600 text-sm font-medium tracking-widest uppercase mb-6">
              {t("subtitle")}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-heading)] font-bold text-primary-900">
              {t("title")}
            </h2>
          </div>
        </FadeIn>

        <StaggerChildren staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillarKeys.map((key, index) => (
            <StaggerItem key={key}>
              <div className="group p-8 rounded-2xl bg-white border border-primary-100 hover:border-gold-400/30 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-500">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-14 h-14 text-gold-500 group-hover:text-gold-400 transition-colors duration-500">
                    {pillarIcons[index]}
                  </div>
                  <div>
                    <h3 className="text-lg font-[family-name:var(--font-heading)] font-bold text-primary-900 mb-2">
                      {t(`pillars.${key}.title`)}
                    </h3>
                    <p className="text-gray-medium leading-relaxed">
                      {t(`pillars.${key}.description`)}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

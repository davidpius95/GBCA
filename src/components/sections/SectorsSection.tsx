"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { sectorIcons, type SectorKey } from "@/components/icons/SectorIcons";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";

const sectorKeys: SectorKey[] = ["mines", "agriculture", "telecom", "btp", "logistics", "commerce", "energy"];

const sectorGradients: Record<SectorKey, string> = {
  mines: "from-amber-500/20 to-orange-600/20",
  agriculture: "from-emerald-500/20 to-green-600/20",
  telecom: "from-blue-500/20 to-cyan-600/20",
  btp: "from-slate-500/20 to-gray-600/20",
  logistics: "from-indigo-500/20 to-violet-600/20",
  commerce: "from-teal-500/20 to-emerald-600/20",
  energy: "from-yellow-500/20 to-amber-600/20",
};

const sectorAccentColors: Record<SectorKey, string> = {
  mines: "text-amber-500",
  agriculture: "text-emerald-500",
  telecom: "text-blue-500",
  btp: "text-slate-500",
  logistics: "text-indigo-500",
  commerce: "text-teal-500",
  energy: "text-yellow-500",
};

function SectorModal({
  sectorKey,
  onClose,
}: {
  sectorKey: SectorKey;
  onClose: () => void;
}) {
  const t = useTranslations("Sectors");
  const Icon = sectorIcons[sectorKey];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-primary-950/90 backdrop-blur-sm" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
      >
        {/* Header */}
        <div className={`relative px-8 pt-10 pb-8 bg-gradient-to-br ${sectorGradients[sectorKey]}`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-primary-900 transition-colors duration-300"
            aria-label={t("close")}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className={`w-16 h-16 mb-4 ${sectorAccentColors[sectorKey]}`}>
            <Icon className="w-full h-full" />
          </div>
          <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] font-bold text-primary-900">
            {t(`items.${sectorKey}.name`)}
          </h3>
          <p className="mt-2 text-lg text-primary-700 italic">
            {t(`items.${sectorKey}.title`)}
          </p>
        </div>

        {/* Content */}
        <div className="px-8 py-8 space-y-8">
          {/* Approach */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gold-600 mb-3">
              {t("approach")}
            </h4>
            <p className="text-primary-800 leading-relaxed">
              {t(`items.${sectorKey}.approach`)}
            </p>
          </div>

          {/* Expertise */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gold-600 mb-3">
              {t("expertise")}
            </h4>
            <div className="flex flex-wrap gap-2">
              {t(`items.${sectorKey}.expertiseList`)
                .split(",")
                .map((item: string, i: number) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-primary-50 text-primary-700 text-sm rounded-full"
                  >
                    {item.trim()}
                  </span>
                ))}
            </div>
          </div>

          {/* Vision */}
          <div className="border-t border-primary-100 pt-6">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gold-600 mb-3">
              {t("vision")}
            </h4>
            <p className="text-primary-800 leading-relaxed font-medium italic">
              &ldquo;{t(`items.${sectorKey}.visionText`)}&rdquo;
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function SectorsSection() {
  const t = useTranslations("Sectors");
  const [activeModal, setActiveModal] = useState<SectorKey | null>(null);

  return (
    <section id="sectors" className="relative py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-400/10 text-gold-600 text-sm font-medium tracking-widest uppercase mb-6">
              {t("title")}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-heading)] font-bold text-primary-900">
              {t("subtitle")}
            </h2>
          </div>
        </FadeIn>

        <StaggerChildren
          staggerDelay={0.08}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {sectorKeys.map((key) => {
            const Icon = sectorIcons[key];
            return (
              <StaggerItem key={key}>
                <button
                  onClick={() => setActiveModal(key)}
                  className={`group w-full text-left p-6 rounded-2xl border border-primary-100 hover:border-gold-400/40 bg-white hover:bg-gradient-to-br ${sectorGradients[key]} transition-all duration-500 hover:shadow-xl hover:shadow-primary-500/5 hover:-translate-y-1`}
                >
                  <div className={`w-12 h-12 mb-4 ${sectorAccentColors[key]} transition-transform duration-500 group-hover:scale-110`}>
                    <Icon className="w-full h-full" />
                  </div>
                  <h3 className="font-[family-name:var(--font-heading)] font-semibold text-primary-900 mb-2 text-sm leading-tight">
                    {t(`items.${key}.name`)}
                  </h3>
                  <p className="text-sm text-gray-medium leading-relaxed mb-4">
                    {t(`items.${key}.brief`)}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 uppercase tracking-wider group-hover:gap-2 transition-all duration-300">
                    {t("learnMore")}
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeModal && (
          <SectorModal sectorKey={activeModal} onClose={() => setActiveModal(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

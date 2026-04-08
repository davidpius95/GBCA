"use client";

import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";

const teamMembers = ["member1", "member2", "member3"] as const;

const memberGradients = [
  "from-gold-400 to-gold-600",
  "from-primary-400 to-primary-600",
  "from-forest-400 to-forest-600",
];

export function GovernanceSection() {
  const t = useTranslations("Governance");

  return (
    <section id="governance" className="relative py-24 lg:py-32 bg-primary-950 text-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="diamonds" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="1" height="40" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diamonds)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full border border-gold-400/30 text-gold-400 text-sm font-medium tracking-widest uppercase mb-6">
              {t("title")}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-heading)] font-bold leading-tight">
              {t("subtitle")}
            </h2>
          </div>
        </FadeIn>

        {/* Team cards */}
        <StaggerChildren staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <StaggerItem key={member}>
              <div className="group relative p-8 rounded-2xl glass hover:bg-white/10 transition-all duration-500 text-center">
                {/* Avatar placeholder */}
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${memberGradients[index]} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                  <div className="absolute inset-1 rounded-full bg-primary-900 flex items-center justify-center">
                    <span className="text-2xl font-[family-name:var(--font-heading)] font-bold text-gold-400">
                      {t(`team.${member}.name`).split(" ").map((n: string) => n[0]).join("")}
                    </span>
                  </div>
                  <div className={`absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-br ${memberGradients[index]} opacity-0 group-hover:opacity-60 transition-opacity duration-500`} style={{ WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', padding: '2px' }} />
                </div>

                <h3 className="text-xl font-[family-name:var(--font-heading)] font-bold text-white mb-1">
                  {t(`team.${member}.name`)}
                </h3>
                <p className="text-gold-400 text-sm font-medium uppercase tracking-wider mb-4">
                  {t(`team.${member}.role`)}
                </p>
                <p className="text-white/60 text-sm leading-relaxed">
                  {t(`team.${member}.description`)}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* Philosophy */}
        <FadeIn delay={0.3}>
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-lg font-[family-name:var(--font-heading)] font-semibold text-gold-400 uppercase tracking-wider mb-6">
              {t("philosophyTitle")}
            </h3>
            <blockquote className="text-lg md:text-xl text-white/70 leading-relaxed italic">
              &ldquo;{t("philosophy")}&rdquo;
            </blockquote>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

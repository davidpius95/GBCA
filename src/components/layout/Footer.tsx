"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";

export function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");
  const sectors = useTranslations("Sectors.items");

  const sectorKeys = ["mines", "agriculture", "telecom", "btp", "logistics", "commerce", "energy"] as const;

  return (
    <footer className="bg-primary-950 text-white/70 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Company info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-gold-400/40 shadow-[0_0_16px_rgba(200,165,78,0.3)]">
                <Image
                  src="/images/logo-gbca.png"
                  alt="GBCA GROUP"
                  width={72}
                  height={72}
                  className="w-full h-full object-cover scale-110"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-[family-name:var(--font-heading)] font-extrabold text-xl tracking-wider leading-none">
                  GBCA
                </span>
                <span className="text-gold-400 text-[11px] font-bold tracking-[0.3em] uppercase leading-none mt-1">
                  GROUP
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed">{t("description")}</p>
            <p className="text-xs mt-4 text-gold-400/80">{t("ohada")}</p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-[family-name:var(--font-heading)] font-semibold text-sm uppercase tracking-wider mb-4">
              {t("navigation")}
            </h4>
            <ul className="space-y-2">
              {["home", "sectors", "governance", "values", "contact"].map((key) => (
                <li key={key}>
                  <a
                    href={`#${key === "home" ? "hero" : key}`}
                    className="text-sm hover:text-gold-400 transition-colors duration-300"
                  >
                    {nav(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectors */}
          <div>
            <h4 className="text-white font-[family-name:var(--font-heading)] font-semibold text-sm uppercase tracking-wider mb-4">
              {t("sectors")}
            </h4>
            <ul className="space-y-2">
              {sectorKeys.map((key) => (
                <li key={key}>
                  <a
                    href="#sectors"
                    className="text-sm hover:text-gold-400 transition-colors duration-300"
                  >
                    {sectors(`${key}.name`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-[family-name:var(--font-heading)] font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-sm">
              <p>Bangui, République Centrafricaine</p>
              <p>Zone CEMAC</p>
              <p className="text-gold-400">contact@gbcagroup.com</p>
              <p>+236 XX XX XX XX</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-xs">{t("copyright")}</p>
          <div className="flex items-center gap-6 text-xs">
            <a href="#" className="hover:text-gold-400 transition-colors duration-300">
              {t("legal")}
            </a>
            <a href="#" className="hover:text-gold-400 transition-colors duration-300">
              {t("privacy")}
            </a>
            <a href="#" className="hover:text-gold-400 transition-colors duration-300">
              {t("sitemap")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const toggleLocale = () => {
    const newLocale = locale === "fr" ? "en" : "fr";
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <button
      onClick={toggleLocale}
      className="relative flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/20 hover:border-gold-400/50 transition-all duration-300 text-sm font-medium group"
      aria-label={locale === "fr" ? "Switch to English" : "Passer en Français"}
    >
      <span className={locale === "fr" ? "text-gold-400" : "text-white/60"}>FR</span>
      <span className="text-white/30">/</span>
      <span className={locale === "en" ? "text-gold-400" : "text-white/60"}>EN</span>
    </button>
  );
}

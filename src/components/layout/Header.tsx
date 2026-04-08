"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

const navItems = [
  { key: "home", href: "#hero" },
  { key: "sectors", href: "#sectors" },
  { key: "governance", href: "#governance" },
  { key: "values", href: "#values" },
  { key: "contact", href: "#contact" },
] as const;

export function Header() {
  const t = useTranslations("Nav");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-primary-950/95 backdrop-blur-md shadow-lg shadow-black/10 py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="flex items-center gap-3 group"
          >
            <div className={`relative transition-all duration-500 rounded-full overflow-hidden ring-2 ring-gold-400/40 group-hover:ring-gold-400/70 shadow-[0_0_16px_rgba(200,165,78,0.3)] group-hover:shadow-[0_0_24px_rgba(200,165,78,0.5)] ${scrolled ? "w-11 h-11" : "w-14 h-14"}`}>
              <Image
                src="/images/logo-gbca.png"
                alt="GBCA GROUP"
                width={80}
                height={80}
                className="w-full h-full object-cover scale-110"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-[family-name:var(--font-heading)] font-extrabold text-xl tracking-wider leading-none drop-shadow-[0_0_10px_rgba(255,255,255,0.15)]">
                GBCA
              </span>
              <span className="text-gold-400 text-[11px] font-bold tracking-[0.3em] uppercase leading-none mt-1">
                GROUP
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-white/80 hover:text-gold-400 transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="hidden lg:inline-flex px-5 py-2.5 bg-gold-400 hover:bg-gold-500 text-primary-950 font-semibold text-sm rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-gold-400/25"
            >
              {t("cta")}
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span
                  className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ${
                    mobileOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                    mobileOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ${
                    mobileOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={navItems.map((item) => ({
          label: t(item.key),
          href: item.href,
        }))}
        ctaLabel={t("cta")}
      />
    </>
  );
}

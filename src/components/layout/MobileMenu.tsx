"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: { label: string; href: string }[];
  ctaLabel: string;
}

export function MobileMenu({ isOpen, onClose, navItems, ctaLabel }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40 lg:hidden"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-primary-950/98 backdrop-blur-xl" onClick={onClose} />

          {/* Menu content */}
          <div className="relative flex flex-col items-center justify-center h-full px-8">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mb-10"
            >
              <div className="relative w-24 h-24 rounded-full overflow-hidden ring-2 ring-gold-400/50 shadow-[0_0_24px_rgba(200,165,78,0.4)]">
                <Image
                  src="/images/logo-gbca.png"
                  alt="GBCA GROUP"
                  width={100}
                  height={100}
                  className="w-full h-full object-cover scale-110"
                />
              </div>
            </motion.div>
            <nav className="flex flex-col items-center gap-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="text-2xl font-[family-name:var(--font-heading)] font-semibold text-white/80 hover:text-gold-400 transition-colors duration-300 uppercase tracking-wider"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 px-8 py-3 bg-gold-400 text-primary-950 font-semibold rounded-lg text-lg"
              >
                {ctaLabel}
              </motion.a>
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

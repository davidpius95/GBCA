"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";

const GlobeScene = dynamic(
  () => import("@/components/three/GlobeScene").then((mod) => mod.GlobeScene),
  { ssr: false }
);

// Pre-computed particle positions to avoid hydration mismatch
const particles = Array.from({ length: 30 }, (_, i) => ({
  left: ((i * 37 + 13) % 100),
  top: ((i * 53 + 7) % 100),
  duration: 4 + (i % 6),
  delay: (i * 0.17) % 5,
}));

function ParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-gold-400/30 rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            animation: `float ${p.duration}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function HeroSection() {
  const t = useTranslations("Hero");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary-950"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-dark" />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Large background logo — atmospheric, monochrome, professional */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Soft gold ambient glow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 2, ease: "easeOut" }}
          className="absolute w-[600px] h-[600px] md:w-[800px] md:h-[800px] lg:w-[1000px] lg:h-[1000px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(200,165,78,0.08) 0%, rgba(27,58,92,0.05) 50%, transparent 70%)",
          }}
        />

        {/* Logo — tinted to match palette, masked edges, subtle motion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[450px] h-[450px] sm:w-[550px] sm:h-[550px] md:w-[650px] md:h-[650px] lg:w-[800px] lg:h-[800px]"
          style={{
            maskImage: "radial-gradient(circle, rgba(0,0,0,0.9) 25%, rgba(0,0,0,0.4) 50%, transparent 72%)",
            WebkitMaskImage: "radial-gradient(circle, rgba(0,0,0,0.9) 25%, rgba(0,0,0,0.4) 50%, transparent 72%)",
          }}
        >
          {/* Slow breathing animation */}
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full h-full"
          >
            <Image
              src="/images/logo-gbca.png"
              alt=""
              width={800}
              height={800}
              className="w-full h-full object-contain"
              style={{
                mixBlendMode: "luminosity",
                filter: "brightness(0.6) contrast(1.3) sepia(1) hue-rotate(170deg) saturate(0.5)",
                opacity: 0.55,
              }}
              priority
            />
          </motion.div>
        </motion.div>

        {/* Decorative orbital rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px] lg:w-[850px] lg:h-[850px] rounded-full border border-gold-400/[0.06]"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute w-[550px] h-[550px] md:w-[760px] md:h-[760px] lg:w-[920px] lg:h-[920px] rounded-full border border-white/[0.03]"
        />
      </div>

      {/* 3D Globe — layered behind content but in front of logo */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: 0.4 }}>
        <div className="w-full h-full max-w-4xl">
          <GlobeScene />
        </div>
      </div>

      {/* Particles */}
      <ParticleField />

      {/* Floating stats */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="hidden lg:block absolute left-8 top-1/3 glass rounded-xl px-4 py-3 text-white/70"
      >
        <div className="text-2xl font-bold text-gold-400">7+</div>
        <div className="text-xs uppercase tracking-wider">{t("stat_sectors")}</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="hidden lg:block absolute right-8 top-2/5 glass rounded-xl px-4 py-3 text-white/70"
      >
        <div className="text-2xl font-bold text-forest-400">6</div>
        <div className="text-xs uppercase tracking-wider">{t("stat_cemac")}</div>
      </motion.div>

      {/* Content — on top of everything */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <span className="inline-block px-5 py-1.5 rounded-full border border-gold-400/30 bg-primary-950/50 backdrop-blur-sm text-gold-400 text-sm font-bold tracking-widest uppercase">
            {t("prefix")}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-heading)] font-bold text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
        >
          {t("headline")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mt-6 text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]"
        >
          {t("subheadline")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#sectors"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#sectors")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 bg-gold-400 hover:bg-gold-500 text-primary-950 font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-gold-400/25 text-sm tracking-wide"
          >
            {t("cta_primary")}
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 border border-white/20 hover:border-gold-400/50 text-white hover:text-gold-400 font-semibold rounded-lg transition-all duration-300 text-sm tracking-wide backdrop-blur-sm"
          >
            {t("cta_secondary")}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-2 bg-gold-400 rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

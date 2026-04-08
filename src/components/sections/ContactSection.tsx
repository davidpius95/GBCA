"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/animations/FadeIn";
import { contactSchema, type ContactFormData } from "@/lib/validators";

const subjectKeys = ["investment", "supplier", "recruitment", "other"] as const;

export function ContactSection() {
  const t = useTranslations("Contact");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        const field = err.path[0] as string;
        fieldErrors[field] = t(`form.validation.${err.message}`);
      });
      setErrors(fieldErrors);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", company: "", subject: "", message: "", honeypot: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-400/10 text-gold-600 text-sm font-medium tracking-widest uppercase mb-6">
              {t("title")}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-heading)] font-bold text-primary-900 mb-6">
              {t("subtitle")}
            </h2>
            <p className="text-lg text-gray-medium leading-relaxed">
              {t("cta")}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Contact info */}
          <FadeIn direction="right" className="lg:col-span-2">
            <div className="space-y-8">
              <div className="p-6 rounded-2xl bg-primary-950 text-white">
                <h3 className="font-[family-name:var(--font-heading)] font-semibold text-lg mb-6 text-gold-400">
                  {t("info.headquarters")}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-gold-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    <div>
                      <p className="text-white/90">{t("info.headquartersAddress")}</p>
                      <p className="text-white/50 text-sm mt-1">{t("info.regional")}: {t("info.regionalAddress")}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gold-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                    <p className="text-gold-400">{t("info.email")}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gold-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                    <p className="text-white/90">{t("info.phone")}</p>
                  </div>
                </div>
              </div>

              {/* OHADA badge */}
              <div className="p-4 rounded-xl border border-primary-100 bg-primary-50/50 text-center">
                <p className="text-xs uppercase tracking-widest text-primary-500 font-semibold">
                  Conforme aux standards OHADA
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Contact form */}
          <FadeIn direction="left" delay={0.2} className="lg:col-span-3">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-forest-500/10 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-forest-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-[family-name:var(--font-heading)] font-bold text-primary-900 mb-2">Merci !</h3>
                <p className="text-gray-medium">{t("form.success")}</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 px-6 py-2 text-sm text-gold-600 border border-gold-400/30 rounded-lg hover:bg-gold-400/5 transition-colors duration-300"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-primary-800 mb-1.5">
                      {t("form.name")} *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.name ? "border-red-400" : "border-primary-200"} bg-white focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-all duration-300 text-primary-900`}
                      placeholder={t("form.name")}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-primary-800 mb-1.5">
                      {t("form.email")} *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.email ? "border-red-400" : "border-primary-200"} bg-white focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-all duration-300 text-primary-900`}
                      placeholder={t("form.email")}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-primary-800 mb-1.5">
                      {t("form.phone")}
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-primary-200 bg-white focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-all duration-300 text-primary-900"
                      placeholder={t("form.phone")}
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-primary-800 mb-1.5">
                      {t("form.company")}
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-primary-200 bg-white focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-all duration-300 text-primary-900"
                      placeholder={t("form.company")}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-primary-800 mb-1.5">
                    {t("form.subject")} *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.subject ? "border-red-400" : "border-primary-200"} bg-white focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-all duration-300 text-primary-900`}
                  >
                    <option value="">{t("form.subject")}</option>
                    {subjectKeys.map((key) => (
                      <option key={key} value={key}>
                        {t(`form.subjects.${key}`)}
                      </option>
                    ))}
                  </select>
                  {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-primary-800 mb-1.5">
                    {t("form.message")} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.message ? "border-red-400" : "border-primary-200"} bg-white focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-all duration-300 resize-none text-primary-900`}
                    placeholder={t("form.message")}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
                </div>

                {/* Honeypot */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  className="absolute -left-[9999px] opacity-0"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gold-400 hover:bg-gold-500 disabled:bg-gold-300 text-primary-950 font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-gold-400/25 text-sm tracking-wide"
                >
                  {status === "sending" ? (
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeLinecap="round" />
                      </svg>
                      {t("form.sending")}
                    </span>
                  ) : (
                    t("form.submit")
                  )}
                </button>

                {status === "error" && (
                  <p className="text-sm text-red-500">{t("form.error")}</p>
                )}
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

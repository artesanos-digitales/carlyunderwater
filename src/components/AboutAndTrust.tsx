"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Instagram,
  MapPin,
  MessageCircle,
  Package,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { GALLERY_PHOTOS, POLICIES, SITE_CONFIG } from "@/data/catalog";

const GridMotion = dynamic(() => import("@/components/GridMotion"), {
  ssr: false,
});

const TRUST_ITEMS = [
  {
    icon: Package,
    title: "Envíos a todo México",
    desc: "Paquetería segura con número de guía hasta tu puerta.",
  },
  {
    icon: MapPin,
    title: "Entregas locales",
    desc: "Sin costo de paquetería en Boca del Río, Veracruz.",
  },
  {
    icon: ShieldCheck,
    title: "Certificación SNSI",
    desc: "Aval internacional WRSTC e ISO en todas tus inmersiones.",
  },
  {
    icon: MessageCircle,
    title: "Asesoría directa",
    desc: "Acompañamiento personalizado con Carly.",
  },
];

export default function AboutAndTrust() {
  const [openPolicy, setOpenPolicy] = useState<string>("envios");

  return (
    <div className="bg-white">
      {/* 1. 50/50 FULL-BLEED EDITORIAL SPLIT — Ocean Turquoise Left Panel with Light Text */}
      <section
        id="sobre-carly"
        className="border-t border-white/15 bg-[#0E7C8D] text-white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left: Editorial Bio & SNSI Credentials */}
          <div className="flex items-center justify-center px-6 sm:px-12 lg:px-16 py-16 sm:py-24">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="w-full max-w-[460px]"
            >
              <h2 className="editorial-h1 !text-white">
                Bióloga marina, buza y creadora
              </h2>

              <p className="font-body font-normal text-[16px] leading-[1.65] text-[#E6F6F8] mt-6">
                Soy <strong className="font-semibold text-white">Carly</strong>,
                bióloga y estudiante de doctorado en Ciencias Marinas. Buceo
                desde hace más de 10 años y amo compartir el océano con
                paciencia, cercanía y profundo respeto por cada especie del
                arrecife.
              </p>

              <p className="font-body font-normal text-[16px] leading-[1.65] text-[#E6F6F8] mt-4">
                Así nació este espacio donde uno mis dos pasiones: confeccionar
                trajes de baño cómodos a tu medida inspirados en el tiburón
                ballena y acompañarte a descubrir el mundo submarino en
                Veracruz.
              </p>

              {/* SNSI Minimalist Block */}
              <div className="mt-8 pt-6 border-t border-white/25">
                <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                  Certificación Internacional SNSI
                </p>
                <p className="mt-2 font-body font-normal text-[15px] leading-[1.62] text-[#E6F6F8]">
                  Scuba and Nitrox Safety International está avalada por WRSTC y
                  cumple estándares ISO. Tu certificación es válida para bucear
                  en cualquier océano del mundo.
                </p>
              </div>

              {/* Blue Adaptation Retracting-Underline Community Links with Official Icons */}
              <div className="mt-8 flex flex-wrap items-center gap-6 sm:gap-8">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-2 min-h-[44px] font-heading text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-white"
                >
                  <Instagram className="size-4 stroke-[1.75] shrink-0" />
                  <span>Instagram {SITE_CONFIG.instagramHandle}</span>
                </a>
                <a
                  href={SITE_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-2 min-h-[44px] font-heading text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                  <span>TikTok</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right: Full-Bleed Marine & Lifestyle Motion Mosaic */}
          <div className="relative min-h-[360px] sm:min-h-[540px] lg:min-h-[640px] w-full overflow-hidden bg-white">
            <GridMotion
              items={GALLERY_PHOTOS}
              rows={4}
              aspectRatio={1.22}
              gap={12}
              radius={0}
              angle={-8}
              tilt={2}
              speed={20}
              direction="alternate"
              parallax={0.45}
              spotlight={0.75}
              dim={0.18}
              fade={0.3}
              grayscale={false}
              theme="light"
              tileColor="#EEF7F9"
            />
          </div>
        </div>
      </section>

      {/* 2. BORDERED POLICIES ACCORDION (Envíos, Cambios y Cuidados) */}
      <section
        id="politicas"
        className="cv-auto scroll-mt-24 py-16 sm:py-24 bg-white border-t border-[#E7E7E7]"
      >
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="font-accent text-2xl text-[#0B7A8F] mb-1">
              Compra con tranquilidad
            </p>
            <h2 className="editorial-h2">Envíos, cambios y cuidados</h2>
          </div>

          <div className="border-t border-[#E7E7E7] divide-y divide-[#E7E7E7]">
            {POLICIES.map((pol) => {
              const isOpen = openPolicy === pol.id;
              return (
                <div key={pol.id}>
                  <button
                    type="button"
                    onClick={() => setOpenPolicy(isOpen ? "" : pol.id)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <div>
                      <h3 className="font-heading text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#0F354D] group-hover:text-[#0B7A8F] transition-colors">
                        {pol.title}
                      </h3>
                      <p className="editorial-desc mt-1">
                        {pol.summary}
                      </p>
                    </div>
                    <ChevronDown
                      className={`size-4 text-[#0F354D] stroke-[1.5] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <ul className="pb-6 space-y-2.5 pl-1">
                          {pol.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 editorial-desc"
                            >
                              <RefreshCw className="size-3.5 text-[#0B7A8F] shrink-0 mt-1.5 opacity-75" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BOTTOM TRUST ICONS STRIP (mirrors blueadaptation.com Footer Trust Icons) */}
      <section className="border-t border-[#E7E7E7] bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center text-center"
                >
                  <Icon className="size-6 text-[#0F354D] stroke-[1.25] mb-3.5" />
                  <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] leading-[1.7] text-[#0F354D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 editorial-desc max-w-[265px]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

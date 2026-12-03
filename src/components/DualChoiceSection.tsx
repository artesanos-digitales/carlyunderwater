"use client";

import { motion } from "framer-motion";
import { Compass, HeartHandshake, MapPin, Ruler } from "lucide-react";

const PILLARS = [
  {
    icon: Ruler,
    title: "A tu medida",
    desc: "Cada traje se confecciona con tus medidas exactas para que te muevas libre dentro y fuera del mar.",
  },
  {
    icon: Compass,
    title: "Estampado marino",
    desc: "Diseños originales inspirados en el tiburón ballena y los colores vivos del arrecife mexicano.",
  },
  {
    icon: HeartHandshake,
    title: "Buceo privado",
    desc: "Inmersiones y certificaciones internacionales SNSI con Carly, bióloga marina, a tu propio ritmo.",
  },
  {
    icon: MapPin,
    title: "Veracruz y México",
    desc: "Entregas locales en Veracruz y Boca del Río, y envíos seguros de trajes a toda la República.",
  },
];

export default function DualChoiceSection() {
  return (
    <section id="elegir" className="bg-white text-[#2C3A47]">
      {/* 1. Centered Editorial Statement (mirrors blueadaptation.com "NATURE BY DESIGN") */}
      <div className="max-w-[980px] mx-auto px-5 sm:px-8 pt-20 sm:pt-24 pb-12 sm:pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="editorial-h1">
            Naturaleza en cada diseño
          </h2>
          <p className="editorial-body mt-5 max-w-[600px] mx-auto">
            Descubre trajes de baño hechos a tu medida inspirados en la vida
            marina, o sumérgete conmigo a explorar los arrecifes de Veracruz en
            experiencias privadas de buceo.
          </p>
        </motion.div>
      </div>

      {/* 2. THE TWO PRIMARY ENTRY OPTIONS: Trajes de Baño vs Experiencias de Buceo */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Option 1: Trajes de Baño */}
          <motion.a
            href="#trajes"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="group relative block aspect-[4/4.8] sm:aspect-[4/4.5] overflow-hidden bg-[#0E7C8D] focus:outline-none"
          >
            <img
              src="/assets/products/galatea-4.webp"
              alt="Trajes de baño a la medida Carly Underwater"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-[50%_45%] zoom-image-slow"
            />
            {/* Secondary sunlit lifestyle crossfade on hover */}
            <img
              src="/assets/products/naia-3.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="hidden lg:block absolute inset-0 w-full h-full object-cover object-[50%_58%] opacity-0 group-hover:opacity-100 transition-opacity duration-700 zoom-image-slow"
            />

            {/* Blue Adaptation crisp gradient scrim */}
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15, 53, 77, 0.06) 0%, rgba(15, 53, 77, 0.14) 50%, rgba(7, 27, 41, 0.72) 100%)",
              }}
            />

            {/* Top + bottom editorial layout inside flex-between so labels never collide */}
            <div className="relative z-10 h-full min-h-[460px] sm:min-h-[520px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-white">
              <div>
                <span className="inline-block bg-[#071B29]/45 backdrop-blur-xs px-3 py-1 font-heading text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/95">
                  01 · Colección a medida
                </span>
              </div>

              <div className="pt-8">
                <p className="font-accent text-2xl sm:text-[26px] text-white/90 leading-none mb-1">
                  Hechos para tu silueta
                </p>
                <h3 className="font-script text-3xl sm:text-[38px] text-white leading-[1.32] mt-1">
                  Trajes de Baño
                </h3>
                <p className="mt-3 font-body font-light text-sm text-white/88 max-w-[380px] leading-[1.65]">
                  Estampados exclusivos de tiburón ballena confeccionados con tus
                  medidas exactas.
                </p>
                <div className="mt-6">
                  <span className="btn-editorial-white w-full sm:w-auto min-h-[46px]">
                    Explorar trajes de baño
                  </span>
                </div>
              </div>
            </div>
          </motion.a>

          {/* Option 2: Experiencias de Buceo */}
          <motion.a
            href="#buceo"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative block aspect-[4/4.8] sm:aspect-[4/4.5] overflow-hidden bg-[#0F354D] focus:outline-none"
          >
            <img
              src="/assets/gallery/IMG_1689.webp"
              alt="Experiencias de buceo en Veracruz con Carly Underwater"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center zoom-image-slow"
            />
            {/* Secondary underwater reef reveal on hover */}
            <img
              src="/assets/gallery/IMG_7294.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="hidden lg:block absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 zoom-image-slow"
            />

            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15, 53, 77, 0.18) 0%, rgba(15, 53, 77, 0.16) 48%, rgba(7, 27, 41, 0.78) 100%)",
              }}
            />

            <div className="relative z-10 h-full min-h-[460px] sm:min-h-[520px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-white">
              <div>
                <span className="inline-block bg-[#071B29]/45 backdrop-blur-xs px-3 py-1 font-heading text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/95">
                  02 · Sistema Arrecifal Veracruzano
                </span>
              </div>

              <div className="pt-8">
                <p className="font-accent text-2xl sm:text-[26px] text-white/90 leading-none mb-1">
                  Respira bajo el azul
                </p>
                <h3 className="font-script text-3xl sm:text-[38px] text-white leading-[1.32] mt-1">
                  Experiencias de Buceo
                </h3>
                <p className="mt-3 font-body font-light text-sm text-white/88 max-w-[380px] leading-[1.65]">
                  Iniciación, paquete cumpleañero y certificaciones internacionales
                  SNSI con acompañamiento privado.
                </p>
                <div className="mt-6">
                  <span className="btn-editorial-white w-full sm:w-auto min-h-[46px]">
                    Ver paquetes de buceo
                  </span>
                </div>
              </div>
            </div>
          </motion.a>
        </div>
      </div>

      {/* 3. Four Brand Pillars — Ocean Turquoise Band with Crisp Light Text */}
      <div className="border-t border-white/15 bg-[#0E7C8D] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="flex flex-col items-center text-center"
                >
                  <Icon className="size-6 text-white stroke-[1.35] mb-4" />
                  <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] leading-[1.7] text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 font-body font-normal text-[15px] leading-[1.62] text-[#E6F6F8] max-w-[275px]">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

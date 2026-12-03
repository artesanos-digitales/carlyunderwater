"use client";

import { Instagram } from "lucide-react";
import { SITE_CONFIG } from "@/data/catalog";
import { WhatsAppIcon } from "@/components/FloatingWhatsApp";

export default function SunsetFooter() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "¡Hola Carly! Tengo una duda sobre los trajes de baño a medida o los paquetes de buceo."
  )}`;

  return (
    <footer className="relative overflow-hidden bg-[#041E33] text-white border-t border-white/15">
      {/* Full-bleed Whale Shark Fabric Background (IMG_1434) */}
      <img
        src="/assets/gallery/IMG_1434.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />

      {/* Subtle oceanic tint so bright cyan dots glow cleanly without visual glare */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(4, 24, 42, 0.36) 0%, rgba(4, 28, 48, 0.44) 100%)",
        }}
      />

      {/* Outer spacing lets the whale-shark pattern shine prominently all around */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 pt-12 sm:pt-20 pb-28 sm:pb-16">
        {/* Frosted Deep-Ocean Architectural Card for WCAG AAA legibility over pattern */}
        <div className="bg-[#051F34]/82 backdrop-blur-md border border-white/20 p-6 sm:p-12 lg:p-14 shadow-[0_24px_60px_rgba(2,14,26,0.48)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/20">
            {/* Column 1: Brand */}
            <div className="md:col-span-5">
              <a href="#inicio" className="inline-flex items-center gap-3.5">
                <img
                  src="/images/brand/visor-white.png"
                  alt=""
                  aria-hidden="true"
                  className="h-11 w-auto object-contain drop-shadow"
                />
                <img
                  src="/images/brand/wordmark-white.png"
                  alt="Carly Underwater"
                  className="h-12 w-auto object-contain drop-shadow"
                />
              </a>

              <p className="mt-5 font-body font-normal text-[15px] leading-[1.65] text-[#EDF7FA] max-w-[360px]">
                Trajes de baño confeccionados a tu medida inspirados en el
                tiburón ballena y experiencias privadas de buceo en el Sistema
                Arrecifal Veracruzano.
              </p>
              <p className="mt-3 font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9BE6F0]">
                {SITE_CONFIG.location} · Envíos a todo México
              </p>
            </div>

            {/* Column 2: Navigation */}
            <div className="md:col-span-3">
              <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#9BE6F0] mb-5">
                Información
              </h4>
              <ul className="space-y-3 font-body font-normal text-[15px] leading-[1.62] text-white/95">
                <li>
                  <a href="#elegir" className="editorial-link hover:text-[#9BE6F0]">
                    Elige tu experiencia
                  </a>
                </li>
                <li>
                  <a href="#trajes" className="editorial-link hover:text-[#9BE6F0]">
                    Trajes de baño a medida
                  </a>
                </li>
                <li>
                  <a href="#coleccion" className="editorial-link hover:text-[#9BE6F0]">
                    Colección tiburón ballena
                  </a>
                </li>
                <li>
                  <a href="#buceo" className="editorial-link hover:text-[#9BE6F0]">
                    Paquetes de buceo SNSI
                  </a>
                </li>
                <li>
                  <a href="#sobre-carly" className="editorial-link hover:text-[#9BE6F0]">
                    Sobre Carly
                  </a>
                </li>
                <li>
                  <a href="#politicas" className="editorial-link hover:text-[#9BE6F0]">
                    Envíos, cambios y cuidados
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Direct Contact & Social */}
            <div className="md:col-span-4">
              <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#9BE6F0] mb-5">
                Contacto directo
              </h4>
              <p className="font-body font-normal text-[15px] leading-[1.65] text-[#EDF7FA] mb-5 max-w-[320px]">
                ¿Dudas con tus medidas o quieres agendar tu próxima inmersión en
                Veracruz? Escríbeme directo.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-white w-full sm:w-auto"
              >
                <WhatsAppIcon className="size-4" />
                <span>Escribir por WhatsApp</span>
              </a>

              <div className="mt-6 flex items-center gap-6">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-2 font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:text-[#9BE6F0]"
                >
                  <Instagram className="size-3.5 stroke-[1.5]" />
                  <span>Instagram</span>
                </a>
                <a
                  href={SITE_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-2 font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:text-[#9BE6F0]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-3.5 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                  <span>TikTok</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Row */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#CBE9F0]">
            <p className="font-heading text-[11px] uppercase tracking-[0.16em]">
              © {new Date().getFullYear()} · Boca del Río, Veracruz, México
            </p>
            <p className="font-accent text-xl text-white">
              Nos vemos bajo el azul
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

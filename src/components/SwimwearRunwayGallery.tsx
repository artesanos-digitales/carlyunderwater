"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface StudioPiece {
  id: string;
  productId: string;
  name: string;
  designLabel: string;
  printId: "siluetas-espuma" | "puntos-oceano";
  isReversible?: boolean;
  image: string;
  hoverImage?: string;
}

/**
 * Curated alternating studio lookbook order (Diseño blanco / Diseño azul rhythm)
 * using all 10 pieces from "trajes de baños solitos".
 */
const STUDIO_PIECES: StudioPiece[] = [
  {
    id: "galatea-blanca",
    productId: "galatea",
    name: "Galatea",
    designLabel: "Diseño blanco",
    printId: "siluetas-espuma",
    image: "/assets/studio/galatea-blanco-azul.webp",
  },
  {
    id: "altea-azul",
    productId: "altea",
    name: "Altea",
    designLabel: "Diseño azul",
    printId: "puntos-oceano",
    image: "/assets/studio/altea-azul-puntos.webp",
  },
  {
    id: "estela-blanca",
    productId: "estela",
    name: "Estela",
    designLabel: "Reversible (Diseño blanco)",
    printId: "siluetas-espuma",
    isReversible: true,
    image: "/assets/studio/estela-blanco-azul.webp",
  },
  {
    id: "calipso-azul",
    productId: "calipso",
    name: "Calipso",
    designLabel: "Diseño azul",
    printId: "puntos-oceano",
    image: "/assets/studio/calipso-azul-puntos.webp",
  },
  {
    id: "calipso-blanca",
    productId: "calipso",
    name: "Calipso",
    designLabel: "Diseño blanco",
    printId: "siluetas-espuma",
    image: "/assets/studio/calipso-blanco-azul.webp",
  },
  {
    id: "altea-blanca",
    productId: "altea",
    name: "Altea",
    designLabel: "Diseño blanco",
    printId: "siluetas-espuma",
    image: "/assets/studio/altea-blanco-azul.webp",
  },
  {
    id: "galatea-azul",
    productId: "galatea",
    name: "Galatea",
    designLabel: "Diseño azul",
    printId: "puntos-oceano",
    image: "/assets/studio/galatea-azul-puntos.webp",
  },
  {
    id: "nerea-blanca",
    productId: "nerea",
    name: "Nerea",
    designLabel: "Diseño blanco",
    printId: "siluetas-espuma",
    image: "/assets/studio/nerea-blanco-azul-lisa.webp",
  },
  {
    id: "naia-azul",
    productId: "naia",
    name: "Naia",
    designLabel: "Diseño azul",
    printId: "puntos-oceano",
    image: "/assets/studio/naia-azul-puntos.webp",
  },
  {
    id: "naia-blanca",
    productId: "naia",
    name: "Naia",
    designLabel: "Diseño blanco",
    printId: "siluetas-espuma",
    image: "/assets/studio/naia-blanco-azul.webp",
  },
  {
    id: "estela-azul",
    productId: "estela",
    name: "Estela",
    designLabel: "Reversible (Diseño azul)",
    printId: "puntos-oceano",
    isReversible: true,
    image: "/assets/studio/estela-azul-puntos.webp",
  },
  {
    id: "nerea-azul",
    productId: "nerea",
    name: "Nerea",
    designLabel: "Diseño azul",
    printId: "puntos-oceano",
    image: "/assets/studio/nerea-azul-puntos-lisa.webp",
  },
];

interface Props {
  onSelectPiece: (productId: string, printId: string) => void;
}

export default function SwimwearRunwayGallery({ onSelectPiece }: Props) {
  const looped = [...STUDIO_PIECES, ...STUDIO_PIECES];
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "120px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="mt-20 sm:mt-24 bg-[#0E7C8D] text-white border-y border-white/15 py-14 sm:py-20 overflow-hidden"
    >
      {/* Editorial Runway Header */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 mb-8 sm:mb-12">
        <h3 className="editorial-h2 !text-white">
          Siluetas y estampados
        </h3>
      </div>

      {/* Full-Bleed Auto-Gliding Left-to-Right Runway Viewport */}
      <div className="runway-viewport relative w-full overflow-hidden py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-10"
          style={{
            background:
              "linear-gradient(90deg, #0E7C8D 0%, rgba(14,124,141,0) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-10"
          style={{
            background:
              "linear-gradient(270deg, #0E7C8D 0%, rgba(14,124,141,0) 100%)",
          }}
        />

        {/* Continuous Left-to-Right Track (pauses offscreen for smooth scroll) */}
        <div
          data-paused={isVisible ? "false" : "true"}
          className="runway-track items-start gap-4 sm:gap-7 pr-4 sm:pr-7"
        >
          {looped.map((piece, idx) => {
            const num = String((idx % STUDIO_PIECES.length) + 1).padStart(
              2,
              "0"
            );
            const isStaggered = idx % 2 === 1;

            return (
              <button
                key={`${piece.id}-${idx}`}
                type="button"
                onClick={() => onSelectPiece(piece.productId, piece.printId)}
                className={`runway-card group relative shrink-0 w-[205px] sm:w-[260px] lg:w-[278px] bg-white text-left border border-white/80 shadow-[0_14px_34px_rgba(7,27,41,0.18)] hover:shadow-[0_24px_48px_rgba(7,27,41,0.34)] transition-all duration-500 ease-out hover:-translate-y-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isStaggered ? "sm:mt-6" : ""
                }`}
              >
                {/* Top Minimal Gallery Index & Design Circles (Split circle on Estela, 2 circles on all others) */}
                <div className="px-4 pt-3.5 pb-1 flex items-center justify-between">
                  <span className="font-heading text-[10px] font-semibold tracking-[0.22em] text-[#4A5A68] tabular-nums">
                    {num}
                  </span>

                  {piece.isReversible ? (
                    <span
                      title="Reversible: Diseño blanco y Diseño azul"
                      className="size-7 rounded-full overflow-hidden ring-1 ring-[#0F354D]/25 shadow-xs block shrink-0"
                    >
                      <img
                        src="/images/brand/swatch-reversible.webp"
                        alt="Reversible: Diseño blanco y Diseño azul"
                        className="w-full h-full object-cover"
                      />
                    </span>
                  ) : (
                    <div
                      title="Disponible en 2 diseños: Diseño blanco y Diseño azul"
                      className="flex items-center gap-1.5"
                    >
                      <span className="size-6 rounded-full overflow-hidden ring-1 ring-[#0F354D]/25 shadow-xs block shrink-0">
                        <img
                          src="/images/brand/swatch-tela-blanca.webp"
                          alt="Diseño blanco"
                          className="w-full h-full object-cover"
                        />
                      </span>
                      <span className="size-6 rounded-full overflow-hidden ring-1 ring-[#0F354D]/25 shadow-xs block shrink-0">
                        <img
                          src="/images/brand/swatch-tela-azul.webp"
                          alt="Diseño azul"
                          className="w-full h-full object-cover"
                        />
                      </span>
                    </div>
                  )}
                </div>

                {/* Pure Studio Garment Pedestal */}
                <div className="relative aspect-[3/3.45] w-full px-5 py-3 flex items-center justify-center overflow-hidden bg-white">
                  <img
                    src={piece.image}
                    alt={`${piece.name} · ${piece.designLabel}`}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-contain transition-all duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.07] ${
                      piece.hoverImage ? "group-hover:opacity-0" : ""
                    }`}
                  />
                  {piece.hoverImage && (
                    <img
                      src={piece.hoverImage}
                      alt={`${piece.name} · ${piece.designLabel} (vista 180°)`}
                      loading="lazy"
                      className="pointer-events-none absolute inset-0 w-full h-full object-contain px-5 py-3 opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:-translate-y-1.5 group-hover:scale-[1.07]"
                    />
                  )}
                  {piece.hoverImage && (
                    <span className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 bg-[#0F354D]/85 text-white px-2 py-0.5 font-heading text-[9px] font-semibold uppercase tracking-[0.16em] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      180° · Vista con cruce
                    </span>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 w-24 h-2.5 rounded-full bg-[#0F354D]/10 blur-sm transition-all duration-500 group-hover:w-20 group-hover:opacity-60"
                  />
                </div>

                {/* Crisp Architectural Caption Bar */}
                <div className="px-4 py-3.5 border-t border-[#E7E7E7] flex items-center justify-between gap-2 bg-white">
                  <div className="min-w-0">
                    <p className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#0F354D] truncate">
                      {piece.name}
                    </p>
                    <p className="font-body font-normal text-[13.5px] text-[#2C3A47] truncate mt-0.5">
                      {piece.designLabel}
                    </p>
                  </div>

                  <span className="size-8 shrink-0 border border-[#0F354D]/20 text-[#0F354D] group-hover:bg-[#0E7C8D] group-hover:border-[#0E7C8D] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                    <ArrowUpRight className="size-4 stroke-[1.5]" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

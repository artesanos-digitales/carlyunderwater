"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Check, ShoppingBag } from "lucide-react";
import {
  SWIMWEAR_PRODUCTS,
  SwimwearProduct,
  formatMXN,
} from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import SwimwearRunwayGallery from "./SwimwearRunwayGallery";

const ProductMeasureModal = dynamic(() => import("./ProductMeasureModal"), {
  ssr: false,
});

export default function SwimwearShowcase() {
  const [selectedProduct, setSelectedProduct] =
    useState<SwimwearProduct | null>(null);
  const [selectedPrintId, setSelectedPrintId] = useState<string | null>(null);
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);
  const { addItem } = useCart();

  const openProduct = (product: SwimwearProduct, printId?: string) => {
    setSelectedPrintId(printId ?? null);
    setSelectedProduct(product);
  };

  const handleCardAction = (e: React.MouseEvent, product: SwimwearProduct) => {
    e.stopPropagation();
    openProduct(product);
  };

  const handleSelectStudioPiece = (productId: string, printId: string) => {
    const found = SWIMWEAR_PRODUCTS.find((p) => p.id === productId);
    if (found) {
      openProduct(found, printId);
    }
  };

  const handleQuickAddNerea = (
    e: React.MouseEvent,
    product: SwimwearProduct
  ) => {
    e.stopPropagation();
    const defaultPrint =
      product.prints.find((p) => p.id === product.defaultPrintId) ||
      product.prints[0];
    addItem({
      productId: product.id,
      name: product.name,
      subtitle: product.subtitle,
      price: product.price,
      image: product.defaultImage,
      printLabel: defaultPrint.label,
      isCustomSized: false,
    });
    setQuickAddedId(product.id);
    setTimeout(() => setQuickAddedId(null), 1600);
  };

  return (
    <section id="trajes" className="cv-auto bg-white pt-16 sm:pt-24 pb-0">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Editorial Header (Blue Adaptation Species Spotlight cadence) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-[680px] mx-auto mb-12 sm:mb-16"
        >
          <h2 className="editorial-h2">Trajes de Baño</h2>
          <p className="editorial-body mt-4">
            Selecciona tu modelo favorito para ver toda su galería, elegir tu
            estampado de tiburón ballena e ingresar tus 4 medidas exactas.
          </p>
        </motion.div>

        {/* Gallery-Grade Sharp-Edged Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-12 sm:gap-y-16">
          {SWIMWEAR_PRODUCTS.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.65,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => openProduct(product)}
              className="gallery-card-hover group flex flex-col cursor-pointer"
            >
              {/* Full-bleed 3:4 Sharp Gallery Photo Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EEF7F9]">
                {/* Default View */}
                <img
                  src={product.defaultImage}
                  alt={`${product.name} · ${product.subtitle}`}
                  loading="lazy"
                  decoding="async"
                  style={{
                    objectPosition: product.defaultPosition,
                  }}
                  className="default-photo w-full h-full object-cover"
                />

                {/* Hover Lifestyle View with slow 8s zoom (desktop only) */}
                <div className="hover-lifestyle hidden lg:block absolute inset-0 pointer-events-none">
                  <img
                    src={product.hoverImage}
                    alt={`${product.name} en el mar`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: product.hoverPosition }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/15" />
                </div>

                {/* Minimal top-left architectural tag */}
                {product.badge && (
                  <span className="absolute top-4 left-4 z-10 bg-white/95 text-[#0F354D] px-3 py-1 font-heading text-[10px] font-semibold uppercase tracking-[0.18em]">
                    {product.badge}
                  </span>
                )}

                {/* Top-right design indicator(s):
                    - Estela (reversible): 1 single split circle (Diseño blanco | Diseño azul)
                    - All 2-design models (Galatea, Altea, Naia, Calipso, Nerea): 2 circles (Diseño blanco + Diseño azul) */}
                {product.isReversible ? (
                  <div
                    title="Reversible (doble vista): Diseño blanco y Diseño azul"
                    className="absolute top-3.5 right-3.5 z-10 flex items-center bg-white/50 backdrop-blur-md p-1.5 shadow-[0_4px_14px_rgba(15,53,77,0.14)]"
                  >
                    <span className="size-8 rounded-full overflow-hidden ring-1 ring-white/90 shadow-xs shrink-0 block">
                      <img
                        src="/images/brand/swatch-reversible.webp"
                        alt="Reversible: Diseño blanco y Diseño azul"
                        className="w-full h-full object-cover"
                      />
                    </span>
                  </div>
                ) : product.prints.length > 1 ? (
                  <div
                    title="Disponible en 2 diseños: Diseño blanco y Diseño azul"
                    className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5 bg-white/50 backdrop-blur-md px-2 py-1.5 shadow-[0_4px_14px_rgba(15,53,77,0.14)]"
                  >
                    <span className="size-7 rounded-full overflow-hidden ring-1 ring-white/90 shadow-xs shrink-0 block">
                      <img
                        src="/images/brand/swatch-tela-blanca.webp"
                        alt="Diseño blanco"
                        className="w-full h-full object-cover"
                      />
                    </span>
                    <span className="size-7 rounded-full overflow-hidden ring-1 ring-white/90 shadow-xs shrink-0 block">
                      <img
                        src="/images/brand/swatch-tela-azul.webp"
                        alt="Diseño azul"
                        className="w-full h-full object-cover"
                      />
                    </span>
                  </div>
                ) : null}

                {/* Subtle bottom-right gallery count */}
                <span className="absolute bottom-4 right-4 z-10 bg-[#071B29]/55 text-white px-2.5 py-1 font-heading text-[10px] font-medium uppercase tracking-[0.16em] opacity-0 group-hover:opacity-100 transition-opacity duration-300 tabular-nums">
                  {product.gallery.length} fotos
                </span>
              </div>

              {/* Clean Text-Outside Metadata (Blue Adaptation --text-outside style) */}
              <div className="pt-5 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <div>
                      <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5A68]">
                        {product.categoryLabel}
                      </p>
                      <h3 className="mt-1 font-heading text-[15px] font-semibold uppercase tracking-[0.16em] text-[#0F354D]">
                        {product.name}
                      </h3>
                    </div>

                    <span className="font-heading text-[15px] font-semibold text-[#0F354D] tabular-nums">
                      {formatMXN(product.price)}{" "}
                      <span className="text-[11px] font-medium text-[#4A5A68]">
                        MXN
                      </span>
                    </span>
                  </div>

                  <p className="mt-2 editorial-desc">
                    {product.subtitle} · {product.coverageNote}
                  </p>
                </div>

                {/* Solid Architectural Sweep-Fill Button Below Card */}
                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => handleCardAction(e, product)}
                    className="btn-editorial flex-1 min-h-[46px]"
                  >
                    {product.isCustomSized
                      ? "Personalizar medidas"
                      : "Elegir estampado"}
                  </button>

                  {!product.isCustomSized && (
                    <button
                      type="button"
                      onClick={(e) => handleQuickAddNerea(e, product)}
                      aria-label="Agregar rápido al carrito"
                      title="Agregar rápido"
                      className="h-[46px] w-[46px] shrink-0 border border-[#0F354D] text-[#0F354D] hover:bg-[#0F354D] hover:text-white flex items-center justify-center transition-colors duration-300 cursor-pointer"
                    >
                      {quickAddedId === product.id ? (
                        <Check className="size-4" />
                      ) : (
                        <ShoppingBag className="size-4 stroke-[1.5]" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full-Bleed Luxury Auto-Gliding Left-to-Right Studio Runway Gallery */}
      <SwimwearRunwayGallery onSelectPiece={handleSelectStudioPiece} />

      {/* Product Detail + Interactive Mermaid Measure Modal (code-split, mounts on demand) */}
      {selectedProduct && (
        <ProductMeasureModal
          product={selectedProduct}
          initialPrintId={selectedPrintId}
          onClose={() => {
            setSelectedProduct(null);
            setSelectedPrintId(null);
          }}
        />
      )}
    </section>
  );
}

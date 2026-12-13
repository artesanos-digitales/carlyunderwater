"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Minus, Plus, RotateCw, X } from "lucide-react";
import { SwimwearProduct, formatMXN } from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import {
  BeachToteIcon,
  HibiscusIcon,
  MeasureTapeIcon,
} from "@/components/MarineIcons";

interface Props {
  product: SwimwearProduct | null;
  initialPrintId?: string | null;
  onClose: () => void;
}

type MeasureField = "busto" | "cintura" | "cadera" | "altura";

/**
 * Coordinates distributed across BOTH mermaid silhouettes (front on left, profile on right)
 * using mermaid-guide-clean.png (407x630) so pins never collide or crowd.
 * - #1 Busto -> Front silhouette chest line (left: 37%, top: 27.5%)
 * - #2 Cintura -> Profile silhouette waist line (left: 87.5%, top: 36%)
 * - #3 Cadera -> Profile silhouette hip line (left: 84.5%, top: 47.5%)
 * - #4 Altura -> Far-left height axis lower third (left: 6%, top: 62%)
 */
const MEASURE_META: Record<
  MeasureField,
  {
    num: string;
    label: string;
    placeholder: string;
    hint: string;
    top: string;
    left: string;
  }
> = {
  busto: {
    num: "1",
    label: "Busto (cm)",
    placeholder: "Ej. 88",
    hint: "Parte más llena del busto con cinta horizontal",
    top: "27.5%",
    left: "37%",
  },
  cintura: {
    num: "2",
    label: "Cintura (cm)",
    placeholder: "Ej. 68",
    hint: "Parte más estrecha del torso, a la altura del ombligo",
    top: "36%",
    left: "87.5%",
  },
  cadera: {
    num: "3",
    label: "Cadera (cm)",
    placeholder: "Ej. 96",
    hint: "Parte más ancha de cadera y glúteos",
    top: "47.5%",
    left: "84.5%",
  },
  altura: {
    num: "4",
    label: "Altura (cm)",
    placeholder: "Ej. 165",
    hint: "Tu estatura total, de pies a cabeza",
    top: "62%",
    left: "6%",
  },
};

export default function ProductMeasureModal({
  product,
  initialPrintId,
  onClose,
}: Props) {
  const { addItem } = useCart();
  const [imgIdx, setImgIdx] = useState(0);
  const [studioPreviewSrc, setStudioPreviewSrc] = useState<string | null>(null);
  const [studioFlipped, setStudioFlipped] = useState(false);
  const [printId, setPrintId] = useState("");
  const [qty, setQty] = useState(1);
  const [activeMeasure, setActiveMeasure] = useState<MeasureField | null>("busto");
  const [measures, setMeasures] = useState({
    busto: "",
    cintura: "",
    cadera: "",
    altura: "",
  });
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [product]);

  useEffect(() => {
    if (product) {
      const targetPrint =
        initialPrintId || product.defaultPrintId || product.prints[0]?.id || "";
      const mappedIdx = targetPrint
        ? product.printImageIndex?.[targetPrint]
        : undefined;
      setImgIdx(
        typeof mappedIdx === "number" && mappedIdx < product.gallery.length
          ? mappedIdx
          : 0
      );
      // If opened from the Studio Runway Gallery with a specific design, show its studio image right away;
      // if opened from a main product card, start on the lifestyle photo until the customer selects a design.
      setStudioPreviewSrc(
        initialPrintId ? product.studioImages?.[initialPrintId] ?? null : null
      );
      setStudioFlipped(false);
      setPrintId(
        product.prints.some((p) => p.id === targetPrint)
          ? targetPrint
          : product.defaultPrintId || product.prints[0]?.id || ""
      );
      setQty(1);
      setMeasures({ busto: "", cintura: "", cadera: "", altura: "" });
      setError("");
      setAdded(false);
      setActiveMeasure("busto");
    }
  }, [product, initialPrintId]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;

    if (product.isCustomSized) {
      if (
        !measures.busto.trim() ||
        !measures.cintura.trim() ||
        !measures.cadera.trim() ||
        !measures.altura.trim()
      ) {
        setError(
          "Por favor, ingresa tus 4 medidas (busto, cintura, cadera y altura) para confeccionarlo a tu medida exacta."
        );
        return;
      }
    }

    const chosenPrint =
      product.prints.find((p) => p.id === printId) || product.prints[0];

    addItem(
      {
        productId: product.id,
        name: product.name,
        subtitle: product.subtitle,
        price: product.price,
        image: product.defaultImage,
        printLabel: chosenPrint.label,
        isCustomSized: product.isCustomSized,
        measurements: product.isCustomSized ? { ...measures } : undefined,
      },
      product.isCustomSized ? 1 : qty
    );

    setError("");
    setAdded(true);
    setTimeout(() => {
      onClose();
    }, 600);
  };

  const currentPhoto = product?.gallery[imgIdx];
  const backStudioSrc = printId ? product?.studioBackImages?.[printId] : undefined;
  const frontStudioSrc = printId ? product?.studioImages?.[printId] : undefined;
  const canFlipStudio = Boolean(studioPreviewSrc && frontStudioSrc && backStudioSrc);
  const displayedStudioSrc =
    canFlipStudio && studioFlipped && backStudioSrc
      ? backStudioSrc
      : studioPreviewSrc;
  const isContainPhoto = Boolean(displayedStudioSrc || currentPhoto?.fit === "contain");

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {product && currentPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#0B2540]/65 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            className={`relative w-full ${
              product.isCustomSized ? "sm:max-w-5xl" : "sm:max-w-4xl"
            } max-h-[92dvh] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl bg-[#FFFDF9] shadow-2xl border border-white/70`}
          >
            {/* Mobile Sticky Header Bar (never overlaps content on phones) */}
            <div className="sm:hidden shrink-0 flex items-center justify-between gap-3 px-4 py-3 bg-[#FFFDF9] border-b border-[#0B3D6E]/10">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#0B7A8F] truncate">
                  {product.categoryLabel}
                </p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-lg font-extrabold text-[#0B3D6E] leading-tight truncate">
                    {product.name}
                  </h3>
                  <span className="text-sm font-extrabold text-[#0E7C8D] tabular-nums shrink-0">
                    {formatMXN(
                      product.isCustomSized
                        ? product.price
                        : product.price * qty
                    )}{" "}
                    MXN
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar producto"
                className="size-11 shrink-0 rounded-full bg-[#EEF7F9] text-[#0B3D6E] flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Desktop Floating Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar producto"
              className="hidden sm:flex absolute top-4 right-4 z-30 size-11 rounded-full bg-white/95 hover:bg-[#EEF7F9] text-[#0B3D6E] items-center justify-center shadow-md transition-transform duration-200 hover:rotate-90 cursor-pointer"
            >
              <X className="size-5" />
            </button>

            <div className="flex-1 overflow-y-auto overscroll-contain grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 p-4 sm:p-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] items-start">
              {/* Left Column: Centered Swimwear Gallery (+ Isolated Studio Preview on design selection) */}
              <div className="lg:col-span-5 flex flex-col">
                <div
                  className={`relative aspect-[4/3.6] sm:aspect-[4/4.3] rounded-2xl overflow-hidden ${
                    isContainPhoto
                      ? "bg-white border border-[#E7E7E7]"
                      : "bg-[#EEF7F9]"
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {displayedStudioSrc ? (
                      <motion.img
                        key={displayedStudioSrc}
                        src={displayedStudioSrc}
                        alt={`${product.name} · vista de diseño`}
                        initial={{ opacity: 0.25, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.25, scale: 0.97 }}
                        transition={{ duration: 0.25 }}
                        className="w-full h-full object-contain p-5"
                      />
                    ) : (
                      <motion.img
                        key={currentPhoto.src}
                        src={currentPhoto.src}
                        alt={`${product.name} foto ${imgIdx + 1}`}
                        initial={{ opacity: 0.35 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0.35 }}
                        transition={{ duration: 0.25 }}
                        style={{ objectPosition: currentPhoto.objectPosition }}
                        className={
                          currentPhoto.fit === "contain"
                            ? "w-full h-full object-contain p-5"
                            : "w-full h-full object-cover"
                        }
                      />
                    )}
                  </AnimatePresence>

                  {displayedStudioSrc && (
                    <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-[#0E7C8D] text-white text-[10px] font-heading font-semibold uppercase tracking-[0.16em] shadow-xs">
                      {canFlipStudio
                        ? studioFlipped
                          ? "Vista 180° · Cruce"
                          : "Vista frontal · Banda lisa"
                        : "Vista del diseño"}
                    </span>
                  )}

                  {canFlipStudio && (
                    <button
                      type="button"
                      onClick={() => setStudioFlipped((v) => !v)}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0F354D]/90 hover:bg-[#0E7C8D] text-white text-[11px] font-heading font-semibold uppercase tracking-[0.12em] shadow-md transition-colors duration-200 cursor-pointer whitespace-nowrap"
                    >
                      <RotateCw className="size-3.5" />
                      <span>
                        {studioFlipped
                          ? "Voltear 180° · Ver frente"
                          : "Voltear 180° · Ver cruce"}
                      </span>
                    </button>
                  )}

                  {product.gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setStudioPreviewSrc(null);
                          setStudioFlipped(false);
                          setImgIdx((i) =>
                            i === 0 ? product.gallery.length - 1 : i - 1
                          );
                        }}
                        aria-label="Foto anterior"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 size-11 rounded-full bg-white/90 hover:bg-white text-[#0F354D] flex items-center justify-center shadow-md cursor-pointer transition-transform duration-150 hover:scale-105"
                      >
                        <ChevronLeft className="size-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setStudioPreviewSrc(null);
                          setStudioFlipped(false);
                          setImgIdx((i) => (i + 1) % product.gallery.length);
                        }}
                        aria-label="Siguiente foto"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 size-11 rounded-full bg-white/90 hover:bg-white text-[#0F354D] flex items-center justify-center shadow-md cursor-pointer transition-transform duration-150 hover:scale-105"
                      >
                        <ChevronRight className="size-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Wrapped Thumbnails (never overflows horizontally) */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {product.gallery.map((photo, i) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => {
                        setStudioPreviewSrc(null);
                        setStudioFlipped(false);
                        setImgIdx(i);
                      }}
                      aria-label={`Ver foto ${i + 1}`}
                      className={`size-12 sm:size-13 rounded-xl overflow-hidden shrink-0 border-2 transition-all duration-150 cursor-pointer ${
                        photo.fit === "contain" ? "bg-white p-1" : ""
                      } ${
                        (displayedStudioSrc ? photo.src === displayedStudioSrc : i === imgIdx)
                          ? "border-[#0E7C8D] scale-105 shadow-sm"
                          : photo.fit === "contain"
                            ? "border-[#E7E7E7] opacity-85 hover:opacity-100"
                            : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt=""
                        style={{ objectPosition: photo.objectPosition }}
                        className={
                          photo.fit === "contain"
                            ? "w-full h-full object-contain"
                            : "w-full h-full object-cover"
                        }
                      />
                    </button>
                  ))}
                </div>

                {/* For custom-sized swimsuits, place Design Details under gallery; for Nerea, show side-by-side comparison of both prints so zero whitespace remains */}
                {product.isCustomSized ? (
                  <div className="mt-4 p-4 rounded-2xl bg-[#EEF7F9]/80 border border-[#0B3D6E]/8">
                    <p className="text-[11px] font-extrabold uppercase text-[#0B7A8F] mb-1.5">
                      Detalles del diseño
                    </p>
                    <p className="text-pretty text-xs text-[#0B3D6E]/82 leading-relaxed mb-3">
                      {product.description}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {product.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-[#0B3D6E]/88 font-medium leading-snug"
                        >
                          <Check className="size-3.5 text-[#0B7A8F] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="mt-4 p-4 rounded-2xl bg-[#EEF7F9]/85 border border-[#0B3D6E]/8">
                    <p className="text-[11px] font-extrabold uppercase text-[#0E7C8D] mb-2.5">
                      Compara los 2 diseños de Nerea
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setPrintId("puntos-oceano");
                          setStudioFlipped(false);
                          const src = product.studioImages?.["puntos-oceano"] ?? null;
                          setStudioPreviewSrc(src);
                          const idx = src ? product.gallery.findIndex((p) => p.src === src) : -1;
                          if (idx >= 0) setImgIdx(idx);
                        }}
                        className={`group relative rounded-xl overflow-hidden border-2 transition-all cursor-pointer text-left ${
                          printId === "puntos-oceano"
                            ? "border-[#0E7C8D] shadow-sm"
                            : "border-transparent hover:border-[#4FA0B2]"
                        }`}
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-white p-2">
                          <img
                            src="/assets/studio/nerea-azul-puntos-lisa.webp"
                            alt="Nerea Diseño azul"
                            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-106"
                          />
                        </div>
                        <div className="px-2.5 py-1.5 bg-white flex items-center justify-between gap-1">
                          <span className="text-[11px] font-extrabold text-[#0F354D]">
                            Diseño azul
                          </span>
                          {printId === "puntos-oceano" && (
                            <span className="size-4 rounded-full bg-[#0E7C8D] text-white flex items-center justify-center">
                              <Check className="size-2.5 stroke-[3]" />
                            </span>
                          )}
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPrintId("siluetas-espuma");
                          setStudioFlipped(false);
                          const src = product.studioImages?.["siluetas-espuma"] ?? null;
                          setStudioPreviewSrc(src);
                          const idx = src ? product.gallery.findIndex((p) => p.src === src) : -1;
                          if (idx >= 0) setImgIdx(idx);
                        }}
                        className={`group relative rounded-xl overflow-hidden border-2 transition-all cursor-pointer text-left ${
                          printId === "siluetas-espuma"
                            ? "border-[#0E7C8D] shadow-sm"
                            : "border-transparent hover:border-[#4FA0B2]"
                        }`}
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-white p-2">
                          <img
                            src="/assets/studio/nerea-blanco-azul-lisa.webp"
                            alt="Nerea Diseño blanco"
                            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-106"
                          />
                        </div>
                        <div className="px-2.5 py-1.5 bg-white flex items-center justify-between gap-1">
                          <span className="text-[11px] font-extrabold text-[#0F354D]">
                            Diseño blanco
                          </span>
                          {printId === "siluetas-espuma" && (
                            <span className="size-4 rounded-full bg-[#0E7C8D] text-white flex items-center justify-center">
                              <Check className="size-2.5 stroke-[3]" />
                            </span>
                          )}
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Print Picker + Measurements (or Balanced Accessory Info for Nerea) */}
              <form
                onSubmit={handleSubmit}
                className="lg:col-span-7 flex flex-col gap-5"
              >
                {/* Header */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#0B7A8F]">
                    <span>{product.categoryLabel}</span>
                    <span>•</span>
                    <span>{product.coverageNote}</span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 mt-1">
                    <div>
                      <h3 className="text-balance text-2xl sm:text-3xl font-extrabold text-[#0B3D6E] leading-tight">
                        {product.name}
                      </h3>
                      <p className="text-sm font-semibold text-[#0B3D6E]/68 mt-0.5">
                        {product.subtitle}
                      </p>
                    </div>
                    <div className="text-right tabular-nums">
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#0B3D6E]">
                        {formatMXN(
                          product.isCustomSized
                            ? product.price
                            : product.price * qty
                        )}
                      </span>
                      <span className="block text-[11px] font-semibold text-[#0B7A8F]">
                        MXN
                      </span>
                    </div>
                  </div>
                </div>

                {/* Print Selector: real circular design swatches ("Diseño blanco" / "Diseño azul") + live isolated studio preview */}
                {product.isReversible ? (
                  <div className="p-4 rounded-2xl bg-[#EEF7F9] border border-[#0E7C8D]/25 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="size-10 rounded-full overflow-hidden ring-2 ring-[#0E7C8D]/40 shrink-0 shadow-xs">
                        <img
                          src="/images/brand/swatch-reversible.webp"
                          alt="Diseño reversible"
                          className="w-full h-full object-cover"
                        />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold uppercase text-[#0F354D]">
                          Modelo reversible (doble vista)
                        </p>
                        <p className="text-xs text-[#2C3A47] leading-snug mt-0.5">
                          Incluye ambos diseños en el mismo traje: Diseño blanco
                          por un lado y Diseño azul por el otro.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const src = product.studioImages?.["siluetas-espuma"] ?? null;
                          setStudioPreviewSrc(src);
                          const idx = src ? product.gallery.findIndex((p) => p.src === src) : -1;
                          if (idx >= 0) setImgIdx(idx);
                        }}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          studioPreviewSrc ===
                          product.studioImages?.["siluetas-espuma"]
                            ? "border-[#0E7C8D] bg-[#0E7C8D] text-white"
                            : "border-[#0E7C8D]/25 bg-white text-[#0F354D] hover:border-[#0E7C8D]"
                        }`}
                      >
                        <img
                          src="/images/brand/swatch-tela-blanca.webp"
                          alt=""
                          className="size-5 rounded-full object-cover ring-1 ring-white/80 shrink-0"
                        />
                        <span>Ver Diseño blanco</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const src = product.studioImages?.["puntos-oceano"] ?? null;
                          setStudioPreviewSrc(src);
                          const idx = src ? product.gallery.findIndex((p) => p.src === src) : -1;
                          if (idx >= 0) setImgIdx(idx);
                        }}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          studioPreviewSrc ===
                          product.studioImages?.["puntos-oceano"]
                            ? "border-[#0E7C8D] bg-[#0E7C8D] text-white"
                            : "border-[#0E7C8D]/25 bg-white text-[#0F354D] hover:border-[#0E7C8D]"
                        }`}
                      >
                        <img
                          src="/images/brand/swatch-tela-azul.webp"
                          alt=""
                          className="size-5 rounded-full object-cover ring-1 ring-white/80 shrink-0"
                        />
                        <span>Ver Diseño azul</span>
                      </button>
                    </div>
                  </div>
                ) : product.prints.length > 1 ? (
                  <div>
                    <label className="block text-xs font-extrabold uppercase text-[#0F354D] mb-2.5">
                      1. Elige tu diseño
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {product.prints.map((pr) => {
                        const selected = printId === pr.id;
                        return (
                          <button
                            key={pr.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setPrintId(pr.id);
                              setStudioFlipped(false);
                              const studioSrc = product.studioImages?.[pr.id];
                              if (studioSrc) {
                                setStudioPreviewSrc(studioSrc);
                                const studioIdx = product.gallery.findIndex(
                                  (p) => p.src === studioSrc
                                );
                                if (studioIdx >= 0) {
                                  setImgIdx(studioIdx);
                                }
                              } else {
                                setStudioPreviewSrc(null);
                                const mappedIdx =
                                  product.printImageIndex?.[pr.id];
                                if (
                                  typeof mappedIdx === "number" &&
                                  mappedIdx < product.gallery.length
                                ) {
                                  setImgIdx(mappedIdx);
                                }
                              }
                            }}
                            className={`relative flex items-center justify-between gap-2.5 p-3 rounded-2xl border-2 text-left transition-all duration-150 cursor-pointer ${
                              selected
                                ? "border-[#0E7C8D] bg-[#0E7C8D] text-white shadow-sm"
                                : "border-[#0F354D]/15 bg-white text-[#0F354D] hover:border-[#0E7C8D]"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="size-9 rounded-full overflow-hidden shrink-0 ring-2 ring-white/85 shadow-xs block">
                                <img
                                  src={pr.swatchImage}
                                  alt={pr.label}
                                  className="w-full h-full object-cover"
                                />
                              </span>
                              <div className="min-w-0">
                                <span className="block text-sm font-extrabold leading-snug">
                                  {pr.label}
                                </span>
                                <span
                                  className={`block text-[11px] font-medium ${
                                    selected
                                      ? "text-[#D9F4F7]"
                                      : "text-[#2C3A47]"
                                  }`}
                                >
                                  Tiburón ballena
                                </span>
                              </div>
                            </div>

                            <span
                              className={`size-5 rounded-full flex items-center justify-center shrink-0 transition-all ${
                                selected
                                  ? "bg-white text-[#0E7C8D]"
                                  : "border border-[#0F354D]/25 bg-transparent"
                              }`}
                            >
                              {selected && <Check className="size-3 stroke-[3]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {/* Interactive Measurements Section OR Balanced Accessory Content (Zero whitespace!) */}
                {product.isCustomSized ? (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pr-14 sm:pr-0 mb-2.5">
                      <label className="text-xs font-extrabold uppercase text-[#0F354D] flex items-center gap-1.5">
                        <MeasureTapeIcon className="size-4 text-[#0E7C8D] shrink-0" />
                        <span>
                          {product.prints.length > 1
                            ? "2. Tus medidas exactas (hecho para ti)"
                            : "Tus medidas exactas (hecho para ti)"}
                        </span>
                      </label>
                      <span className="text-[11px] font-semibold text-[#0E7C8D]">
                        En centímetros
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center p-4 sm:p-5 rounded-3xl bg-[#EEF7F9]/90 border border-[#0F354D]/10">
                      {/* Clean Mermaid Visual — Pins spaced cleanly across BOTH silhouettes */}
                      <div className="sm:col-span-6 flex flex-col items-center">
                        <div className="relative aspect-[407/630] w-[185px] sm:w-[196px]">
                          <img
                            src="/images/brand/mermaid-guide-clean.webp"
                            alt="Guía de medidas sirena frente y perfil"
                            decoding="async"
                            className="w-full h-full object-contain select-none"
                          />
                          {(Object.keys(MEASURE_META) as MeasureField[]).map(
                            (key) => {
                              const meta = MEASURE_META[key];
                              const isActive = activeMeasure === key;
                              return (
                                <button
                                  key={key}
                                  type="button"
                                  aria-label={`Ver referencia ${meta.label}`}
                                  onClick={() => setActiveMeasure(key)}
                                  style={{ top: meta.top, left: meta.left }}
                                  className={`absolute -translate-x-1/2 -translate-y-1/2 size-6 rounded-full text-[11px] font-extrabold flex items-center justify-center transition-all duration-150 cursor-pointer tabular-nums after:content-[''] after:absolute after:-inset-2.5 ${
                                    isActive
                                      ? "bg-[#0E7C8D] text-white scale-115 ring-4 ring-[#4FA0B2]/40 shadow-md z-10"
                                      : "bg-[#0F354D] text-white hover:scale-110 shadow-xs"
                                  }`}
                                >
                                  {meta.num}
                                </button>
                              );
                            }
                          )}
                        </div>

                        {activeMeasure && (
                          <p className="mt-2.5 text-center text-[11px] font-semibold text-[#2C3A47] bg-white/95 px-3 py-2 rounded-xl border border-[#0F354D]/10 leading-snug w-full">
                            <strong className="text-[#0E7C8D]">
                              #{MEASURE_META[activeMeasure].num}{" "}
                              {MEASURE_META[activeMeasure].label.split(" ")[0]}:
                            </strong>{" "}
                            {MEASURE_META[activeMeasure].hint}
                          </p>
                        )}
                      </div>

                      {/* 4 Measurement Inputs */}
                      <div className="sm:col-span-6 grid grid-cols-2 gap-3">
                        {(Object.keys(MEASURE_META) as MeasureField[]).map(
                          (field) => {
                            const meta = MEASURE_META[field];
                            const isActive = activeMeasure === field;
                            return (
                              <div key={field}>
                                <label
                                  htmlFor={`measure-${field}`}
                                  className="flex items-center gap-1.5 text-xs font-bold text-[#0F354D] mb-1"
                                >
                                  <span
                                    className={`size-4 rounded-full text-[10px] font-extrabold inline-flex items-center justify-center tabular-nums ${
                                      isActive
                                        ? "bg-[#0E7C8D] text-white"
                                        : "bg-[#0F354D]/15 text-[#0F354D]"
                                    }`}
                                  >
                                    {meta.num}
                                  </span>
                                  <span>{meta.label}</span>
                                </label>
                                <input
                                  id={`measure-${field}`}
                                  type="text"
                                  inputMode="decimal"
                                  value={measures[field]}
                                  onFocus={() => setActiveMeasure(field)}
                                  onChange={(e) =>
                                    setMeasures((prev) => ({
                                      ...prev,
                                      [field]: e.target.value,
                                    }))
                                  }
                                  placeholder={meta.placeholder}
                                  className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#0B3D6E]/15 text-base sm:text-sm font-semibold text-[#0B3D6E] placeholder:text-[#0B3D6E]/35 focus:outline-none focus:border-[#0B7A8F] focus:ring-2 focus:ring-[#4EC7C3]/35 transition-all tabular-nums"
                                />
                              </div>
                            );
                          }
                        )}
                        <p className="col-span-2 text-[11px] text-[#0B3D6E]/68 leading-relaxed">
                          Tus 4 medidas viajarán automáticamente en tu pedido de
                          WhatsApp para confeccionar tu prenda a la medida exacta.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Balanced, compact accessory layout (Nerea headband — zero empty whitespace) */
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-[#EEF7F9]/85 border border-[#0B3D6E]/8">
                      <p className="text-[11px] font-extrabold uppercase text-[#0B7A8F] mb-1.5">
                        Detalles del diseño
                      </p>
                      <p className="text-pretty text-sm text-[#0B3D6E]/82 leading-relaxed mb-3">
                        {product.description}
                      </p>
                      <ul className="space-y-2">
                        {product.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#0B3D6E]/88 font-medium leading-snug"
                          >
                            <Check className="size-4 text-[#0B7A8F] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#BFE8E3]/30 border border-[#4EC7C3]/40 flex items-start gap-3">
                      <HibiscusIcon className="size-5 text-[#0B7A8F] shrink-0 mt-0.5" />
                      <p className="text-pretty text-xs sm:text-sm text-[#0B3D6E] leading-relaxed">
                        <strong>Unitalla elástica cómoda:</strong> no necesitas
                        ingresar medidas para la diadema Nerea. Mantiene tu
                        cabello en su lugar en la playa, lancha o paddle.
                      </p>
                    </div>

                    {/* Quantity selector */}
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#EEF7F9]/70 border border-[#0B3D6E]/8">
                      <span className="text-xs font-extrabold uppercase text-[#0B3D6E]">
                        Cantidad
                      </span>
                      <div className="inline-flex items-center gap-3 rounded-full bg-white px-2 py-1 border border-[#0B3D6E]/10">
                        <button
                          type="button"
                          aria-label="Restar cantidad"
                          onClick={() => setQty((q) => Math.max(1, q - 1))}
                          className="size-10 sm:size-8 rounded-full bg-[#EEF7F9] text-[#0B3D6E] flex items-center justify-center hover:bg-[#BFE8E3]/60 cursor-pointer"
                        >
                          <Minus className="size-4 sm:size-3.5" />
                        </button>
                        <span className="text-sm font-extrabold text-[#0B3D6E] min-w-[20px] text-center tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label="Sumar cantidad"
                          onClick={() => setQty((q) => q + 1)}
                          className="size-10 sm:size-8 rounded-full bg-[#EEF7F9] text-[#0B3D6E] flex items-center justify-center hover:bg-[#BFE8E3]/60 cursor-pointer"
                        >
                          <Plus className="size-4 sm:size-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {error && (
                  <p className="text-xs font-bold text-[#0F354D] bg-[#EEF7F9] border border-[#0E7C8D]/40 px-3.5 py-2.5 rounded-xl">
                    {error}
                  </p>
                )}

                {/* Submit CTA — Cohesive Deep Ocean Navy -> Ocean Turquoise */}
                <div className="pt-3 border-t border-[#0F354D]/10">
                  <button
                    type="submit"
                    className={`btn-wave w-full py-4 px-6 rounded-full font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg cursor-pointer transition-colors tabular-nums ${
                      added
                        ? "bg-[#0E7C8D] text-white"
                        : "bg-[#0F354D] hover:bg-[#0E7C8D] text-white"
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="size-5" />
                        <span>¡Agregado a tu carrito!</span>
                      </>
                    ) : (
                      <>
                        <BeachToteIcon className="size-5" />
                        <span>
                          Agregar al carrito ·{" "}
                          {formatMXN(
                            product.isCustomSized
                              ? product.price
                              : product.price * qty
                          )}{" "}
                          MXN
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

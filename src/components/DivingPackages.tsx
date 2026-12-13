"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Check,
  ChevronDown,
  Clock,
  MessageCircle,
  Users,
  Waves,
  X,
} from "lucide-react";
import { DIVING_PACKAGES, DivingPackage, SITE_CONFIG } from "@/data/catalog";

function PackageLoopVideo({
  src,
  poster,
  objectPosition,
  title,
}: {
  src: string;
  poster: string;
  objectPosition: string;
  title: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "320px", threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay={shouldLoad}
      loop
      muted
      playsInline
      preload={shouldLoad ? "auto" : "none"}
      poster={poster}
      style={{ objectPosition }}
      aria-label={`Video del paquete ${title}`}
      className="w-full h-full object-cover zoom-image-slow"
    >
      {shouldLoad && <source src={src} type="video/mp4" />}
    </video>
  );
}

export default function DivingPackages() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [bookingPkg, setBookingPkg] = useState<DivingPackage | null>(null);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    fecha: "",
    personas: "1",
    experiencia: "Primera vez / Principiante",
    notas: "",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!bookingPkg) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBookingPkg(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [bookingPkg]);

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingPkg) return;

    const lines = [
      `¡Hola Carly! 🤿 Quiero reservar un paquete de buceo:`,
      ``,
      `🌊 *Paquete:* ${bookingPkg.title}${
        bookingPkg.subtitle ? ` (${bookingPkg.subtitle})` : ""
      }`,
      `💰 *Precio:* ${bookingPkg.priceLabel}`,
      `👤 *Nombre:* ${form.nombre.trim() || "Sin especificar"}`,
      `📅 *Fecha tentativa:* ${form.fecha || "Por definir"}`,
      `👥 *Personas:* ${form.personas}`,
      `🧭 *Experiencia:* ${form.experiencia}`,
    ];
    if (form.notas.trim()) {
      lines.push(`📝 *Comentarios:* ${form.notas.trim()}`);
    }
    lines.push(
      ``,
      `¿Me ayudas a confirmar disponibilidad y los pasos para apartar? ✨`
    );

    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="buceo" className="bg-white py-14 sm:py-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-[680px] mx-auto mb-12 sm:mb-16"
        >
          <h2 className="editorial-h2">Experiencias y Paquetes de Buceo</h2>
          <p className="editorial-body mt-4">
            Clases e inmersiones privadas con Carly, instructora certificada
            SNSI. Todos los paquetes incluyen equipo completo, fotografías y
            videos submarinos, bitácora y lunch.
          </p>
        </motion.div>

        {/* 4-Column Architectural Cards with Real Looping Underwater Videos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-6 lg:gap-7">
          {DIVING_PACKAGES.map((pkg, idx) => {
            const isExpanded = expandedId === pkg.id;
            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col justify-between bg-white border transition-colors duration-300 ${
                  pkg.featured
                    ? "border-[#0F354D]"
                    : "border-[#E7E7E7] hover:border-[#0F354D]/45"
                }`}
              >
                <div>
                  {/* Sharp-Edged Underwater Photography or Looping 3s Video Banner */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0F354D]">
                    {pkg.useVideo && pkg.video ? (
                      <PackageLoopVideo
                        src={`${pkg.video}?v=17-ff`}
                        poster="/assets/videos/pkg-cumple-poster.webp"
                        objectPosition={pkg.mediaPosition || "50% 38%"}
                        title={pkg.title}
                      />
                    ) : (
                      <img
                        src={pkg.image}
                        alt={`${pkg.title}${pkg.subtitle ? ` · ${pkg.subtitle}` : ""}`}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: pkg.mediaPosition || "50% 50%" }}
                        className="w-full h-full object-cover zoom-image-slow"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#071B29]/72 via-[#071B29]/12 to-transparent pointer-events-none"
                    />

                    {/* Top Level & Price Tags */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="bg-white/95 text-[#0F354D] px-2.5 py-1 font-heading text-[10px] font-semibold uppercase tracking-[0.18em]">
                        {pkg.level}
                      </span>
                      {pkg.featured && (
                        <span className="bg-[#0F354D] text-white px-2.5 py-1 font-heading text-[10px] font-semibold uppercase tracking-[0.18em]">
                          Destacado
                        </span>
                      )}
                    </div>

                    {/* Bottom Depth & Duration Strip */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-white text-[11px] font-heading tracking-[0.06em]">
                      <span className="inline-flex items-center gap-1.5">
                        <Waves className="size-3.5 stroke-[1.5]" />
                        {pkg.maxDepth}
                      </span>
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <Clock className="size-3.5 stroke-[1.5] shrink-0" />
                        <span className="truncate">{pkg.duration}</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#E7E7E7]">
                      <div className="min-w-0">
                        <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#0F354D] leading-[1.5]">
                          {pkg.title}
                        </h3>
                        {pkg.subtitle && (
                          <p className="font-accent text-lg text-[#0B7A8F] leading-tight mt-0.5">
                            {pkg.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="mt-4 font-heading text-lg font-semibold text-[#0F354D] tabular-nums">
                      {pkg.priceLabel}
                    </p>

                    <p className="mt-3 editorial-desc">
                      {pkg.description}
                    </p>

                    {/* Expandable "¿Qué incluye?" Accordion */}
                    <div className="mt-5 border-t border-[#E7E7E7] pt-3">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : pkg.id)}
                        className="w-full min-h-[44px] flex items-center justify-between py-2 text-left font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F354D] hover:text-[#0B7A8F] transition-colors cursor-pointer"
                      >
                        <span>¿Qué incluye? ({pkg.includes.length})</span>
                        <ChevronDown
                          className={`size-4 stroke-[1.5] transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="overflow-hidden"
                          >
                            <div className="pt-3 pb-1 space-y-2.5">
                              <ul className="space-y-2">
                                {pkg.includes.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 font-body font-normal text-[13.5px] text-[#2C3A47] leading-[1.6]"
                                  >
                                    <Check className="size-3.5 text-[#0B7A8F] shrink-0 mt-1 stroke-[2]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                              <p className="mt-3 p-3.5 bg-[#0E7C8D] text-[13.5px] font-body font-normal text-white leading-[1.6]">
                                {pkg.extra}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="px-6 pb-6 pt-1">
                  <button
                    type="button"
                    onClick={() => setBookingPkg(pkg)}
                    className="btn-editorial w-full min-h-[46px]"
                  >
                    Reservar experiencia
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Diving Reservation Modal -> Direct to WhatsApp (portaled to body for reliable mobile open) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {bookingPkg && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setBookingPkg(null)}
                className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#071B29]/60 backdrop-blur-xs"
              >
                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  onClick={(e) => e.stopPropagation()}
                  data-lenis-prevent
                  role="dialog"
                  aria-modal="true"
                  aria-label={`Reservar ${bookingPkg.title}`}
                  className="relative w-full sm:max-w-md max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-none bg-white shadow-2xl border border-[#E7E7E7]"
                >
              {/* Header */}
              <div className="relative h-36 bg-[#0F354D] overflow-hidden">
                <img
                  src={bookingPkg.image}
                  alt={bookingPkg.title}
                  className="w-full h-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F354D] via-[#0F354D]/35 to-transparent" />
                <button
                  onClick={() => setBookingPkg(null)}
                  aria-label="Cerrar reserva"
                  className="absolute top-3 right-3 size-11 rounded-full bg-white/95 hover:bg-white text-[#0F354D] flex items-center justify-center cursor-pointer"
                >
                  <X className="size-5 stroke-[1.5]" />
                </button>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 tabular-nums">
                    Reserva rápida · {bookingPkg.priceLabel}
                  </span>
                  <h3 className="font-heading text-base font-semibold uppercase tracking-[0.14em] mt-1">
                    {bookingPkg.title}
                  </h3>
                  {bookingPkg.subtitle && (
                    <p className="font-accent text-lg text-white/90 leading-none">
                      {bookingPkg.subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleReserveSubmit} className="p-5 sm:p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-4">
                <div>
                  <label className="block font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F354D] mb-1.5">
                    Tu nombre *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.nombre}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, nombre: e.target.value }))
                    }
                    placeholder="Ej. Ana Martínez"
                    className="w-full px-3.5 py-2.5 bg-[#EEF7F9] border border-[#C6E1E6] text-base sm:text-sm text-[#0F354D] focus:outline-none focus:border-[#0E7C8D] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="flex items-center gap-1.5 font-heading text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F354D] mb-1.5">
                      <Calendar className="size-3.5 text-[#0E7C8D]" />
                      <span>Fecha</span>
                    </label>
                    <input
                      type="date"
                      value={form.fecha}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, fecha: e.target.value }))
                      }
                      className="w-full px-3 py-2.5 bg-[#EEF7F9] border border-[#C6E1E6] text-base sm:text-sm text-[#0F354D] focus:outline-none focus:border-[#0E7C8D] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 font-heading text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F354D] mb-1.5">
                      <Users className="size-3.5 text-[#0E7C8D]" />
                      <span>Personas</span>
                    </label>
                    <select
                      value={form.personas}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, personas: e.target.value }))
                      }
                      className="w-full px-3 py-2.5 bg-[#EEF7F9] border border-[#C6E1E6] text-base sm:text-sm text-[#0F354D] focus:outline-none focus:border-[#0E7C8D] focus:bg-white"
                    >
                      <option value="1">1 persona</option>
                      <option value="2">2 personas</option>
                      <option value="3">3 personas</option>
                      <option value="4 o más">4 o más</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F354D] mb-1.5">
                    Experiencia previa
                  </label>
                  <select
                    value={form.experiencia}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, experiencia: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 bg-[#EEF7F9] border border-[#C6E1E6] text-base sm:text-sm text-[#0F354D] focus:outline-none focus:border-[#0E7C8D] focus:bg-white"
                  >
                    <option>Primera vez / Principiante</option>
                    <option>Ya hice snorkel, nunca he buceado</option>
                    <option>Ya tengo experiencia o certificación</option>
                  </select>
                </div>

                <div>
                  <label className="block font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F354D] mb-1.5">
                    Comentarios (opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={form.notas}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, notas: e.target.value }))
                    }
                    placeholder="Ej. Vamos de viaje a Veracruz el próximo puente..."
                    className="w-full px-3.5 py-2 bg-[#EEF7F9] border border-[#C6E1E6] text-base sm:text-sm text-[#0F354D] focus:outline-none focus:border-[#0E7C8D] focus:bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-editorial w-full min-h-[48px] py-3.5 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="size-4" />
                  <span>Confirmar por WhatsApp</span>
                </button>
              </form>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

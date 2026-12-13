"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import { WhatsAppIcon } from "@/components/FloatingWhatsApp";

const DRAWER_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Elige tu experiencia", href: "#elegir" },
  { label: "Trajes de baño", href: "#trajes" },
  { label: "Colección tiburón ballena", href: "#coleccion" },
  { label: "Experiencias de buceo", href: "#buceo" },
  { label: "Sobre Carly", href: "#sobre-carly" },
  { label: "Envíos y cuidados", href: "#politicas" },
];

export default function TopMarqueeAndNav() {
  const [isSolid, setIsSolid] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsSolid(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "¡Hola Carly! Quiero información sobre trajes de baño a medida o experiencias de buceo."
  )}`;

  return (
    <>
      {/* Sticky transparent-to-solid 3-column header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isSolid
            ? "bg-white/98 backdrop-blur-md text-[#0F354D] border-b border-[#E7E7E7]"
            : "bg-gradient-to-b from-[#071B29]/45 via-[#071B29]/15 to-transparent text-white border-b border-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-8 lg:px-12 py-2.5 sm:py-5 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
          {/* Left Column: Minimal Hamburger + Quick Links */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menú de navegación"
              className="inline-flex items-center justify-center sm:justify-start gap-2.5 min-w-[44px] min-h-[44px] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <Menu className="size-5 stroke-[1.5]" />
              <span className="hidden sm:inline font-heading text-[11px] font-semibold uppercase tracking-[0.2em]">
                Menú
              </span>
            </button>

            <div className="hidden lg:flex items-center gap-6">
              <a
                href="#trajes"
                className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] hover:opacity-65 transition-opacity"
              >
                Trajes de baño
              </a>
              <a
                href="#buceo"
                className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] hover:opacity-65 transition-opacity"
              >
                Buceo
              </a>
            </div>
          </div>

          {/* Center Column: Official Logo Visor + Repaired Wordmark Image */}
          <a
            href="#inicio"
            aria-label="Inicio Carly Underwater"
            className="flex items-center justify-center gap-2 sm:gap-3 group focus:outline-none min-h-[44px]"
          >
            <img
              src={
                isSolid
                  ? "/images/brand/visor-teal.png"
                  : "/images/brand/visor-white.png"
              }
              alt=""
              aria-hidden="true"
              className="h-7 sm:h-11 w-auto object-contain transition-opacity duration-300"
            />
            <img
              src={
                isSolid
                  ? "/images/brand/wordmark-light.png"
                  : "/images/brand/wordmark-white.png"
              }
              alt="Carly Underwater"
              className="h-8 sm:h-11 w-auto object-contain transition-opacity duration-300"
            />
          </a>

          {/* Right Column: Secondary Nav (Sobre Carly + WhatsApp Icon + Cart) */}
          <div className="flex items-center justify-end gap-1 sm:gap-5">
            <a
              href="#sobre-carly"
              className="hidden lg:inline font-heading text-[11px] font-semibold uppercase tracking-[0.2em] hover:opacity-65 transition-opacity"
            >
              Sobre Carly
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] hover:opacity-70 transition-opacity"
            >
              <WhatsAppIcon className="size-[22px]" />
            </a>

            <button
              type="button"
              onClick={openCart}
              aria-label="Abrir carrito"
              className="relative inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <ShoppingBag className="size-5 stroke-[1.5]" />
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-heading font-semibold tabular-nums rounded-full ${
                    isSolid
                      ? "bg-[#0F354D] text-white"
                      : "bg-white text-[#0F354D]"
                  }`}
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Editorial Navigation Drawer (portaled to body for reliable mobile layering) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {drawerOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setDrawerOpen(false)}
                className="fixed inset-0 z-50 bg-[#071B29]/45 backdrop-blur-[2px]"
              >
                <motion.aside
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  data-lenis-prevent
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menú de navegación"
                  className="w-[86vw] max-w-sm h-[100dvh] bg-white text-[#0F354D] flex flex-col justify-between p-6 sm:p-10 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl overflow-y-auto overscroll-contain"
                >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#E7E7E7]">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/images/brand/visor-teal.png"
                      alt=""
                      aria-hidden="true"
                      className="h-8 w-auto object-contain"
                    />
                    <img
                      src="/images/brand/wordmark-light.png"
                      alt="Carly Underwater"
                      className="h-9 w-auto object-contain"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Cerrar menú"
                    className="size-11 -mr-2 flex items-center justify-center text-[#2C3A47] hover:text-[#0F354D] transition-colors cursor-pointer"
                  >
                    <X className="size-5 stroke-[1.5]" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col divide-y divide-[#E7E7E7]">
                  {DRAWER_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="group py-4 flex items-center justify-between hover:pl-1.5 transition-all duration-200"
                    >
                      <span className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#0F354D] group-hover:text-[#0E7C8D] transition-colors">
                        {item.label}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-8 border-t border-[#E7E7E7]">
                <div className="flex items-center justify-between text-xs text-[#2C3A47]">
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link uppercase font-heading tracking-[0.15em] text-[11px]"
                  >
                    Instagram
                  </a>
                  <a
                    href={SITE_CONFIG.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link uppercase font-heading tracking-[0.15em] text-[11px]"
                  >
                    TikTok
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link uppercase font-heading tracking-[0.15em] text-[11px]"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

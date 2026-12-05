"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/catalog";

function ParallaxTile({
  src,
  alt,
  objectPosition = "50% 50%",
  caption,
  delay = 0,
  className = "",
}: {
  src: string;
  alt: string;
  objectPosition?: string;
  caption?: string;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.a
      href="#trajes"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative block overflow-hidden bg-[#F3F3F3] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition }}
        className="w-full h-full object-cover zoom-image-slow"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500"
      />
      {caption && (
        <span className="absolute bottom-4 left-4 z-10 font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {caption}
        </span>
      )}
    </motion.a>
  );
}

/**
 * 12-Column Asymmetric Bento Grid
 * Mirrors blueadaptation.com "THE ASCENT COLLECTION":
 * 3x1 top-left photo | 6x2 center looping video + outline button | 3x1 top-right photo
 * 3x1 bottom-left photo | (center spans 2 rows) | 3x1 bottom-right photo
 */
export default function AscentBentoGrid() {
  const tileRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const container = tileRef.current;
    if (!container) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { rootMargin: "320px", threshold: 0.05 }
    );
    obs.observe(container);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="coleccion"
      className="bg-white py-16 sm:py-24 border-b border-[#E7E7E7]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="editorial-h2">Colección Tiburón Ballena</h2>
        </motion.div>

        {/* Exact Blue Adaptation 12-col asymmetric bento layout */}
        <div className="grid grid-cols-2 md:grid-cols-12 auto-rows-[200px] sm:auto-rows-[250px] lg:auto-rows-[290px] gap-4 sm:gap-6 lg:gap-7">
          {/* Top-Left (3x1) */}
          <ParallaxTile
            src="/assets/products/galatea-7.webp"
            alt="Galatea manga larga tiburón ballena"
            objectPosition="50% 62%"
            caption="Galatea"
            delay={0}
            className="col-span-1 md:col-span-3 md:row-span-1"
          />

          {/* Center Hero Video Tile (6x2 on desktop, full width on mobile) */}
          <motion.div
            ref={tileRef}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative col-span-2 md:col-span-6 md:row-span-2 order-first md:order-none overflow-hidden bg-[#0F354D]"
          >
            <video
              ref={videoRef}
              autoPlay={shouldLoad}
              muted
              loop
              playsInline
              preload={shouldLoad ? "auto" : "none"}
              poster={SITE_CONFIG.heroMantaPoster}
              className="w-full h-full object-cover zoom-image-slow"
            >
              {shouldLoad && (
                <source src={SITE_CONFIG.heroMantaVideoMp4} type="video/mp4" />
              )}
            </video>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#071B29]/55 via-[#071B29]/12 to-[#071B29]/15"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 sm:pb-10 px-6 text-center text-white">
              <p className="font-script text-2xl sm:text-3xl text-white leading-[1.35] mb-5 drop-shadow">
                Lleva el azul contigo
              </p>
              <a href="#trajes" className="btn-editorial-light">
                Ver catálogo
              </a>
            </div>
          </motion.div>

          {/* Top-Right (3x1) */}
          <ParallaxTile
            src="/assets/products/naia-3.webp"
            alt="Naia bikini con aletas al amanecer"
            objectPosition="50% 66%"
            caption="Naia"
            delay={0.12}
            className="col-span-1 md:col-span-3 md:row-span-1"
          />

          {/* Bottom-Left (3x1) */}
          <ParallaxTile
            src="/assets/products/estela-1.webp"
            alt="Estela completo reversible tiburón ballena"
            objectPosition="50% 56%"
            caption="Estela · Doble vista"
            delay={0.16}
            className="col-span-1 md:col-span-3 md:row-span-1"
          />

          {/* Bottom-Right (3x1) */}
          <ParallaxTile
            src="/assets/products/calipso-2.webp"
            alt="Calipso junto al mar en paddle"
            objectPosition="45% 80%"
            caption="Calipso"
            delay={0.2}
            className="col-span-1 md:col-span-3 md:row-span-1"
          />
        </div>
      </div>
    </section>
  );
}

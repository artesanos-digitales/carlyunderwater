"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "@/data/catalog";

export default function HeroManta() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  // Pick mobile-optimized 960x540 stream on phones (< 768px) and 720p HD on desktop
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    setVideoSrc(
      isMobile
        ? SITE_CONFIG.heroPortadaVideoMobileMp4
        : SITE_CONFIG.heroPortadaVideoMp4
    );
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    const section = sectionRef.current;
    if (!v || !section || !videoSrc) return;

    v.muted = true;
    v.loop = true;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(section);
    v.play().catch(() => {});

    return () => obs.disconnect();
  }, [videoSrc]);

  const handleVideoEnded = () => {
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative w-full bg-[#071B29]"
    >
      {/* Full-bleed horizontal video container matching blueadaptation.com (.content-over-media) */}
      <div className="relative w-full h-[78svh] sm:h-[90svh] lg:h-[95svh] min-h-[480px] sm:min-h-[540px] max-h-[980px] overflow-hidden">
        {/* Instant LCP poster layer (visible at 0ms while video streams) */}
        <img
          src={SITE_CONFIG.heroPortadaPoster}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {videoSrc && (
          <div className="absolute inset-0 w-full h-full">
            <video
              key={videoSrc}
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onEnded={handleVideoEnded}
              poster={SITE_CONFIG.heroPortadaPoster}
              className="w-full h-full object-cover object-center"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          </div>
        )}

        {/* Exact Blue Adaptation subtle dark gradient scrim (lets the ocean & swimmer breathe completely) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(15, 53, 77, 0.22) 0%, rgba(15, 53, 77, 0.04) 44%, rgba(4, 14, 24, 0.62) 100%)",
          }}
        />

        {/* Minimalist lower editorial whisper — uses official logo wordmark image so typography is 100% authentic */}
        <div className="absolute inset-x-0 bottom-12 sm:bottom-16 z-10 px-5 sm:px-6 flex flex-col items-center text-center pointer-events-none">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-accent text-xl sm:text-3xl text-white/90 tracking-wide mb-2"
          >
            Veracruz · Sistema Arrecifal
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <img
              src="/images/brand/wordmark-white.png"
              alt="Carly Underwater"
              fetchPriority="high"
              className="h-16 sm:h-24 lg:h-28 w-auto max-w-[82vw] object-contain drop-shadow-[0_4px_24px_rgba(4,14,24,0.45)]"
            />
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-3 sm:mt-4 font-heading text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.26em] text-white/88 max-w-[92vw]"
          >
            Trajes de baño a la medida y experiencias de buceo
          </motion.p>
        </div>
      </div>

      {/* Signature Blue Adaptation 50x50px circular scroll-down button straddling the bottom hero edge */}
      <a
        href="#elegir"
        aria-label="Deslizar para elegir trajes de baño o experiencias de buceo"
        className="group absolute left-1/2 -translate-x-1/2 -bottom-[25px] z-20 size-[50px] rounded-full bg-white text-[#0F354D] border border-[#E7E7E7] shadow-[0_6px_22px_rgba(15,53,77,0.12)] flex items-center justify-center transition-transform duration-300 hover:scale-105"
      >
        <ChevronDown className="size-5 stroke-[1.25] transition-transform duration-300 group-hover:translate-y-0.5" />
      </a>
    </section>
  );
}

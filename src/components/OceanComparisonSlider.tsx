"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Responsive Lazy-Loaded Horizontal Reef Video Showcase
 * ("Descubre el Sistema Arrecifal Veracruzano")
 * - Downloads 0 video bytes until scrolled within 350px of the viewport.
 * - Serves 960x540 mobile stream on phones (<768px) and 1280x720 HD on desktop.
 */
export default function OceanComparisonSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [videoSrc, setVideoSrc] = useState(
    "/assets/videos/arrecife-veracruz-hd.mp4?v=15-opt"
  );

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) {
      setVideoSrc("/assets/videos/arrecife-veracruz-mobile.mp4?v=15-opt");
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { rootMargin: "350px", threshold: 0.05 }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white py-16 sm:py-24 border-t border-[#E7E7E7]">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="editorial-h2">
            Descubre el Sistema Arrecifal Veracruzano
          </h2>
        </motion.div>

        {/* Responsive 16:9 Horizontal Video Frame with Instant WebP Poster */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75 }}
          className="relative w-full aspect-video overflow-hidden bg-[#0F354D]"
        >
          <video
            ref={videoRef}
            autoPlay={shouldLoad}
            loop
            muted
            playsInline
            preload={shouldLoad ? "auto" : "none"}
            poster="/assets/videos/arrecife-poster.webp"
            aria-label="Video del Sistema Arrecifal Veracruzano"
            className="w-full h-full object-cover object-center"
          >
            {shouldLoad && <source src={videoSrc} type="video/mp4" />}
          </video>
        </motion.div>
      </div>
    </section>
  );
}

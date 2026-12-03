"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

/**
 * Full-HD Horizontal Reef Video Showcase ("Descubre el Sistema Arrecifal Veracruzano")
 */
export default function OceanComparisonSlider() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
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

        {/* Full-HD 16:9 Horizontal Video Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75 }}
          className="relative w-full aspect-video overflow-hidden bg-[#0F354D]"
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/assets/gallery/P4150335.webp"
            aria-label="Video del Sistema Arrecifal Veracruzano"
            className="w-full h-full object-cover object-center"
          >
            <source
              src="/assets/videos/arrecife-veracruz-hd.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>
      </div>
    </section>
  );
}

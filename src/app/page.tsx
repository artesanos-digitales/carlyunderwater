"use client";

import dynamic from "next/dynamic";
import TopMarqueeAndNav from "@/components/TopMarqueeAndNav";
import HeroManta from "@/components/HeroManta";
import DualChoiceSection from "@/components/DualChoiceSection";
import ParallaxWindow from "@/components/ParallaxWindow";
import AscentBentoGrid from "@/components/AscentBentoGrid";
import SwimwearShowcase from "@/components/SwimwearShowcase";
import OceanComparisonSlider from "@/components/OceanComparisonSlider";
import DivingPackages from "@/components/DivingPackages";
import AboutAndTrust from "@/components/AboutAndTrust";
import SunsetFooter from "@/components/SunsetFooter";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const CartBarAndModal = dynamic(() => import("@/components/CartBarAndModal"), {
  ssr: false,
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#2C3A47]">
      <TopMarqueeAndNav />

      <main>
        {/* 1. Full-Bleed Horizontal Video Portada (1000234503.mp4) */}
        <HeroManta />

        {/* 2. Editorial Statement + Two Primary Options (Trajes de Baño / Buceo) + 4 Pillars */}
        <DualChoiceSection />

        {/* 3. Windowed Fixed-Background Parallax Divider #1 (Galatea Coastal Editorial) */}
        <ParallaxWindow
          src="/assets/products/galatea-3.webp"
          alt="Carly con traje Galatea estampado tiburón ballena frente al mar"
          objectPosition="50% 48%"
        />

        {/* 4. 12-Column Asymmetric Bento Grid ("Colección Tiburón Ballena") */}
        <AscentBentoGrid />

        {/* 5. Gallery Swimwear Catalog + Auto-Gliding Studio Runway Gallery */}
        <SwimwearShowcase />

        {/* 6. Full-HD Horizontal Reef Video Showcase ("Descubre el Sistema Arrecifal Veracruzano") */}
        <OceanComparisonSlider />

        {/* 7. Windowed Fixed-Background Parallax Divider #2 (Veracruz Coral Garden) */}
        <ParallaxWindow
          src="/assets/gallery/P4150335.webp"
          alt="Jardín de corales del Sistema Arrecifal Veracruzano"
          objectPosition="50% 50%"
          scriptTitle="Explora el mundo submarino"
        />

        {/* 8. Diving Packages + WhatsApp Reservation */}
        <DivingPackages />

        {/* 9. 50/50 Split Story + Gallery Mosaic + Bordered Policies + Trust Strip */}
        <AboutAndTrust />
      </main>

      <SunsetFooter />

      <CartBarAndModal />
      <FloatingWhatsApp />
    </div>
  );
}

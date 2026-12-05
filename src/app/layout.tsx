import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import SmoothScroll from "@/components/SmoothScroll";

const SITE_TITLE =
  "Carly Underwater · Trajes de baño a la medida y buceo en Veracruz";
const SITE_DESCRIPTION =
  "Trajes de baño confeccionados a tu medida inspirados en el tiburón ballena y experiencias privadas de buceo en el Sistema Arrecifal Veracruzano con Carly.";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "";
const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: [
      {
        url: "/favicon-light.png",
        type: "image/png",
        sizes: "192x192",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-dark.png",
        type: "image/png",
        sizes: "192x192",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        {/* Open Graph & WhatsApp rich preview tags (PNG) */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_MX" />
        <meta property="og:site_name" content="Carly Underwater" />
        <meta property="og:title" content={SITE_TITLE} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGE_URL} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Carly Underwater · Trajes de baño a la medida y experiencias privadas de buceo en Veracruz"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SITE_TITLE} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE_URL} />

        {/* Preload LCP hero poster & wordmark for instant first paint on mobile */}
        <link
          rel="preload"
          as="image"
          href="/assets/videos/hero-poster.webp?v=16-hd"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/brand/wordmark-white.png"
        />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500;1,600&family=Lato:wght@400;700&family=Montserrat:wght@400;500;600&family=Playwrite+US+Trad:wght@400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#0F354D]/15 selection:text-[#0F354D]">
        <CartProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </CartProvider>
      </body>
    </html>
  );
}

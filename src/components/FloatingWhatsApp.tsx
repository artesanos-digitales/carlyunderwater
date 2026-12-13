"use client";

import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/catalog";
import { useCart } from "@/context/CartContext";

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.504 2 2.008 6.496 2.008 12.023c0 1.766.462 3.49 1.339 5.01L2 22l5.102-1.338a9.97 9.97 0 0 0 4.929 1.301h.004c5.526 0 10.022-4.496 10.022-10.023C22.057 6.496 17.561 2 12.031 2zm5.845 14.165c-.246.693-1.434 1.326-1.99 1.409-.513.076-1.163.109-1.878-.118-.434-.138-.99-.322-1.703-.63-2.996-1.294-4.953-4.316-5.103-4.516-.15-.2-1.219-1.622-1.219-3.095 0-1.472.771-2.196 1.044-2.495.274-.299.597-.374.796-.374.199 0 .398.002.572.01.184.009.43-.07.673.513.249.598.846 2.071.921 2.22.075.15.125.324.025.524-.1.199-.15.324-.299.498-.149.174-.314.389-.448.523-.15.149-.306.311-.131.61.174.299.774 1.277 1.662 2.069 1.142 1.019 2.104 1.334 2.403 1.484.299.149.473.124.647-.075.174-.199.747-.872.946-1.171.199-.299.398-.249.672-.149.274.1 1.742.822 2.041.971.299.149.498.224.572.349.075.125.075.722-.171 1.415z" />
    </svg>
  );
}

export default function FloatingWhatsApp() {
  const { totalItems, isCartOpen } = useCart();

  if (isCartOpen) return null;

  const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "¡Hola Carly! Quiero asesoría sobre trajes de baño a medida o paquetes de buceo."
  )}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: 1,
        bottom: totalItems > 0 ? 88 : 18,
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed right-3.5 sm:right-5 z-30 size-12 sm:size-13 rounded-full bg-[#25D366] hover:bg-[#1ebe5c] text-white shadow-[0_10px_28px_rgba(15,53,77,0.28)] flex items-center justify-center transition-colors"
    >
      <WhatsAppIcon className="size-6 sm:size-7" />
    </motion.a>
  );
}

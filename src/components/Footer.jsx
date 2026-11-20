export default function Footer() {
  return (
    <footer className="relative pt-14 sm:pt-20 pb-8 px-4 sm:px-6 md:px-12 bg-carly-navy text-white/70 overflow-hidden">
      {/* wave top edge */}
      <svg className="absolute -top-px left-0 w-full text-foam rotate-180" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0,30 C240,60 480,6 720,24 C960,42 1200,60 1440,30 L1440,0 L0,0 Z" />
      </svg>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
          {/* Brand */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <a href="#" className="inline-flex items-center mb-5">
              <img src="/assets/brand/carly-logo.webp" alt="Carly Underwater" className="h-24 w-auto" />
            </a>
            <p className="text-sm text-white/55 mb-5 max-w-xs">Buceo, ciencia y conservación en el Sistema Arrecifal Veracruzano.</p>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/carly_underwater?igsh=NzBmcTU2bnhlNHNj" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-carly-500 hover:text-white transition-all hover:-translate-y-0.5">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a href="https://www.tiktok.com/@carly_underwater?_r=1&_t=ZS-95dMwwki2Tv" target="_blank" rel="noopener noreferrer" aria-label="TikTok"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-carly-500 hover:text-white transition-all hover:-translate-y-0.5">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a href="https://wa.me/522281773148" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-coral hover:text-white transition-all hover:-translate-y-0.5">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.49 14.96L2 22l5.2-1.52A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 0 1 6.86 12.4l-.2.33.6 2.2-2.26-.59-.32.19a8.1 8.1 0 1 1-4.68-14.73Zm-2.9 4.2c-.14 0-.37.05-.56.26-.19.21-.73.72-.73 1.74 0 1.02.75 2.01.85 2.15.1.14 1.46 2.33 3.6 3.17 1.78.7 2.14.56 2.53.53.39-.04 1.26-.52 1.44-1.02.18-.5.18-.93.13-1.02-.05-.09-.19-.14-.4-.24-.21-.1-1.26-.62-1.46-.69-.2-.07-.34-.1-.48.11-.14.21-.55.69-.67.83-.12.14-.25.16-.46.05-.21-.1-.9-.33-1.71-1.05-.63-.56-1.06-1.26-1.18-1.47-.12-.21-.01-.33.09-.43.09-.09.21-.25.32-.37.1-.12.14-.21.21-.35.07-.14.03-.26-.02-.37-.05-.1-.47-1.17-.65-1.6-.17-.42-.34-.36-.47-.36l-.4-.01Z"/></svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5 text-sm tracking-wide">Explora</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#experiences" className="hover:text-carly-300 transition-colors">Experiencias</a></li>
              <li><a href="#tienda" className="hover:text-carly-300 transition-colors">Tienda</a></li>
              <li><a href="#gallery" className="hover:text-carly-300 transition-colors">Sobre mí</a></li>
              <li><a href="#faq" className="hover:text-carly-300 transition-colors">Preguntas</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <h4 className="font-display font-semibold text-white mb-5 text-sm tracking-wide">Bitácora del mar</h4>
            <p className="text-sm text-white/55 mb-4">Recibe fechas nuevas de inmersiones y novedades de la tienda.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Tu correo"
                className="w-full bg-white/5 rounded-full border border-white/15 py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-carly-300 transition-colors placeholder:text-white/40"
                required
              />
              <button type="submit" aria-label="Suscribirme" className="absolute right-1.5 top-1.5 w-9 h-9 rounded-full bg-carly-500 hover:bg-carly-400 text-white flex items-center justify-center transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-white/10 text-xs sm:text-sm text-white/45 gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© 2026 Carly Underwater. Todos los derechos reservados.</p>
            <a href="https://artesanosdigitalescom.com.mx/" target="_blank" rel="noopener noreferrer" className="text-carly-300 hover:text-white transition-colors underline">
              Hecho por Artesanos Digitales
            </a>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

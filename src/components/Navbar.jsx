import { useEffect, useState } from 'react'

const links = [
  { href: '#experiences', label: 'Experiencias' },
  { href: '#tienda', label: 'Tienda' },
  { href: '#gallery', label: 'Sobre mí' },
  { href: '#faq', label: 'Preguntas' },
]

/* Full Carly logo (mask + lettering) — recolored to currentColor via CSS mask */
function LogoMark({ className = '' }) {
  return (
    <span
      className={`block w-[80px] h-16 md:w-[88px] md:h-[68px] bg-current ${className}`}
      style={{
        WebkitMaskImage: 'url(/assets/brand/carly-logo.webp)',
        maskImage: 'url(/assets/brand/carly-logo.webp)',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  // Over the dark hero the nav is white; once scrolled it becomes a light glass bar.
  const onLight = scrolled || open
  const linkColor = onLight ? 'text-ink/70 hover:text-carly-500' : 'text-white/85 hover:text-white'

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 py-3 px-5 md:px-12 ${
        onLight ? 'glass-panel shadow-sticker' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" aria-label="Carly Underwater — inicio" onClick={(e) => { e.preventDefault(); setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="flex items-center group">
          <span className={`transition-transform group-hover:-rotate-3 ${onLight ? 'text-carly-600' : 'text-white'}`}>
            <LogoMark />
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); go(l.href) }} className={`transition-colors ${linkColor}`}>
              {l.label}
            </a>
          ))}
          <button
            onClick={() => go('#booking')}
            className="px-6 py-2.5 rounded-full font-display font-semibold text-white bg-carly-500 hover:bg-carly-600 shadow-sticker hover:-translate-y-0.5 transition-all"
          >
            Reservar
          </button>
        </div>

        <button
          className={`md:hidden p-1 ${onLight ? 'text-ink' : 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]'}`}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {open
              ? <><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></>
              : <><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></>}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96 mt-3' : 'max-h-0'}`}>
        <div className="flex flex-col gap-1 pb-2">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); go(l.href) }} className="py-2.5 px-2 rounded-xl font-semibold text-ink/80 hover:bg-carly-50 transition-colors">
              {l.label}
            </a>
          ))}
          <button onClick={() => go('#booking')} className="mt-1 py-3 rounded-full font-display font-semibold text-white bg-carly-500 shadow-sticker">
            Reservar
          </button>
        </div>
      </div>
    </nav>
  )
}

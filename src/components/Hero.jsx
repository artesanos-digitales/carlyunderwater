import { useEffect, useRef } from 'react'

export default function Hero() {
  const bubblesRef = useRef(null)

  useEffect(() => {
    const container = bubblesRef.current
    if (!container) return
    for (let i = 0; i < 16; i++) {
      const bubble = document.createElement('div')
      bubble.classList.add('bubble')
      const size = Math.random() * 10 + 4
      bubble.style.width = `${size}px`
      bubble.style.height = `${size}px`
      bubble.style.left = `${Math.random() * 100}%`
      bubble.style.animationDuration = `${Math.random() * 8 + 7}s`
      bubble.style.animationDelay = `${Math.random() * 8}s`
      bubble.style.background = 'rgba(255,255,255,0.18)'
      bubble.style.borderColor = 'rgba(255,255,255,0.28)'
      container.appendChild(bubble)
    }
    return () => { container.innerHTML = '' }
  }, [])

  return (
    <header className="relative h-screen min-h-[620px] flex items-center justify-center overflow-hidden bg-carly-navy">
      {/* ── Background: real manta-ray footage ── */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/gallery/IMG_7310.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/videos/mantas.webm" type="video/webm" />
          <source src="/assets/videos/mantas.mp4" type="video/mp4" />
        </video>

        {/* Brand-tinted legibility overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-carly-navy/55 via-carly-600/30 to-carly-navy/85 z-10" />
        <div ref={bubblesRef} className="absolute inset-0 overflow-hidden pointer-events-none z-20" />
      </div>

      {/* ── Foreground ── */}
      <div className="relative z-30 text-center px-4 sm:px-6 max-w-4xl mx-auto flex flex-col items-center">
        <span className="font-script text-white/95 text-3xl sm:text-4xl mb-1 animate-float drop-shadow">Bucea conmigo</span>

        <h1 className="font-display font-bold text-white text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight mb-5">
          Enamórate del
          <span className="block text-carly-200">mar conmigo</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-white/85 mb-8 max-w-2xl mx-auto leading-relaxed">
          Es hora de aprender a volar bajo el agua. Descubre conmigo el Sistema Arrecifal Veracruzano.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={() => document.getElementById('experiences').scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 font-display font-semibold text-white bg-coral rounded-full shadow-sticker-lg hover:bg-coral-deep hover:-translate-y-0.5 transition-all"
          >
            Reserva tu descenso
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-y-1">
              <path d="M12 5v14" /><path d="m19 12-7 7-7-7" />
            </svg>
          </button>
          <button
            onClick={() => document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center justify-center px-8 py-4 font-display font-semibold text-white border-2 border-white/60 rounded-full hover:bg-white/10 transition-all"
          >
            ¿Qué opción es para ti?
          </button>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-70 z-30">
        <span className="font-script text-lg text-white mb-1">descender</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-white">
          <path d="M12 5v14" /><path d="m19 12-7 7-7-7" />
        </svg>
      </div>

      {/* Wavy bottom edge into the light page */}
      <svg className="absolute -bottom-px left-0 w-full z-30 text-foam" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0,48 C240,96 480,16 720,40 C960,64 1200,96 1440,48 L1440,90 L0,90 Z" />
      </svg>
    </header>
  )
}

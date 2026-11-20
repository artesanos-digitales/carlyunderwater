import { useEffect, useRef } from 'react'

export default function Booking() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('active'); obs.unobserve(el) } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="booking" className="relative overflow-hidden px-4 sm:px-6 md:px-12 py-16 sm:py-20 md:py-28 bg-gradient-to-br from-carly-500 to-carly-600">
      {/* top wave into the band */}
      <svg className="absolute -top-px left-0 w-full text-white rotate-180" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0,40 C240,80 480,8 720,32 C960,56 1200,80 1440,40 L1440,0 L0,0 Z" />
      </svg>

      <div ref={ref} className="max-w-3xl mx-auto relative z-10 reveal text-center">
        <span className="font-script text-white/90 text-3xl">Asegura tu descenso</span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mt-1 mb-4">¿Lista o listo para vivirlo?</h2>
        <p className="text-white/80 text-sm sm:text-base md:text-lg mb-9 px-4">
          Elige tu opción y prepárate para bucear en el Sistema Arrecifal Veracruzano. Anticipo del 25% por transferencia; fechas sujetas a disponibilidad.
        </p>

        <button
          onClick={() => document.getElementById('experiences').scrollIntoView({ behavior: 'smooth' })}
          className="group inline-flex items-center justify-center gap-3 px-10 sm:px-14 py-5 sm:py-6 text-lg sm:text-xl font-display font-semibold text-carly-700 bg-white rounded-full shadow-sticker-lg hover:-translate-y-0.5 transition-all"
        >
          Ver experiencias
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="text-coral transition-transform group-hover:translate-x-1">
            <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
          </svg>
        </button>

        <p className="text-white/70 text-xs sm:text-sm mt-7">Selecciona la experiencia ideal para ti</p>
      </div>
    </section>
  )
}

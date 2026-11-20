import { useEffect, useRef, useState } from 'react'
import ScatterDecor from './Decor'

const faqs = [
  {
    q: '¿Necesito mi propio equipo?',
    a: 'No, tu instructora proporciona todo el equipo necesario.',
  },
  {
    q: '¿Qué certificación se requiere para las inmersiones?',
    a: 'Ninguna clase o certificación requiere experiencia previa.',
  },
  {
    q: '¿Necesito saber nadar?',
    a: 'No se requiere que seas un nadador experto, aunque es deseable que sepas flotar y no tengas pánico al agua.',
  },
  {
    q: '¿Cuánto dura la experiencia?',
    a: 'La iniciación al buceo es una única inmersión, un tanque puede durar desde 30 minutos hasta 45 minutos, dependiendo de tu consumo de aire. Te citaré 8 am, saldremos al mar y regresaremos aproximadamente a las 2 pm. El curso OPEN WATER DIVER tiene una duración de mínimo 6 días, acomodados de acuerdo a disponibilidad de la instructora y el alumno.',
  },
]

export default function FAQ() {
  const ref = useRef(null)
  const [open, setOpen] = useState(null)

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

  const toggle = (i) => setOpen(open === i ? null : i)

  return (
    <section id="faq" className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-foam relative">
      <ScatterDecor variant="c" />
      <div ref={ref} className="max-w-3xl mx-auto relative z-10 reveal">
        <div className="text-center mb-10 sm:mb-12">
          <span className="kicker text-2xl">Antes de reservar</span>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-ink mt-1">Preguntas frecuentes</h3>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-2xl overflow-hidden bg-white ring-1 transition-all duration-300 ${open === i ? 'ring-carly-300 shadow-sticker' : 'ring-carly-100'}`}
            >
              <button
                className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggle(i)}
                aria-expanded={open === i}
              >
                <span className="font-display font-semibold text-sm sm:text-base md:text-lg text-ink pr-2">{faq.q}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${open === i ? 'rotate-180 bg-carly-500 text-white' : 'bg-carly-50 text-carly-500'}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </div>
              </button>
              <div
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: open === i ? '320px' : '0px', opacity: open === i ? 1 : 0 }}
              >
                <p className="text-ink/65 px-5 sm:px-6 pb-4 sm:pb-5 text-sm sm:text-base leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

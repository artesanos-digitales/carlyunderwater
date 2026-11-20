import { useEffect, useRef } from 'react'
import ExperienceCard from './ExperienceCard'
import ScatterDecor from './Decor'

const experiences = [
  {
    image: '/assets/gallery/IMG_7294.jpg',
    level: 'Principiante', levelColor: 'bg-carly-500',
    price: '$2,350 MXN', title: 'Iniciación al buceo',
    description: '¿Alguna vez has soñado con volar? Esta es tu iniciación. Sin necesidad de experiencia previa, te llevamos de la mano a respirar bajo el azul por primera vez.',
    includes: [
      'Material digital',
      '1 Buceo (1 tanque) a máximo 8 metros',
      '1 Clase teórica básica',
      'Instructora profesional privada (Carly)',
      'Equipo completo',
      'Fotografías / video bajo el agua',
      'Bitácora y sticker de regalo',
      'Lunch (volován, fruta y agua)'
    ],
    extra: 'Te citaré aproximadamente 8 am para tu clase teórica. Prepararemos tu equipo y nos iremos al mar. Tendremos una sesión de snorkel y ahora sí… ¡a bucear! Regresamos a tierra aproximadamente a las 2 pm. Incluye lunch (fruta y volovan) y una botellita de agua.',
    offset: false,
  },
  {
    image: '/assets/gallery/IMG_7310.jpg',
    level: 'Principiante', levelColor: 'bg-carly-600',
    price: '$10,900 MXN', title: 'Open Water Diver', subtitle: 'Completamente en el mar',
    description: 'Obtén tu certificación internacional y bucea en todo el planeta hasta los 18 metros. Aprende a dominar el equipo y navega con autonomía en cualquier océano del mundo.',
    includes: [
      'Instructora profesional privada (Carly)',
      '5 Clases teóricas en línea (antes del buceo) y material de estudio',
      '4 Días de buceo en mar (Sistema Arrecifal Veracruzano)',
      'Equipo completo',
      '¡Todas las fotografías y videos que pueda tomarte!',
      'Bitácora y sticker de regalo',
      'Lunch diario (volován, fruta y agua)',
      'Certificación y trámites'
    ],
    extra: 'Los días deben programarse con anticipación. Incluye lunch en el mar.',
    offset: true,
  },
  {
    image: '/assets/gallery/IMG_9701.jpg',
    level: 'Juvenil', levelColor: 'bg-coral',
    price: '$2,500 MXN', title: 'Paquete cumpleañero',
    description: 'La aventura no tiene edad, tiene actitud. Diseñado para jóvenes de 10 a 14 años que buscan explorar el mundo submarino, desarrollando disciplina y respeto por la vida marina.',
    includes: [
      '1 Buceo (1 tanque) a máximo 8 metros',
      '1 Clase teórica básica y snorkel',
      'Instructora profesional privada (Carly)',
      'Equipo completo',
      'Fotografías / video con cartel de cumpleaños',
      'Bitácora, sticker y tarjeta cumpleañera',
      'Pastel con velita de buzo / buza',
      'Lunch (volován, fruta y agua)'
    ],
    extra: 'Te citaré aproximadamente 8 am para tu clase teórica. Prepararemos tu equipo y nos iremos al mar. Tendremos una sesión de snorkel y ahora sí… ¡a bucear! Regresamos a tierra aproximadamente a las 2 pm. Incluye lunch (fruta y volovan) y una botellita de agua.',
    offset: false,
  },
  {
    image: '/assets/gallery/IMG_1687.jpg',
    level: 'Principiante', levelColor: 'bg-carly-500',
    price: '$9,000 MXN', title: 'Open Water Diver', subtitle: 'Alberca + mar',
    description: 'Obtén tu certificación internacional y bucea en todo el planeta hasta los 18 metros. Aprende a dominar el equipo y navega con autonomía en cualquier océano del mundo.',
    includes: [
      'Instructora profesional privada (Carly)',
      '5 Clases teóricas en línea (antes del buceo) y material de estudio',
      '2 Días de buceo en mar (Sistema Arrecifal Veracruzano) y 2 días en alberca',
      'Equipo completo',
      '¡Todas las fotografías y videos que pueda tomarte!',
      'Bitácora y sticker de regalo',
      'Lunch en los días de mar (volován, fruta y agua)',
      'Certificación y trámites'
    ],
    extra: 'Los días deben programarse con anticipación. Incluye lunch en el mar.',
    offset: true,
  },
]

export default function Experiences({ onReserve }) {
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
    <section id="experiences" className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 relative bg-foam">
      <ScatterDecor variant="a" />
      <div ref={ref} className="max-w-7xl mx-auto relative z-10 reveal">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-14 gap-4 sm:gap-6">
          <div>
            <span className="kicker text-2xl">Inmersiones y certificaciones</span>
            <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink mt-1">Elige tu aventura</h3>
          </div>
          <p className="text-ink/60 max-w-md text-sm md:text-base">
            Experiencias privadas con instructora. Incluyen una sesión de fotos y/o video bajo el agua.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {experiences.map((exp, index) => (
            <ExperienceCard key={`${exp.title}-${index}`} {...exp} onReserve={onReserve} />
          ))}
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <button
            onClick={() => document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 py-4 sm:py-5 text-base sm:text-lg font-display font-semibold text-carly-700 bg-sand rounded-full ring-2 ring-coral-soft hover:ring-coral hover:-translate-y-0.5 transition-all shadow-sticker mx-4"
          >
            ¿No sabes cuál elegir? Haz el test
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-coral transition-transform group-hover:translate-x-1 shrink-0">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

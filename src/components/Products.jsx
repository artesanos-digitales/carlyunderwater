import { useEffect, useRef, useState } from 'react'
import ScatterDecor from './Decor'
import { useCart } from '../context/cart-core'

const IG_URL = 'https://www.instagram.com/carly_underwater'

/*
 * Vitrina de productos.
 * images: arreglo de fotos por producto (la 1ra es la portada). Carrusel por tarjeta.
 * price: usa el precio real; si aún no lo tienes, deja 'Consulta'.
 */
const products = [
  { category: 'diademas', name: 'Diadema Caracola', price: 'Consulta', images: ['/assets/gallery/IMG_1681.jpg'], tag: 'Hecha a mano' },
  { category: 'diademas', name: 'Diadema Estrella de mar', price: 'Consulta', images: ['/assets/gallery/IMG_1683.jpg'], tag: 'Edición limitada' },
  { category: 'diademas', name: 'Diadema Arrecife', price: 'Consulta', images: ['/assets/gallery/IMG_1689.jpg'] },
  {
    category: 'trajes', name: 'Altea', price: 'Consulta', tag: 'Nuevo',
    summary: 'Bikini completo (Top + calzón de tiro alto)',
    description: 'Para disfrutar la brisa, la sal y el sol. Un conjunto de dos piezas con cintura alta que enmarca tu silueta y ofrece mayor cobertura en el abdomen y glúteo.',
    details: [
      'Incluye top y calzón de tiro alto.',
      'Calzón de cintura alta y corte clásico.',
      'Top de escote en V, banda ancha debajo del busto, lazos en la espalda para ajustar el contorno.',
    ],
    images: ['/assets/products/altea-1.webp', '/assets/products/altea-3.webp', '/assets/products/altea-2.webp'],
  },
  {
    category: 'trajes', name: 'Calipso', price: 'Consulta',
    summary: 'Traje de baño completo muy sexy',
    description: 'Un poquito de sirena en cada salida al mar. Con tirantes anchos, escote redondo y un ajuste relajado, Calipso combina comodidad con un toque sexy.',
    details: [
      'Una sola pieza.',
      'Tirantes anchos.',
      'Escote redondo amplio.',
      'Espalda abierta con lazos para anudar.',
      'Corte cheeky de cobertura reducida en glúteos.',
      'Ajuste más relajado que el modelo sport.',
    ],
    images: ['/assets/products/calipso-3.webp', '/assets/products/calipso-1.webp', '/assets/products/calipso-2.webp'],
  },
  {
    category: 'trajes', name: 'Estela', price: 'Consulta',
    summary: 'Traje de baño completo sport ajustable',
    description: 'Para las que siguen su propia corriente. Su corte ceñido y tirantes cruzados ajustables combinan un estilo deportivo con una espalda descubierta, para disfrutar tus días de mar con comodidad.',
    details: [
      'Una sola pieza.',
      'Escote redondo.',
      'Tirantes delgados cruzados en la espalda.',
      'Lazo posterior para ajustar.',
      'Ajuste al cuerpo, más ceñido.',
      'Cobertura media en glúteos.',
    ],
    images: ['/assets/products/estela-1.webp', '/assets/products/estela-2.webp', '/assets/products/estela-3.webp'],
  },
  {
    category: 'trajes', name: 'Galatea', price: 'Consulta',
    summary: 'Completo de manga larga con cierre',
    description: 'Tu espíritu aventurero, hecho traje de baño. Su diseño de manga larga y cierre frontal te permite jugar con el escote y llevar el mar a tu manera.',
    details: [
      'Una sola pieza.',
      'Manga larga.',
      'Cierre frontal.',
      'Mayor cobertura en brazos y torso.',
      'Protección solar.',
      'Calzón de corte clásico.',
    ],
    images: ['/assets/products/galatea-4.webp', '/assets/products/galatea-2.webp', '/assets/products/galatea-7.webp', '/assets/products/galatea-3.webp', '/assets/products/galatea-5.webp', '/assets/products/galatea-1.webp', '/assets/products/galatea-6.webp'],
  },
  {
    category: 'trajes', name: 'Naia', price: 'Consulta',
    summary: 'Bikini completo (Top + calzón de tiro bajo)',
    description: 'Para sentir el mar cerquita de la piel. Un conjunto de dos piezas con calzón de cintura baja, ideal si prefieres dejar el abdomen y glúteo más descubierto.',
    details: [
      'Incluye top y calzón de tiro bajo.',
      'Cintura baja.',
      'Calzón de corte cheeky.',
      'Top de escote en V, banda ancha debajo del busto, lazos en la espalda para ajustar el contorno.',
    ],
    images: ['/assets/products/naia-1.webp', '/assets/products/naia-2.webp', '/assets/products/naia-3.webp'],
  },
  {
    category: 'trajes', name: 'Nerea', price: 'Consulta',
    summary: 'Diadema de tela',
    description: 'Un toque de mar para acompañar tus aventuras. Complementa tu traje favorito y ayuda a mantener el cabello lejos del rostro.',
    details: [
      'Diseño de banda ancha.',
      'Disponible en ambos estampados de tiburón ballena.',
      'Combínala con cualquiera de nuestros trajes.',
    ],
    images: ['/assets/products/nerea-2.webp', '/assets/products/nerea-3.webp', '/assets/products/nerea-1.webp'],
  },
]

const filters = [
  { id: 'todo', label: 'Todo' },
  { id: 'diademas', label: 'Diademas' },
  { id: 'trajes', label: 'Trajes de baño' },
]

function ProductCard({ product }) {
  const { name, price, images, tag, summary, description, details } = product
  const { add } = useCart()
  const [i, setI] = useState(0)
  const [added, setAdded] = useState(false)
  const touchX = useRef(null)

  const handleAdd = () => {
    add(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }
  const count = images.length
  const go = (n) => setI((n + count) % count)

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchX.current == null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1)
    touchX.current = null
  }

  return (
    <div className="group bg-white rounded-blob overflow-hidden shadow-sticker hover:shadow-sticker-lg hover:-translate-y-1 transition-all ring-1 ring-carly-100 flex flex-col">
      <div
        className="relative aspect-[4/5] overflow-hidden bg-carly-50"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {images.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt={`${name} — foto ${idx + 1}`}
            loading="lazy"
            draggable="false"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${idx === i ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}

        {tag && (
          <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-[11px] font-display font-semibold text-white bg-coral shadow-sm">{tag}</span>
        )}

        {count > 1 && (
          <>
            {/* Flechas (táctil, no dependen de hover) */}
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={() => go(i - 1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 grid place-items-center rounded-full bg-white/80 text-ink backdrop-blur-sm shadow-sm hover:bg-white transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button
              type="button"
              aria-label="Foto siguiente"
              onClick={() => go(i + 1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 grid place-items-center rounded-full bg-white/80 text-ink backdrop-blur-sm shadow-sm hover:bg-white transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
            </button>

            {/* Puntos */}
            <div className="absolute bottom-2.5 inset-x-0 z-10 flex justify-center gap-1.5">
              {images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Ir a la foto ${idx + 1}`}
                  onClick={() => setI(idx)}
                  className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-5 bg-white' : 'w-1.5 bg-white/60 hover:bg-white/90'}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h4 className="font-display font-semibold text-base sm:text-lg text-ink leading-snug">{name}</h4>

        {description ? (
          <>
            {summary && <p className="text-sm text-carly-600 font-semibold mt-0.5">{summary}</p>}
            <p className="text-[13px] text-ink/70 leading-relaxed mt-2">{description}</p>
            {details?.length > 0 && (
              <ul className="mt-2.5 space-y-1.5">
                {details.map((d, idx) => (
                  <li key={idx} className="text-[12.5px] text-ink/70 flex items-start gap-2 leading-snug">
                    <span className="text-carly-400 mt-px">•</span>{d}
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <p className="text-sm text-carly-500 font-semibold">{price}</p>
        )}

        <div className="flex gap-2 mt-4 pt-1 lg:mt-auto">
          <button type="button" onClick={handleAdd}
            className={`flex-1 py-2.5 rounded-full text-center font-display font-semibold text-sm text-white transition-colors flex items-center justify-center gap-2 ${added ? 'bg-carly-600' : 'bg-carly-500 hover:bg-carly-600'}`}>
            {added ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                Agregado
              </>
            ) : (
              'Agregar al carrito'
            )}
          </button>
          <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Ver en Instagram"
            className="w-11 shrink-0 rounded-full grid place-items-center text-carly-500 ring-1 ring-carly-200 hover:bg-carly-50 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const ref = useRef(null)
  const [active, setActive] = useState('todo')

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

  const shown = active === 'todo' ? products : products.filter((p) => p.category === active)

  return (
    <section id="tienda" className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-sand relative">
      <ScatterDecor variant="b" />
      <div ref={ref} className="max-w-7xl mx-auto relative z-10 reveal">
        <div className="text-center mb-8 sm:mb-10">
          <span className="kicker text-2xl">La tienda</span>
          <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink mt-1 mb-3">Llévate el mar contigo</h3>
          <p className="text-ink/60 max-w-xl mx-auto text-sm sm:text-base">
            Diademas y trajes de baño inspirados en el arrecife, hechos con cariño. Pídelos por WhatsApp o escríbeme en Instagram.
          </p>
        </div>

        {/* Filtros */}
        <div className="flex justify-center gap-2 sm:gap-3 mb-10">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={`px-5 py-2 rounded-full font-display font-semibold text-sm transition-all ${
                active === f.id ? 'bg-carly-500 text-white shadow-sticker' : 'bg-white text-ink/60 ring-1 ring-carly-100 hover:ring-carly-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {shown.map((p) => (
            <ProductCard key={p.name} product={p} />
          ))}
        </div>

        <p className="text-center text-ink/45 text-xs mt-8">
          ¿Buscas algo especial? Escríbeme y lo hacemos a tu medida.
        </p>
      </div>
    </section>
  )
}

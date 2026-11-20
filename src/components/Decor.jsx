/*
 * Decoraciones costeras dibujadas a línea, inspiradas en la acuarela de la marca
 * (conchas, estrella de mar, dólar de arena, tabla, nautilo, caracola, coral).
 * Se usan como textura sutil dispersa en el fondo de las secciones.
 * Cada motivo usa `currentColor`, así que el color se controla con una clase de texto.
 */

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function Scallop({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...base} aria-hidden="true">
      <path d="M50 82 C20 82 10 48 14 34 C18 40 24 42 28 38 C30 46 38 48 42 42 C45 50 55 50 58 42 C62 48 70 46 72 38 C76 42 82 40 86 34 C90 48 80 82 50 82Z" />
      <path d="M50 82 L50 46 M38 78 L34 48 M62 78 L66 48 M26 70 L22 46 M74 70 L78 46" />
    </svg>
  )
}

export function Starfish({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...base} aria-hidden="true">
      <path d="M50 12 L61 40 L92 42 L67 61 L76 90 L50 72 L24 90 L33 61 L8 42 L39 40 Z" />
      <circle cx="50" cy="52" r="3" />
      <path d="M50 24 L50 46 M35 44 L46 52 M65 44 L54 52" opacity="0.7" />
    </svg>
  )
}

export function SandDollar({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...base} aria-hidden="true">
      <circle cx="50" cy="50" r="36" />
      <path d="M50 28 C46 40 46 46 50 52 C54 46 54 40 50 28Z" />
      <path d="M50 72 C46 60 46 54 50 48 M30 38 C40 44 46 46 50 50 M70 38 C60 44 54 46 50 50" opacity="0.8" />
      <path d="M50 20 L50 26 M50 74 L50 80 M20 50 L26 50 M74 50 L80 50" opacity="0.6" />
    </svg>
  )
}

export function Conch({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...base} aria-hidden="true">
      <path d="M30 78 C16 70 14 44 34 30 C54 16 82 24 84 46 C86 64 70 74 58 68 C48 63 48 48 58 46" />
      <path d="M34 30 L24 20 M50 24 L46 12 M70 26 L72 14 M84 46 L94 42" opacity="0.75" />
    </svg>
  )
}

export function Nautilus({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...base} aria-hidden="true">
      <path d="M78 58 C78 78 58 88 42 82 C22 74 18 50 30 34 C44 16 74 18 82 40 C88 56 74 68 60 64 C50 61 48 50 56 46 C62 43 68 48 66 54" />
    </svg>
  )
}

export function Surfboard({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...base} aria-hidden="true">
      <path d="M50 8 C66 26 68 56 50 92 C32 56 34 26 50 8Z" />
      <path d="M50 14 L50 86" opacity="0.7" />
      <path d="M50 86 L44 96 M50 86 L56 96" opacity="0.7" />
    </svg>
  )
}

export function CoralSprig({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...base} aria-hidden="true">
      <path d="M50 92 L50 40 M50 60 C40 56 34 46 34 32 M50 54 C60 50 68 42 70 28 M50 46 C44 42 42 34 44 24 M50 40 C56 36 60 30 60 20" />
    </svg>
  )
}

export function Bubbles({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...base} aria-hidden="true">
      <circle cx="40" cy="60" r="16" />
      <circle cx="68" cy="40" r="10" />
      <circle cx="30" cy="30" r="7" />
    </svg>
  )
}

const MOTIFS = { Scallop, Starfish, SandDollar, Conch, Nautilus, Surfboard, CoralSprig, Bubbles }

// Arreglos predefinidos y dispersos por sección. Cada item: motivo + clases de
// posición / tamaño / color / rotación / opacidad. pointer-events-none, detrás del contenido.
const LAYOUTS = {
  a: [
    { m: 'Starfish', c: 'top-10 left-[4%] w-16 text-coral/25 -rotate-12' },
    { m: 'Scallop', c: 'top-24 right-[6%] w-20 text-carly-300/35 rotate-6' },
    { m: 'Conch', c: 'bottom-16 left-[8%] w-24 text-shell/20 rotate-3' },
    { m: 'SandDollar', c: 'bottom-24 right-[12%] w-16 text-sun/40 -rotate-6' },
  ],
  b: [
    { m: 'Nautilus', c: 'top-16 right-[5%] w-24 text-carly-300/30 rotate-12' },
    { m: 'CoralSprig', c: 'bottom-10 left-[6%] w-16 text-coral/25' },
    { m: 'Scallop', c: 'top-1/3 left-[3%] w-14 text-shell/20 -rotate-12' },
    { m: 'Starfish', c: 'bottom-20 right-[9%] w-14 text-pink/20 rotate-12' },
  ],
  c: [
    { m: 'Surfboard', c: 'top-12 left-[7%] w-14 text-carly-400/30 -rotate-12' },
    { m: 'SandDollar', c: 'top-20 right-[8%] w-20 text-shell/20 rotate-6' },
    { m: 'Conch', c: 'bottom-14 right-[5%] w-20 text-coral/25 -rotate-6' },
    { m: 'Bubbles', c: 'bottom-24 left-[10%] w-16 text-carly-300/30' },
  ],
}

export default function ScatterDecor({ variant = 'a', className = '' }) {
  const items = LAYOUTS[variant] || LAYOUTS.a
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none hidden sm:block ${className}`} aria-hidden="true">
      {items.map((it, i) => {
        const M = MOTIFS[it.m]
        return <M key={i} className={`absolute ${it.c}`} />
      })}
    </div>
  )
}

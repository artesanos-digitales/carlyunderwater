import { useEffect, useState } from 'react'

export default function DepthIndicator() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight
      setPct(Math.min(Math.max(window.scrollY / docH, 0), 1))
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const depth = Math.round(pct * 100)

  return (
    <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center pointer-events-none">
      <div className="font-script text-base text-carly-500 rotate-90 mb-8 tracking-wide">profundidad</div>
      <div className="h-48 w-0.5 bg-carly-200 relative rounded-full">
        <div
          className="absolute left-0 w-full bg-carly-500 transition-all duration-100 rounded-full"
          style={{ height: `${pct * 100}%` }}
        />
        <div
          className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-carly-500 ring-4 ring-carly-100 transition-all duration-100"
          style={{ top: `${pct * 100}%` }}
        />
      </div>
      <div className="font-display text-sm text-carly-600 mt-4 w-12 text-center font-semibold">
        -{depth} m
      </div>
    </div>
  )
}

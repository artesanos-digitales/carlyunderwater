export default function ExperienceCard({ image, level, levelColor, price, title, subtitle, description, includes, extra, offset, onReserve }) {
  return (
    <div className={`group relative flex flex-col h-auto lg:h-[500px] rounded-blob overflow-hidden bg-white shadow-sticker hover:shadow-sticker-lg lg:hover:-translate-y-1 transition-all duration-300 ring-1 ring-carly-100 ${offset ? 'lg:-translate-y-6' : ''}`}>
      {/* Photo (porthole top) */}
      <div className="relative h-44 sm:h-52 shrink-0 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 lg:group-hover:scale-110"
        />
        <div className="absolute inset-x-0 top-0 p-3 flex justify-between items-start">
          <span className={`px-3 py-1 rounded-full text-[11px] font-display font-semibold text-white shadow-sm ${levelColor}`}>{level}</span>
          <span className="px-3 py-1 rounded-full text-[11px] font-display font-bold text-carly-700 bg-white/90 shadow-sm">{price}</span>
        </div>
      </div>

      {/* Body */}
      <div className="relative flex-1 flex flex-col p-4 sm:p-5">
        <h4 className="font-display font-semibold text-lg sm:text-xl text-ink leading-snug">{title}</h4>
        {subtitle && <p className="text-sm text-carly-500 font-semibold -mt-0.5 mb-1">{subtitle}</p>}
        <p className="text-sm text-ink/70 leading-relaxed lg:line-clamp-3 mt-1">{description}</p>

        {/* Qué incluye — inline en móvil/tablet (en desktop se ve en el panel hover) */}
        <div className="lg:hidden mt-4">
          <span className="kicker text-lg">¿Qué incluye?</span>
          <ul className="mt-1.5 space-y-1.5">
            {includes?.map((item, i) => (
              <li key={i} className="text-[13px] text-ink/75 flex items-start gap-2 leading-snug">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-carly-500 shrink-0 mt-0.5"><path d="M20 6 9 17l-5-5" /></svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => onReserve(title, price, subtitle)}
          className="mt-5 lg:mt-auto w-full py-3 rounded-full font-display font-semibold text-sm text-white bg-carly-500 hover:bg-carly-600 transition-colors flex justify-center items-center gap-2"
        >
          Reservar
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Hover: full detail panel slides up — solo desktop (hay cursor/hover) */}
      <div className="absolute inset-0 bg-white/97 backdrop-blur-sm p-4 sm:p-5 hidden lg:flex flex-col opacity-0 translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-display font-semibold text-base text-ink">{title}</h4>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-display font-bold text-white bg-coral">{price}</span>
        </div>
        <span className="kicker text-base mb-1">¿Qué incluye?</span>
        <ul className="space-y-1 overflow-y-auto hide-scrollbar flex-1 pr-1">
          {includes?.map((item, i) => (
            <li key={i} className="text-[12px] text-ink/75 flex items-start gap-2 leading-snug">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-carly-500 shrink-0 mt-0.5"><path d="M20 6 9 17l-5-5" /></svg>
              {item}
            </li>
          ))}
        </ul>
        {extra && <p className="text-[11px] text-ink/50 italic border-t border-carly-100 pt-2 mt-2 line-clamp-3">{extra}</p>}
        <button
          onClick={() => onReserve(title, price, subtitle)}
          className="mt-2 w-full py-2.5 rounded-full font-display font-semibold text-sm text-white bg-coral hover:bg-coral-deep transition-colors"
        >
          Reservar esta experiencia
        </button>
      </div>
    </div>
  )
}

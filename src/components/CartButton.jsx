import { useCart } from '../context/cart-core'

export default function CartButton() {
  const { count, setOpen } = useCart()
  if (count === 0) return null

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Ver carrito, ${count} artículos`}
      className="fixed bottom-5 right-5 z-[90] inline-flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full font-display font-semibold text-sm text-white bg-carly-500 hover:bg-carly-600 shadow-sticker-lg hover:-translate-y-0.5 transition-all"
    >
      <span className="relative">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>
        <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-coral text-white text-[11px] font-bold grid place-items-center">{count}</span>
      </span>
      Ver carrito
    </button>
  )
}

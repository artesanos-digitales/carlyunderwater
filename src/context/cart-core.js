import { createContext, useContext } from 'react'

export const CartCtx = createContext(null)

export function useCart() {
  const ctx = useContext(CartCtx)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}

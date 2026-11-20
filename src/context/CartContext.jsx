import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartCtx } from './cart-core'

const KEY = 'carly-cart-v1'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '[]')
      return Array.isArray(raw) ? raw : []
    } catch {
      return []
    }
  })
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* modo privado */ }
  }, [items])

  const add = useCallback((p) => {
    setItems((prev) => {
      const idx = prev.findIndex((x) => x.name === p.name)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx], qty: Math.min(20, next[idx].qty + 1) }
        return next
      }
      return [...prev, { name: p.name, image: p.images?.[0] || '', category: p.category, qty: 1 }]
    })
  }, [])

  const setQty = useCallback((name, qty) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((x) => x.name !== name)
        : prev.map((x) => (x.name === name ? { ...x, qty: Math.min(20, qty) } : x))
    )
  }, [])

  const remove = useCallback((name) => setItems((prev) => prev.filter((x) => x.name !== name)), [])
  const clear = useCallback(() => setItems([]), [])

  const count = useMemo(() => items.reduce((n, x) => n + x.qty, 0), [items])

  const value = useMemo(
    () => ({ items, count, add, setQty, remove, clear, open, setOpen }),
    [items, count, add, setQty, remove, clear, open]
  )

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

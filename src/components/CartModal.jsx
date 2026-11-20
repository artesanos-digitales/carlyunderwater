import { useEffect, useState } from 'react'
import { useCart } from '../context/cart-core'

const WA_PHONE = '522281773148'

const inputCls =
  'w-full bg-carly-50 border border-carly-100 rounded-xl px-3.5 py-2.5 text-ink focus:outline-none focus:border-carly-400 focus:ring-2 focus:ring-carly-200 transition-colors text-sm placeholder:text-ink/40'

const emptyForm = {
  nombre: '', telefono: '', correo: '',
  calle: '', colonia: '', ciudad: '', cp: '',
  altura: '', busto: '', cintura: '', cadera: '',
  notas: '',
}

export default function CartModal() {
  const { items, count, setQty, remove, clear, open, setOpen } = useCart()
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [open])

  if (!open) return null

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (items.length === 0) return

    const lineas = items.map((it) => `• ${it.name} ×${it.qty}`).join('\n')

    const envio = [
      form.calle && `Dirección: ${form.calle}`,
      form.colonia && `Colonia: ${form.colonia}`,
      form.ciudad && `Ciudad/Estado: ${form.ciudad}`,
      form.cp && `C.P.: ${form.cp}`,
    ].filter(Boolean).join('\n')

    const tallas = [
      form.altura && `Altura: ${form.altura}`,
      form.busto && `Busto: ${form.busto}`,
      form.cintura && `Cintura: ${form.cintura}`,
      form.cadera && `Cadera: ${form.cadera}`,
    ].filter(Boolean).join('\n')

    const mensaje = [
      '¡Hola Carly! 🐚 Quiero hacer un pedido de la tienda:',
      '',
      lineas,
      '',
      `Total de artículos: ${count}`,
      '(Precio por confirmar)',
      '',
      '*Datos de contacto:*',
      `• Nombre: ${form.nombre}`,
      `• Teléfono: ${form.telefono}`,
      `• Correo: ${form.correo}`,
      envio ? `\n*Datos de envío:*\n${envio}` : '',
      tallas ? `\n*Tallas:*\n${tallas}` : '',
      form.notas ? `\n*Notas:* ${form.notas}` : '',
    ].filter((l) => l !== null && l !== undefined).join('\n')

    window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(mensaje)}`, '_blank')
    setOpen(false)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-carly-navy/60 backdrop-blur-sm" onClick={() => setOpen(false)} />

      <div className="relative bg-white rounded-blob w-full max-w-4xl ring-1 ring-carly-100 shadow-sticker-lg max-h-[92vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-carly-100 shrink-0">
          <div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-ink">Tu carrito</h3>
            <p className="text-ink/55 text-xs sm:text-sm">{count === 1 ? '1 artículo' : `${count} artículos`}</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Cerrar"
            className="w-9 h-9 shrink-0 rounded-full bg-carly-50 flex items-center justify-center text-ink/50 hover:bg-carly-100 hover:text-ink transition-all"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-0 overflow-y-auto">
          {/* Desglose */}
          <div className="p-5 sm:p-7 lg:border-r border-carly-100">
            <span className="kicker text-base">Desglose</span>

            {items.length === 0 ? (
              <p className="text-ink/55 text-sm mt-4">Tu carrito está vacío. Agrega tus trajes o diademas favoritos.</p>
            ) : (
              <>
                <ul className="mt-3 space-y-3">
                  {items.map((it) => (
                    <li key={it.name} className="flex items-center gap-3">
                      <div className="w-14 h-16 shrink-0 rounded-xl overflow-hidden bg-carly-50 ring-1 ring-carly-100">
                        {it.image && <img src={it.image} alt={it.name} className="w-full h-full object-cover" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-display font-semibold text-sm text-ink truncate">{it.name}</p>
                        <span className="text-[11px] text-carly-500 font-semibold capitalize">{it.category}</span>
                      </div>
                      {/* Qty stepper */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button type="button" aria-label="Quitar uno" onClick={() => setQty(it.name, it.qty - 1)}
                          className="w-7 h-7 rounded-full bg-carly-50 ring-1 ring-carly-100 text-ink/70 grid place-items-center hover:bg-carly-100">−</button>
                        <span className="w-5 text-center text-sm font-semibold text-ink tabular-nums">{it.qty}</span>
                        <button type="button" aria-label="Agregar uno" onClick={() => setQty(it.name, it.qty + 1)}
                          className="w-7 h-7 rounded-full bg-carly-50 ring-1 ring-carly-100 text-ink/70 grid place-items-center hover:bg-carly-100">+</button>
                      </div>
                      <button type="button" aria-label={`Eliminar ${it.name}`} onClick={() => remove(it.name)}
                        className="w-7 h-7 shrink-0 rounded-full text-ink/35 hover:text-coral-deep hover:bg-coral-soft/40 grid place-items-center transition-colors">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-carly-100">
                  <span className="text-ink/60 text-sm">Total</span>
                  <span className="font-display font-bold text-ink">{count} {count === 1 ? 'artículo' : 'artículos'}</span>
                </div>
                <p className="text-ink/45 text-[11px] mt-1">El precio final lo confirmamos contigo por WhatsApp.</p>
                <button type="button" onClick={clear} className="text-ink/45 text-xs mt-3 hover:text-coral-deep transition-colors underline">
                  Vaciar carrito
                </button>
              </>
            )}
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="p-5 sm:p-7 bg-foam/60">
            <span className="kicker text-base">Tus datos</span>

            <div className="mt-3 space-y-3">
              <div>
                <label className="block text-xs text-ink/60 mb-1">Nombre completo *</label>
                <input type="text" required value={form.nombre} onChange={set('nombre')} className={inputCls} placeholder="Ej. María García López" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-ink/60 mb-1">Teléfono *</label>
                  <input type="tel" required value={form.telefono} onChange={set('telefono')} className={inputCls} placeholder="2281234567" />
                </div>
                <div>
                  <label className="block text-xs text-ink/60 mb-1">Correo *</label>
                  <input type="email" required value={form.correo} onChange={set('correo')} className={inputCls} placeholder="maria@email.com" />
                </div>
              </div>

              <p className="kicker text-sm pt-1">Datos de envío</p>
              <div>
                <label className="block text-xs text-ink/60 mb-1">Calle y número</label>
                <input type="text" value={form.calle} onChange={set('calle')} className={inputCls} placeholder="Av. del Mar 123" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-ink/60 mb-1">Colonia</label>
                  <input type="text" value={form.colonia} onChange={set('colonia')} className={inputCls} placeholder="Centro" />
                </div>
                <div>
                  <label className="block text-xs text-ink/60 mb-1">C.P.</label>
                  <input type="text" inputMode="numeric" value={form.cp} onChange={set('cp')} className={inputCls} placeholder="91700" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-ink/60 mb-1">Ciudad / Estado</label>
                <input type="text" value={form.ciudad} onChange={set('ciudad')} className={inputCls} placeholder="Veracruz, Ver." />
              </div>

              <p className="kicker text-sm pt-1">Tallas (para tu traje)</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-ink/60 mb-1">Altura</label>
                  <input type="text" value={form.altura} onChange={set('altura')} className={inputCls} placeholder="1.65 m" />
                </div>
                <div>
                  <label className="block text-xs text-ink/60 mb-1">Busto</label>
                  <input type="text" value={form.busto} onChange={set('busto')} className={inputCls} placeholder="90 cm" />
                </div>
                <div>
                  <label className="block text-xs text-ink/60 mb-1">Cintura</label>
                  <input type="text" value={form.cintura} onChange={set('cintura')} className={inputCls} placeholder="70 cm" />
                </div>
                <div>
                  <label className="block text-xs text-ink/60 mb-1">Cadera</label>
                  <input type="text" value={form.cadera} onChange={set('cadera')} className={inputCls} placeholder="95 cm" />
                </div>
              </div>

              <div>
                <label className="block text-xs text-ink/60 mb-1">Notas adicionales</label>
                <textarea rows="2" value={form.notas} onChange={set('notas')} className={inputCls} placeholder="Color preferido, fecha, etc." />
              </div>
            </div>

            <button
              type="submit"
              disabled={items.length === 0}
              className="w-full mt-4 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-display font-semibold text-white bg-coral rounded-full shadow-sticker hover:bg-coral-deep hover:-translate-y-0.5 transition-all disabled:opacity-40 disabled:pointer-events-none"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              Finalizar pedido por WhatsApp
            </button>
            <p className="text-center text-ink/45 text-[11px] mt-3">Al finalizar te enviamos a WhatsApp con tu pedido y datos listos.</p>
          </form>
        </div>
      </div>
    </div>
  )
}

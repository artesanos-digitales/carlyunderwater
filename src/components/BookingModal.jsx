import { useState, useEffect } from 'react'

const getToday = () => {
  const today = new Date()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${today.getFullYear()}-${month}-${day}`
}

export default function BookingModal({ isOpen, onClose, serviceName, serviceSubtitle, servicePrice }) {
  const [formData, setFormData] = useState({
    nombre: '',
    edad: '',
    celular: '',
    correo: '',
    fecha: ''
  })

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  const today = getToday()
  const totalAmount = Number.parseInt(String(servicePrice).replace(/[^0-9]/g, ''), 10) || 0
  const depositAmount = Math.round(totalAmount * 0.25)
  const balanceAmount = totalAmount - depositAmount
  const formatCurrency = (amount) => `$${new Intl.NumberFormat('es-MX').format(amount)} MXN`

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const mensaje = `Carly, por favor comparteme los datos bancarios para apartar mi buceo

*Servicio:* ${serviceName}
${serviceSubtitle ? `*Modalidad:* ${serviceSubtitle}\n` : ''}*Precio total:* ${formatCurrency(totalAmount)}
*Anticipo (25%):* ${formatCurrency(depositAmount)}
*Saldo pendiente:* ${formatCurrency(balanceAmount)}

*Datos del cliente:*
• Nombre: ${formData.nombre}
• Edad: ${formData.edad}
• Celular: ${formData.celular}
• Correo: ${formData.correo}
• Fecha deseada: ${formData.fecha}`
    
    const whatsappUrl = `https://wa.me/522281773148?text=${encodeURIComponent(mensaje)}`
    window.open(whatsappUrl, '_blank')
    onClose()
  }

  const inputCls = "w-full bg-carly-50 border border-carly-100 rounded-xl px-4 py-3 text-ink focus:outline-none focus:border-carly-400 focus:ring-2 focus:ring-carly-200 transition-colors text-sm sm:text-base placeholder:text-ink/40"

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-carly-navy/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-blob p-6 sm:p-8 md:p-10 max-w-lg w-full ring-1 ring-carly-100 shadow-sticker-lg max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 rounded-full bg-carly-50 flex items-center justify-center text-ink/50 hover:bg-carly-100 hover:text-ink transition-all"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
          </svg>
        </button>

        {/* Header */}
        <div className="text-center mb-6 sm:mb-7">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-carly-100 flex items-center justify-center">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-carly-500">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <h3 className="font-display font-semibold text-2xl text-ink mb-1">Reserva tu experiencia</h3>
          <p className="text-ink/60 text-sm sm:text-base">{serviceName}</p>
          {serviceSubtitle && (
            <p className="text-carly-500 text-xs sm:text-sm font-semibold tracking-wide mt-1">{serviceSubtitle}</p>
          )}
          <p className="font-display text-carly-600 text-xl font-bold mt-2">{formatCurrency(totalAmount)}</p>
        </div>

        {/* Info box */}
        <div className="bg-carly-50 ring-1 ring-carly-200 rounded-2xl p-4 mb-5">
          <p className="font-display text-carly-600 font-semibold text-sm sm:text-base text-center mb-3">Aparta tu lugar con el 25%</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
            <span className="text-ink/55">Precio total</span>
            <span className="text-right text-ink font-semibold">{formatCurrency(totalAmount)}</span>
            <span className="text-ink/55">Anticipo (25%)</span>
            <span className="text-right text-coral font-bold">{formatCurrency(depositAmount)}</span>
            <span className="text-ink/55">Saldo pendiente</span>
            <span className="text-right text-ink font-semibold">{formatCurrency(balanceAmount)}</span>
          </div>
          <p className="text-ink/60 text-[11px] sm:text-xs leading-relaxed mt-3 pt-3 border-t border-carly-200">
            El anticipo no es reembolsable. Solo puedes cambiar la fecha avisando con al menos 48 horas de anticipación al buceo.
          </p>
          <p className="text-ink/50 text-[11px] sm:text-xs leading-relaxed mt-2">
            El anticipo se realiza por transferencia; te compartiré los datos por WhatsApp y juntos revisamos las fechas disponibles.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-ink/60 mb-1.5">Nombre completo *</label>
            <input type="text" required value={formData.nombre} onChange={(e) => setFormData({...formData, nombre: e.target.value})} className={inputCls} placeholder="Ej. María García López" />
          </div>
          <div>
            <label className="block text-sm text-ink/60 mb-1.5">Fecha deseada (se revisa disponibilidad) *</label>
            <input type="date" required min={today} value={formData.fecha} onChange={(e) => setFormData({...formData, fecha: e.target.value})} className={inputCls} />
          </div>
          <div>
            <label className="block text-sm text-ink/60 mb-1.5">Edad *</label>
            <input type="number" required min="10" max="99" value={formData.edad} onChange={(e) => setFormData({...formData, edad: e.target.value})} className={inputCls} placeholder="Ej. 28" />
          </div>
          <div>
            <label className="block text-sm text-ink/60 mb-1.5">Celular *</label>
            <input type="tel" required value={formData.celular} onChange={(e) => setFormData({...formData, celular: e.target.value})} className={inputCls} placeholder="Ej. 2281234567" />
          </div>
          <div>
            <label className="block text-sm text-ink/60 mb-1.5">Correo electrónico *</label>
            <input type="email" required value={formData.correo} onChange={(e) => setFormData({...formData, correo: e.target.value})} className={inputCls} placeholder="Ej. maria@email.com" />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-base sm:text-lg font-display font-semibold text-white bg-coral rounded-full shadow-sticker hover:bg-coral-deep hover:-translate-y-0.5 transition-all mt-2"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Reservar por WhatsApp
          </button>
        </form>

        <p className="text-center text-ink/45 text-xs sm:text-sm mt-5">
          Al confirmar, serás redirigido a WhatsApp para completar tu reserva.
        </p>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'

export default function Pie() {
  const [correo, setCorreo] = useState('')
  const [estado, setEstado] = useState<'' | 'enviando' | 'listo' | 'error'>('')

  async function suscribir(e: React.FormEvent) {
    e.preventDefault()
    if (estado === 'enviando' || correo.trim().length < 3) return
    setEstado('enviando')
    try {
      const r = await fetch('/api/espera', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contacto: correo.trim() }),
      })
      setEstado(r.ok ? 'listo' : 'error')
      if (r.ok) setCorreo('')
    } catch {
      setEstado('error')
    }
  }

  const link = 'tracked text-ash hover:text-bone transition-colors duration-300'

  return (
    <footer className="border-t border-line pt-20 md:pt-28 overflow-hidden">
      <div className="px-6 text-center max-w-3xl mx-auto">
        <h2 className="titular text-3xl md:text-5xl">
          No todos pueden tener una limitada.
        </h2>
        <p className="mt-5 text-ash text-xs md:text-sm uppercase tracking-wider leading-relaxed max-w-md mx-auto">
          Entra a la lista y entérate del próximo drop antes que el resto.
        </p>

        {estado === 'listo' ? (
          <p className="mt-10 text-sm">Listo. Te avisamos antes que a nadie.</p>
        ) : (
          <form onSubmit={suscribir} className="mt-10 flex max-w-md mx-auto border border-line">
            <input
              value={correo}
              onChange={e => setCorreo(e.target.value)}
              placeholder="Tu correo o WhatsApp"
              className="flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-ash"
            />
            <button type="submit" className="px-6 bg-bone text-noir tracked shrink-0">
              {estado === 'enviando' ? '...' : 'Entrar'}
            </button>
          </form>
        )}
        {estado === 'error' && <p className="mt-4 text-ash text-xs">No se pudo. Intenta de nuevo.</p>}
      </div>

      <div className="mt-20 px-6 flex flex-wrap justify-center gap-x-7 gap-y-3">
        <span className="tracked text-ash">Envio gratis Quito y Riobamba</span>
        <span className="tracked text-ash">$6 resto del pais</span>
        <span className="tracked text-ash">Pago por transferencia</span>
      </div>

      <div className="mt-6 px-6 flex justify-center gap-7">
        <a href="https://instagram.com/civis_brand_" target="_blank" rel="noopener noreferrer" className={link}>Instagram</a>
        <a href="https://tiktok.com/@civisbrand_" target="_blank" rel="noopener noreferrer" className={link}>TikTok</a>
        <a href="https://wa.me/593939411416" target="_blank" rel="noopener noreferrer" className={link}>WhatsApp</a>
      </div>

      <div className="mt-14 px-3 md:px-6">
        <img src="/civis-wordmark-negro.svg" alt="cIvIs brAnd" width={2093} height={649} className="w-full h-auto block" />
      </div>

      <p className="pb-8 text-center tracked text-ash">Quito · Ecuador</p>
    </footer>
  )
}

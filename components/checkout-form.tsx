'use client'

import { motion } from 'motion/react'
import { useState } from 'react'

const EASE = [0.16, 1, 0.3, 1] as const

type Cfg = { whatsapp: string; banco: string; cuenta_titular: string; cuenta_numero: string; cuenta_tipo: string }

export default function CheckoutForm({
  varianteId, talla, precioCent, dropTitulo, ciudadesGratis, envioNacionalCent, cfg,
}: {
  varianteId: number
  talla: string
  precioCent: number
  dropTitulo: string
  ciudadesGratis: string[]
  envioNacionalCent: number
  cfg: Cfg
}) {
  const [f, setF] = useState({ nombre: '', contacto: '', ciudad: '', direccion: '' })
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
  const [hecho, setHecho] = useState<any>(null)

  const telLimpio = f.contacto.replace(/\D/g, '')
  const telOk = telLimpio.length >= 9 && telLimpio.length <= 13
  const telMal = f.contacto.length > 0 && !telOk

  const esGratis = ciudadesGratis.some(c => c.toLowerCase() === f.ciudad.trim().toLowerCase())
  const envio = f.ciudad.trim() ? (esGratis ? 0 : envioNacionalCent) : 0
  const total = precioCent + envio
  const listo = f.nombre.trim().length > 2 && telOk && f.ciudad.trim().length > 0

  async function enviar() {
    if (!listo || cargando) return
    setCargando(true)
    setError('')
    try {
      const r = await fetch('/api/pedido', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ varianteId, ...f, contacto: telLimpio }),
      })
      let data: any = null
      try { data = await r.json() } catch {}
      if (!r.ok || !data) {
        setError(data?.error === 'agotado' ? 'Esa talla se acaba de agotar.' : 'Algo fallo. Intenta de nuevo.')
        return
      }
      setHecho(data)
    } catch {
      setError('Sin conexion. Intenta de nuevo.')
    } finally {
      setCargando(false)
    }
  }

  const campo = 'w-full bg-transparent border-b border-line focus:border-bone outline-none py-3 text-sm transition-colors duration-500 placeholder:text-ash'

  if (hecho) {
    const num = hecho.numero ?? hecho.pedidoId
    const envioHecho = hecho.envioCent ?? 0
    const subtotal = (hecho.totalCent ?? total) - envioHecho

    const lineaEnvio =
      envioHecho === 0
        ? 'Envio: gratis (' + f.ciudad.trim() + ')'
        : 'Envio a ' + f.ciudad.trim() + ': $' + (envioHecho / 100).toFixed(2)

    const mensaje =
      'Hola! Soy *' + f.nombre.trim() + '*' + '\n' +
      'Pedido *#' + num + '* - ' + dropTitulo + '\n' +
      'Talla: ' + talla + '\n' +
      'Ciudad: ' + f.ciudad.trim() + '\n' +
      (f.direccion.trim() ? 'Direccion: ' + f.direccion.trim() + '\n' : '') +
      '\n' +
      'Camiseta: $' + (subtotal / 100).toFixed(2) + '\n' +
      lineaEnvio + '\n' +
      '*Total a transferir: $' + ((hecho.totalCent ?? total) / 100).toFixed(2) + '*' + '\n' +
      '\n' +
      cfg.banco + ' - ' + cfg.cuenta_tipo + '\n' +
      'Cuenta: ' + cfg.cuenta_numero + '\n' +
      'A nombre de: ' + cfg.cuenta_titular + '\n' +
      '\n' +
      'Te envio el comprobante apenas haga la transferencia.'

    const waUrl = 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent(mensaje)

    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE }} className="px-6 py-20 md:py-28 max-w-lg mx-auto">
        <p className="tracked text-ash">Pedido #{num}</p>
        <h1 className="display text-4xl md:text-5xl mt-5">
          Tu talla {talla} <em className="italic">esta apartada.</em>
        </h1>
        <p className="mt-6 text-ash text-sm leading-relaxed">
          Tienes 24 horas para transferir y enviarme el comprobante. Despues la unidad vuelve a estar disponible.
        </p>

        <div className="mt-14 border-t border-line pt-8 space-y-3 text-sm">
          <div className="flex justify-between"><span className="text-ash">Camiseta</span><span className="tabular-nums">${(subtotal / 100).toFixed(2)}</span></div>
          <div className="flex justify-between"><span className="text-ash">Envio</span><span className="tabular-nums">{envioHecho === 0 ? 'Gratis' : '$' + (envioHecho / 100).toFixed(2)}</span></div>
          <div className="flex justify-between items-baseline pt-5 border-t border-line">
            <span className="tracked text-ash">Total</span>
            <span className="display text-3xl tabular-nums">${((hecho.totalCent ?? total) / 100).toFixed(2)}</span>
          </div>
        </div>

        <div className="mt-12 bg-humo p-7">
          <p className="tracked text-ash">Transferencia</p>
          <div className="mt-4 text-sm space-y-1">
            <p>{cfg.banco} · {cfg.cuenta_tipo}</p>
            <p className="tabular-nums">{cfg.cuenta_numero}</p>
            <p className="text-ash">{cfg.cuenta_titular}</p>
          </div>
        </div>

        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="block text-center mt-10 py-5 bg-bone text-noir tracked hover:bg-ash transition-colors duration-500">
          Enviar comprobante
        </a>
        <p className="mt-6 text-ash text-xs leading-relaxed">
          El boton abre WhatsApp con todos tus datos ya escritos. Envia ese mensaje y mandame la foto del comprobante ahi mismo.
        </p>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE }} className="px-6 py-20 md:py-28 max-w-lg mx-auto">
      <p className="tracked text-ash">{dropTitulo} · Talla {talla}</p>
      <h1 className="display text-4xl md:text-5xl mt-5">Tus datos</h1>

      <div className="mt-14 space-y-9">
        <input value={f.nombre} onChange={e => setF({ ...f, nombre: e.target.value })} placeholder="Nombre y apellido" className={campo} />
        <div>
          <input value={f.contacto} onChange={e => setF({ ...f, contacto: e.target.value })} inputMode="tel" type="tel" placeholder="Numero de telefono" className={campo} />
          {telMal && <p className="text-ash text-xs mt-2">Escribe tu numero completo, ej. 0939411416</p>}
        </div>
        <input value={f.ciudad} onChange={e => setF({ ...f, ciudad: e.target.value })} placeholder="Ciudad" className={campo} />
        <input value={f.direccion} onChange={e => setF({ ...f, direccion: e.target.value })} placeholder="Direccion (si es envio)" className={campo} />
      </div>

      <div className="mt-16 border-t border-line pt-8 space-y-3 text-sm">
        <div className="flex justify-between"><span className="text-ash">Camiseta</span><span className="tabular-nums">${(precioCent / 100).toFixed(2)}</span></div>
        <div className="flex justify-between"><span className="text-ash">Envio</span><span className="tabular-nums">{f.ciudad.trim().length === 0 ? '—' : envio === 0 ? 'Gratis' : '$' + (envio / 100).toFixed(2)}</span></div>
        <div className="flex justify-between items-baseline pt-5 border-t border-line">
          <span className="tracked text-ash">Total</span>
          <span className="display text-3xl tabular-nums">${(total / 100).toFixed(2)}</span>
        </div>
      </div>

      {error && <p className="text-ash text-xs mt-6">{error}</p>}

      <button
        onClick={enviar}
        disabled={!listo || cargando}
        className={'w-full mt-12 py-5 tracked transition-colors duration-500 ' + (listo ? 'bg-bone text-noir hover:bg-ash' : 'border border-line text-line')}
      >
        {cargando ? 'Reservando' : 'Reservar mi talla'}
      </button>
      <p className="mt-6 text-ash text-xs leading-relaxed">
        Al reservar apartamos tu unidad. El pago es por transferencia y coordinamos por WhatsApp al numero que dejaste.
      </p>
    </motion.div>
  )
}

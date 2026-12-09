'use client'

import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import Encabezado from '@/components/encabezado'
import Pie from '@/components/pie'

const EASE = [0.16, 1, 0.3, 1] as const

type Variante = { id: number; talla: string; stock: number }

function Contador({ vendidas, total }: { vendidas: number; total: number }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let i = 0
    const paso = Math.max(1, Math.ceil(vendidas / 25))
    const t = setInterval(() => {
      i += paso
      if (i >= vendidas) { setN(vendidas); clearInterval(t) } else setN(i)
    }, 40)
    return () => clearInterval(t)
  }, [vendidas])
  return (
    <span className="tabular-nums">{String(n).padStart(2, '0')}<span className="text-ash"> / {total}</span></span>
  )
}

function Fila({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  const [abierto, setAbierto] = useState(false)
  return (
    <div className="border-b border-line">
      <button
        onClick={() => setAbierto(!abierto)}
        className="w-full py-4 flex items-center justify-between text-left"
      >
        <span className="text-sm">{titulo}</span>
        <span className="text-ash text-lg leading-none select-none">{abierto ? '−' : '+'}</span>
      </button>
      {abierto && <div className="pb-5 text-ash text-xs leading-relaxed space-y-1">{children}</div>}
    </div>
  )
}

export default function DropActivo({
  numero, nombre, precioCent, unidades, fotos, variantes, specs, envioTexto,
}: {
  numero: string
  nombre: string | null
  precioCent: number
  unidades: number
  fotos: { url: string }[]
  variantes: Variante[]
  specs: string[]
  envioTexto: string
}) {
  const [talla, setTalla] = useState<Variante | null>(null)
  const [foto, setFoto] = useState(0)

  const disponibles = variantes.reduce((a, v) => a + v.stock, 0)
  const vendidas = unidades - disponibles
  const agotado = disponibles === 0
  const titulo = nombre ?? 'Drop ' + numero
  const precio = '$' + (precioCent / 100).toFixed(2)

  const mover = (d: number) => setFoto(f => (f + d + fotos.length) % fotos.length)

  return (
    <>
      <Encabezado estado={agotado ? 'Agotado' : 'Drop ' + numero} />

      <main className="px-5 md:px-8 pt-10 pb-24">
        <div className="lg:grid lg:grid-cols-[300px_1fr_240px] lg:gap-10 lg:items-start">

          {/* ---------- izquierda: ficha ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE }}
            className="lg:sticky lg:top-24"
          >
            <h1 className="titular text-xl md:text-2xl">{titulo}</h1>
            <p className="mt-2 text-lg">{precio}</p>

            <p className="mt-6 text-3xl tracking-tight">
              <Contador vendidas={vendidas} total={unidades} />
            </p>
            <p className="tracked text-ash mt-1">{agotado ? 'Agotado' : 'Vendidas'}</p>

            <div className="mt-10 border-t border-line">
              <Fila titulo="Detalles del producto">
                {specs.length > 0
                  ? specs.map((s, i) => <p key={i}>+ {s}</p>)
                  : <p>+ Algodon pesado, serigrafia, corte boxy.</p>}
              </Fila>
              <Fila titulo="Guia de tallas">
                <p>El corte es boxy. Si dudas entre dos tallas, la menor te queda bien.</p>
                <p>Este drop va de S a L.</p>
              </Fila>
              <Fila titulo="Envios y pagos">
                <p>{envioTexto}</p>
              </Fila>
            </div>
          </motion.div>

          {/* ---------- centro: foto ---------- */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
            className="mt-10 lg:mt-0"
          >
            <div className="relative bg-[#f4f4f4] overflow-hidden">
              {fotos.map((f, i) => (
                <img
                  key={f.url}
                  src={f.url}
                  alt=""
                  className={'w-full h-auto block transition-opacity duration-700 ' + (i === foto ? '' : 'hidden')}
                />
              ))}

              {fotos.length > 1 && (
                <>
                  <button onClick={() => mover(-1)} aria-label="Anterior" className="absolute left-0 inset-y-0 w-16 flex items-center justify-start pl-4 text-2xl text-bone/40 hover:text-bone transition-colors">‹</button>
                  <button onClick={() => mover(1)} aria-label="Siguiente" className="absolute right-0 inset-y-0 w-16 flex items-center justify-end pr-4 text-2xl text-bone/40 hover:text-bone transition-colors">›</button>
                </>
              )}
            </div>

            {fotos.length > 1 && (
              <div className="mt-4 flex justify-center gap-2">
                {fotos.map((f, i) => (
                  <button
                    key={f.url}
                    onClick={() => setFoto(i)}
                    aria-label={'Foto ' + (i + 1)}
                    className={'h-1 w-7 transition-colors duration-300 ' + (i === foto ? 'bg-bone' : 'bg-line')}
                  />
                ))}
              </div>
            )}
          </motion.div>

          {/* ---------- derecha: compra ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: EASE }}
            className="mt-12 lg:mt-0 lg:sticky lg:top-24"
          >
            {agotado ? (
              <p className="tracked text-ash">Agotado</p>
            ) : (
              <>
                <p className="tracked text-ash">Talla</p>
                <div className="mt-3 flex gap-2">
                  {variantes.map(v => {
                    const sin = v.stock === 0
                    const sel = talla?.id === v.id
                    const cls = sel
                      ? 'border-bone bg-bone text-noir'
                      : sin
                      ? 'border-line text-line line-through'
                      : 'border-line hover:border-bone'
                    return (
                      <button
                        key={v.id}
                        disabled={sin}
                        onClick={() => setTalla(v)}
                        className={'w-11 h-11 border text-sm transition-colors duration-300 ' + cls}
                      >
                        {v.talla}
                      </button>
                    )
                  })}
                </div>

                {talla && talla.stock <= 3 && (
                  <p className="text-ash text-xs mt-3">Quedan {talla.stock} en {talla.talla}.</p>
                )}

                <a
                  href={talla ? '/checkout?v=' + talla.id : undefined}
                  className={
                    'block text-center mt-6 py-4 px-4 tracked transition-colors duration-300 ' +
                    (talla ? 'bg-bone text-noir' : 'border border-line text-line pointer-events-none')
                  }
                >
                  {talla ? 'Reservar mi talla — ' + precio : 'Elige una talla'}
                </a>

                <p className="mt-5 text-ash text-xs leading-relaxed">{envioTexto}</p>
              </>
            )}
          </motion.div>
        </div>
      </main>

      <Pie />
    </>
  )
}

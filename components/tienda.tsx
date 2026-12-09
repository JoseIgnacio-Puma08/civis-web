'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Revelar, Foto, EASE } from '@/components/revelar'

type Variante = { id: number; talla: string; stock: number }

export type DatosTienda = {
  estado: string
  numero: string
  nombre: string
  precioCent: number
  unidades: number
  fotos: string[]
  variantes: Variante[]
  specs: string[]
  ciudadesGratis: string
  envioCent: number
  objetivoMs: number | null
  aviso: string | null
}

const PIES = ['Espalda', 'Frente', 'En calle', 'En calle']

const WA = 'https://wa.me/593939411416'
const IG = 'https://instagram.com/civis_brand_'
const TT = 'https://tiktok.com/@civisbrand_'

/* ============================ cabecera ============================ */

function Cabecera({ etiqueta }: { etiqueta: string }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const alScroll = () => setVisible(window.scrollY > window.innerHeight * 0.75)
    alScroll()
    window.addEventListener('scroll', alScroll, { passive: true })
    return () => window.removeEventListener('scroll', alScroll)
  }, [])

  return (
    <motion.header
      initial={false}
      animate={{ y: visible ? 0 : -72, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="fixed top-0 inset-x-0 z-50 bg-noir/80 backdrop-blur-xl border-b border-line"
    >
      <div className="h-16 px-5 md:px-10 flex items-center justify-between">
        <a href="#portada" className="w-20 md:w-24 shrink-0">
          <img src="/civis-wordmark-negro.svg" alt="cIvIs brAnd" width={2093} height={649} className="w-full h-auto block" />
        </a>
        <div className="flex items-center gap-6">
          <span className="tracked text-ash hidden sm:inline">{etiqueta}</span>
          <a href="#comprar" className="tracked border-b border-bone pb-0.5 hover:text-ash hover:border-ash transition-colors duration-500">
            Comprar
          </a>
        </div>
      </div>
    </motion.header>
  )
}

/* ============================ portada ============================ */

function Portada({ foto, numero, nombre }: { foto: string; numero: string; nombre: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const opacidad = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  return (
    <section id="portada" ref={ref} className="relative h-[100svh] overflow-hidden bg-bone">
      <motion.div style={{ y }} className="absolute inset-0 -bottom-[18%]">
        <motion.img
          src={foto}
          alt=""
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease: EASE }}
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/65" />

      <motion.div style={{ opacity: opacidad }} className="relative h-full flex flex-col items-center justify-center px-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1.1 }}
          className="tracked text-white/70"
        >
          Drop {numero}
        </motion.p>

        <motion.div
          initial={{ clipPath: 'inset(0 0 102% 0)' }}
          animate={{ clipPath: 'inset(0 0 -2% 0)' }}
          transition={{ duration: 1.6, delay: 0.5, ease: EASE }}
          className="mt-7 w-[78%] max-w-2xl"
        >
          <img src="/civis-wordmark.svg" alt="cIvIs brAnd" width={2093} height={649} className="w-full h-auto block" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.4, ease: EASE }}
          className="mt-8 display text-white text-2xl md:text-3xl italic"
        >
          {nombre}
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2 }}
        className="absolute bottom-9 inset-x-0 flex justify-center"
      >
        <span className="block w-px h-12 bg-white/45 origin-top animate-pulse" />
      </motion.div>
    </section>
  )
}

/* ============================ contador ============================ */

function Unidades({ vendidas, total }: { vendidas: number; total: number }) {
  const [n, setN] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const [visto, setVisto] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || visto) return
    const ob = new IntersectionObserver(e => { if (e[0].isIntersecting) setVisto(true) }, { threshold: 0.25 })
    ob.observe(el)
    // Red de seguridad: si el observador no dispara, mostramos el numero igual.
    const red = setTimeout(() => setVisto(true), 4000)
    return () => { ob.disconnect(); clearTimeout(red) }
  }, [visto])

  useEffect(() => {
    if (!visto) return
    let i = 0
    const paso = Math.max(1, Math.ceil(vendidas / 22))
    const t = setInterval(() => {
      i += paso
      if (i >= vendidas) { setN(vendidas); clearInterval(t) } else setN(i)
    }, 45)
    return () => clearInterval(t)
  }, [visto, vendidas])

  return (
    <span ref={ref} className="tabular-nums">
      {String(n).padStart(2, '0')}<span className="text-ash"> / {total}</span>
    </span>
  )
}

/* ============================ cuenta atras ============================ */

function CuentaAtras({ objetivoMs }: { objetivoMs: number }) {
  const [t, setT] = useState<{ d: string; h: string; m: string } | null>(null)
  const primera = useRef(true)

  useEffect(() => {
    let vivo = true
    const dos = (x: number) => String(Math.max(0, x)).padStart(2, '0')
    const calc = () => {
      if (!vivo) return
      const falta = objetivoMs - Date.now()
      if (falta <= 0) {
        setT({ d: '00', h: '00', m: '00' })
        if (!primera.current) { vivo = false; window.location.reload() }
        primera.current = false
        return
      }
      const min = Math.floor(falta / 60000)
      setT({ d: dos(Math.floor(min / 1440)), h: dos(Math.floor((min % 1440) / 60)), m: dos(min % 60) })
      primera.current = false
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => { vivo = false; clearInterval(id) }
  }, [objetivoMs])

  const bloque = (v: string, l: string) => (
    <div className="text-center">
      <p className="display text-5xl md:text-6xl tabular-nums">{v}</p>
      <p className="tracked text-ash mt-3">{l}</p>
    </div>
  )

  return (
    <div className="flex items-start justify-center gap-10 md:gap-14">
      {bloque(t ? t.d : '——', 'Dias')}
      {bloque(t ? t.h : '——', 'Horas')}
      {bloque(t ? t.m : '——', 'Min')}
    </div>
  )
}


/* ============================ carrusel ============================ */

function Carrusel({ fotos, pies }: { fotos: string[]; pies: string[] }) {
  const [i, setI] = useState(0)
  const mover = (d: number) => setI(x => (x + d + fotos.length) % fotos.length)

  return (
    <div>
      <div className="relative bg-humo overflow-hidden aspect-[4/5]">
        {fotos.map((f, k) => (
          <motion.img
            key={f}
            src={f}
            alt=""
            initial={false}
            animate={{ opacity: k === i ? 1 : 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ))}

        {fotos.length > 1 && (
          <>
            <button
              onClick={() => mover(-1)}
              aria-label="Foto anterior"
              className="absolute left-0 inset-y-0 w-20 flex items-center justify-start pl-5 text-3xl text-bone/35 hover:text-bone transition-colors duration-500"
            >
              ‹
            </button>
            <button
              onClick={() => mover(1)}
              aria-label="Foto siguiente"
              className="absolute right-0 inset-y-0 w-20 flex items-center justify-end pr-5 text-3xl text-bone/35 hover:text-bone transition-colors duration-500"
            >
              ›
            </button>
          </>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="tracked text-ash">{pies[i] ?? ''}</p>
        <div className="flex gap-2">
          {fotos.map((f, k) => (
            <button
              key={f}
              onClick={() => setI(k)}
              aria-label={'Foto ' + (k + 1)}
              className={'h-px w-8 transition-colors duration-500 ' + (k === i ? 'bg-bone' : 'bg-line')}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============================ acordeon ============================ */

function Pliegue({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  const [abierto, setAbierto] = useState(false)
  return (
    <div className="border-b border-line">
      <button onClick={() => setAbierto(!abierto)} className="w-full py-5 flex items-center justify-between text-left group">
        <span className="text-sm group-hover:text-ash transition-colors duration-500">{titulo}</span>
        <span className="text-ash text-base leading-none select-none">{abierto ? '—' : '+'}</span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: abierto ? 'auto' : 0, opacity: abierto ? 1 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="overflow-hidden"
      >
        <div className="pb-6 text-ash text-sm leading-relaxed space-y-1.5">{children}</div>
      </motion.div>
    </div>
  )
}

/* ============================ lista de espera ============================ */

function Espera() {
  const [v, setV] = useState('')
  const [estado, setEstado] = useState<'' | 'va' | 'listo' | 'mal'>('')

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    if (estado === 'va' || v.trim().length < 3) return
    setEstado('va')
    try {
      const r = await fetch('/api/espera', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contacto: v.trim() }),
      })
      setEstado(r.ok ? 'listo' : 'mal')
      if (r.ok) setV('')
    } catch { setEstado('mal') }
  }

  if (estado === 'listo') {
    return <p className="mt-10 text-sm text-center">Quedaste dentro. Te avisamos antes que al resto.</p>
  }

  return (
    <form onSubmit={enviar} className="mt-10 max-w-sm mx-auto">
      <div className="flex items-center border-b border-bone">
        <input
          value={v}
          onChange={e => setV(e.target.value)}
          placeholder="Correo o WhatsApp"
          className="flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-ash"
        />
        <button type="submit" className="tracked pl-4 hover:text-ash transition-colors duration-500">
          {estado === 'va' ? '···' : 'Entrar'}
        </button>
      </div>
      {estado === 'mal' && <p className="mt-3 text-ash text-xs">No se pudo. Intenta de nuevo.</p>}
    </form>
  )
}

/* ============================ tienda ============================ */

export default function Tienda(d: DatosTienda) {
  const [talla, setTalla] = useState<Variante | null>(null)

  const disponibles = d.variantes.reduce((a, v) => a + v.stock, 0)
  const vendidas = Math.max(0, d.unidades - disponibles)
  const agotado = d.estado === 'activo' && disponibles === 0
  const enVenta = d.estado === 'activo' && !agotado
  const precio = '$' + (d.precioCent / 100).toFixed(0)

  const etiqueta = agotado ? 'Agotado' : d.estado === 'activo' ? 'A la venta' : 'Proximamente'
  // Si el drop no tiene nombre propio, el titulo ya dice "Drop V": no lo repetimos arriba.
  const tieneNombre = (d.nombre ?? '').trim().toLowerCase() !== ('drop ' + d.numero).toLowerCase()
  const envio = '$' + (d.envioCent / 100).toFixed(0)

  const portada = d.fotos[2] ?? d.fotos[0] ?? '/drop5-4.webp'
  const resto = d.fotos.filter(f => f !== portada)
  const principal = resto[0] ?? portada

  return (
    <>
      <Cabecera etiqueta={etiqueta} />

      <Portada foto={portada} numero={d.numero} nombre={d.nombre} />

      {/* ---------- manifiesto ---------- */}
      <section className="px-6 py-28 md:py-40 max-w-3xl mx-auto text-center">
        <Revelar>
          <h2 className="display text-4xl md:text-6xl">
            La conocen muchos,<br /><em className="italic">la visten pocos.</em>
          </h2>
        </Revelar>
        <Revelar delay={0.18}>
          <p className="mt-10 text-ash text-sm md:text-base leading-relaxed max-w-md mx-auto">
            Veinticinco unidades por drop. Se serigrafían una vez, se numeran y no se repiten.
            Cuando se acaban, se acaban.
          </p>
        </Revelar>
      </section>

      {/* ---------- editorial ---------- */}
      <section className="px-5 md:px-10">
        <Foto src={principal} className="aspect-[4/5] md:aspect-[16/9] w-full" />

        <div className="mt-16 md:mt-28 grid md:grid-cols-12 gap-10 md:gap-8 items-start">
          <div className="md:col-span-5 md:sticky md:top-32">
            <Revelar>
              {tieneNombre && <p className="tracked text-ash">Drop {d.numero}</p>}
              <h3 className="display text-4xl md:text-5xl mt-5">{d.nombre}</h3>
              <p className="mt-7 text-ash text-sm leading-relaxed max-w-sm">
                Caligrafía inglesa serigrafiada a la espalda sobre algodón pesado.
                Corte boxy, hombro caído, cuello acanalado. Pensada para durar más que la temporada.
              </p>
            </Revelar>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-4 md:gap-6">
            {resto.slice(0, 4).map((f, i) => (
              <Foto key={f} src={f} delay={i * 0.06} className="aspect-[4/5]" />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- comprar ---------- */}
      <section id="comprar" className="px-5 md:px-10 py-28 md:py-40 border-t border-line">
        <div className="grid md:grid-cols-12 gap-12 md:gap-14 items-start">

          {/* izquierda: carrusel frente / espalda */}
          <div className="md:col-span-7">
            <Revelar amount={0.1}>
              <Carrusel fotos={d.fotos} pies={PIES} />
            </Revelar>
          </div>

          {/* derecha: ficha y pedido */}
          <div className="md:col-span-5 md:sticky md:top-28">
            <Revelar>
              {tieneNombre && <p className="tracked text-ash">Drop {d.numero}</p>}
              <h2 className="display text-4xl md:text-5xl mt-4">{d.nombre}</h2>
              <p className="mt-4 text-xl">{precio}</p>

              <p className="mt-8 text-ash text-sm leading-relaxed">
                Caligrafia inglesa serigrafiada a la espalda sobre algodon pesado.
                Corte boxy, hombro caido, cuello acanalado.
              </p>

              <div className="mt-10 flex items-baseline gap-5">
                <p className="display text-4xl"><Unidades vendidas={vendidas} total={d.unidades} /></p>
                <p className="tracked text-ash">{agotado ? 'Agotado' : 'Vendidas'}</p>
              </div>
              {!agotado && (
                <p className="mt-2 text-ash text-sm">Quedan {disponibles} de {d.unidades}.</p>
              )}
            </Revelar>

            {d.aviso && (
              <p className="mt-8 text-sm border-l border-bone pl-4 leading-relaxed">{d.aviso}</p>
            )}

            {enVenta && (
              <Revelar delay={0.08}>
                <div className="mt-12">
                  <p className="tracked text-ash">Elige tu talla</p>

                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {d.variantes.map(v => {
                      const sin = v.stock === 0
                      const sel = talla?.id === v.id
                      return (
                        <button
                          key={v.id}
                          disabled={sin}
                          onClick={() => setTalla(v)}
                          className={
                            'py-4 border flex flex-col items-center gap-1 transition-all duration-500 ' +
                            (sel ? 'border-bone bg-bone text-noir'
                              : sin ? 'border-line text-line'
                              : 'border-line hover:border-bone')
                          }
                        >
                          <span className={'text-base ' + (sin ? 'line-through' : '')}>{v.talla}</span>
                          <span className="text-[10px] uppercase tracking-[0.14em] opacity-70">
                            {sin ? 'Agotada' : 'Quedan ' + v.stock}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  <p className="mt-4 text-ash text-xs h-4">
                    {talla
                      ? 'Talla ' + talla.talla + ' · ' + talla.stock + ' disponibles.'
                      : 'El corte es boxy. Entre dos tallas, la menor.'}
                  </p>

                  <a
                    href={talla ? '/checkout?v=' + talla.id : undefined}
                    className={
                      'block text-center mt-8 py-5 tracked transition-colors duration-500 ' +
                      (talla ? 'bg-bone text-noir hover:bg-ash' : 'border border-line text-line pointer-events-none')
                    }
                  >
                    {talla ? 'Realizar pedido — ' + precio : 'Elige una talla'}
                  </a>

                  <p className="mt-5 text-ash text-xs leading-relaxed">
                    En el siguiente paso dejas tu nombre, telefono y ciudad. Te abrimos WhatsApp
                    con el pedido escrito y los datos de la cuenta para la transferencia.
                  </p>
                </div>
              </Revelar>
            )}

            {agotado && (
              <p className="mt-12 display text-2xl italic">Se acabo. Entra a la lista para el proximo.</p>
            )}

            {d.estado !== 'activo' && d.objetivoMs && (
              <div className="mt-14">
                <CuentaAtras objetivoMs={d.objetivoMs} />
              </div>
            )}

            <div className="mt-14 border-t border-line">
              <Pliegue titulo="La prenda">
                {d.specs.length > 0
                  ? d.specs.map((s, i) => <p key={i}>{s}</p>)
                  : <p>Algodon pesado, serigrafia, corte boxy.</p>}
              </Pliegue>
              <Pliegue titulo="Tallas">
                <p>Corte boxy de hombro caido. Si dudas entre dos tallas, la menor te queda bien.</p>
                <p>Este drop va de S a L.</p>
              </Pliegue>
              <Pliegue titulo="Envios">
                <p>Gratis en {d.ciudadesGratis}.</p>
                <p>{envio} al resto del pais, por Servientrega.</p>
              </Pliegue>
              <Pliegue titulo="Pago">
                <p>Transferencia a la cuenta de Civis Brand en Banco Pichincha.</p>
                <p>Al hacer el pedido te damos los datos y coordinamos el comprobante por WhatsApp.</p>
              </Pliegue>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- cinta ---------- */}
      <section className="py-7 border-y border-line overflow-hidden">
        <div className="cinta flex w-max">
          {[0, 1].map(k => (
            <div key={k} className="flex shrink-0">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="tracked text-ash px-7">
                  {d.nombre} · 25 unidades · Quito, Ecuador ·
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- pie ---------- */}
      <footer className="pt-28 md:pt-36 overflow-hidden">
        <div className="px-6 text-center">
          <Revelar>
            <h2 className="display text-3xl md:text-5xl max-w-2xl mx-auto">
              No todos pueden tener <em className="italic">una limitada.</em>
            </h2>
          </Revelar>
          <p className="mt-6 text-ash text-sm">Entra a la lista y entérate del próximo drop antes que el resto.</p>
          <Espera />
        </div>

        <div className="mt-20 px-6 flex flex-wrap justify-center gap-x-7 gap-y-3">
          <a href={IG} target="_blank" rel="noopener noreferrer" className="tracked text-ash hover:text-bone transition-colors duration-500">Instagram</a>
          <a href={TT} target="_blank" rel="noopener noreferrer" className="tracked text-ash hover:text-bone transition-colors duration-500">TikTok</a>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="tracked text-ash hover:text-bone transition-colors duration-500">WhatsApp</a>
        </div>

        <div className="mt-16 px-3 md:px-8">
          <Revelar amount={0.1}>
            <img src="/civis-wordmark-negro.svg" alt="cIvIs brAnd" width={2093} height={649} className="w-full h-auto block" />
          </Revelar>
        </div>

        <p className="pb-9 text-center tracked text-ash">Quito · Ecuador · MMXXVI</p>
      </footer>
    </>
  )
}

'use client'

import { motion } from 'motion/react'
import Encabezado from '@/components/encabezado'
import Pie from '@/components/pie'

const EASE = [0.16, 1, 0.3, 1] as const

const GALERIA = [
  { src: '/drop5-1.webp', pie: 'Espalda' },
  { src: '/drop5-2.webp', pie: 'Frente' },
  { src: '/drop5-3.webp', pie: 'En calle' },
  { src: '/drop5-4.webp', pie: 'En calle' },
]

export default function Home() {
  return (
    <>
      <Encabezado estado="Drop V" />

      {/* ---------- Portada ---------- */}
      <section className="relative h-[82vh] md:h-[92vh] overflow-hidden bg-bone">
        <motion.img
          src="/drop5-4.webp"
          alt=""
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: EASE }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="absolute left-5 md:left-8 bottom-6 tracked text-white/80"
        >
          Drop V · a la venta
        </motion.span>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.4, ease: EASE }}
          className="absolute inset-x-0 bottom-14 md:bottom-16 px-5 md:px-10"
        >
          <img src="/civis-wordmark.svg" alt="cIvIs brAnd" width={2093} height={649} className="w-full h-auto block" />
        </motion.div>
      </section>

      {/* ---------- Frase ---------- */}
      <section className="px-6 py-20 md:py-28 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE }}
          className="titular text-3xl md:text-5xl max-w-3xl mx-auto"
        >
          La conocen muchos, la visten pocos.
        </motion.h2>
      </section>

      {/* ---------- El drop ---------- */}
      <section className="px-5 md:px-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <h2 className="titular text-2xl md:text-4xl">
            Drop V<sup className="ml-2 text-[0.4em] align-super font-medium tracking-normal">25</sup>
          </h2>
          <p className="mt-2 text-ash text-xs md:text-sm">
            Serigrafia sobre algodon pesado. Corte boxy. 25 unidades y no se repite.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          {GALERIA.map((g, i) => (
            <motion.a
              key={g.src}
              href="/drop"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: i * 0.08, ease: EASE }}
              className="group block"
            >
              <div className="overflow-hidden bg-[#f4f4f4]">
                <img
                  src={g.src}
                  alt=""
                  className="w-full h-auto block transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-3 tracked text-ash">{g.pie}</p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="mt-16 text-center"
        >
          <p className="titular text-xl md:text-2xl">Civis Is a Fact</p>
          <p className="mt-2 text-lg">$25</p>
          <a href="/drop" className="inline-block mt-8 px-14 py-4 bg-bone text-noir tracked">
            Ver el drop
          </a>
        </motion.div>
      </section>

      <Pie />
    </>
  )
}

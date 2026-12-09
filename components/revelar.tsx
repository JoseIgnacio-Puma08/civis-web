'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export const EASE = [0.16, 1, 0.3, 1] as const

/* Cortina: el contenido se descubre de abajo hacia arriba. */
export function Revelar({
  children, delay = 0, className = '', amount = 0.35,
}: {
  children: ReactNode
  delay?: number
  className?: string
  amount?: number
}) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(0 0 102% 0)', y: 16 }}
      whileInView={{ clipPath: 'inset(0 0 -2% 0)', y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.25, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* Foto: el marco se abre y la imagen se asienta desde una escala mayor. */
export function Foto({
  src, alt = '', delay = 0, className = '', imgClassName = '',
}: {
  src: string
  alt?: string
  delay?: number
  className?: string
  imgClassName?: string
}) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(0 0 102% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 -2% 0)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.4, delay, ease: EASE }}
      className={'overflow-hidden bg-humo ' + className}
    >
      <motion.img
        src={src}
        alt={alt}
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.8, delay, ease: EASE }}
        className={'w-full h-full object-cover block ' + imgClassName}
      />
    </motion.div>
  )
}

'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export const EASE = [0.16, 1, 0.3, 1] as const
const CURVA = 'cubic-bezier(0.16, 1, 0.3, 1)'

/* Observa el elemento y avisa cuando entra en pantalla.
   Si ya esta a la vista al montar, no lo esconde (evita el parpadeo).
   Antes de hidratar devuelve "visible": si el JS falla, el contenido
   se ve igual. Nunca dejamos la tienda en blanco por una animacion. */
function useEntrada(margen = 0.88) {
  const ref = useRef<HTMLDivElement>(null)
  const [listo, setListo] = useState(false)
  const [dentro, setDentro] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) { setListo(true); setDentro(true); return }

    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight * margen) {
      setDentro(true)
      setListo(true)
      return
    }

    setListo(true)
    const ob = new IntersectionObserver(
      e => { if (e[0].isIntersecting) { setDentro(true); ob.disconnect() } },
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    )
    ob.observe(el)
    return () => ob.disconnect()
  }, [margen])

  return { ref, oculto: listo && !dentro }
}

/* Cortina: el bloque se descubre de abajo hacia arriba. */
export function Revelar({
  children, delay = 0, className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
  amount?: number
}) {
  const { ref, oculto } = useEntrada()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        clipPath: oculto ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)',
        transform: oculto ? 'translateY(18px)' : 'translateY(0)',
        transition:
          'clip-path 1.2s ' + CURVA + ' ' + delay + 's, transform 1.2s ' + CURVA + ' ' + delay + 's',
      }}
    >
      {children}
    </div>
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
  const { ref, oculto } = useEntrada(0.95)
  return (
    <div
      ref={ref}
      className={'overflow-hidden bg-humo ' + className}
      style={{
        clipPath: oculto ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)',
        transition: 'clip-path 1.35s ' + CURVA + ' ' + delay + 's',
      }}
    >
      <img
        src={src}
        alt={alt}
        className={'w-full h-full object-cover block ' + imgClassName}
        style={{
          transform: oculto ? 'scale(1.16)' : 'scale(1)',
          transition: 'transform 1.8s ' + CURVA + ' ' + delay + 's',
        }}
      />
    </div>
  )
}

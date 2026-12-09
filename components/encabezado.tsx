'use client'

const WA = 'https://wa.me/593939411416'

export default function Encabezado({ estado = null }: { estado?: string | null }) {
  const link = 'tracked hover:text-ash transition-colors duration-300'

  return (
    <header className="sticky top-0 z-50 bg-noir/85 backdrop-blur-md border-b border-line">
      <div className="h-14 px-5 md:px-8 grid grid-cols-3 items-center">
        <nav className="flex gap-5 md:gap-7">
          <a href="/" className={link}>Inicio</a>
          <a href="/drop" className={link}>Drop</a>
          <a href={WA} target="_blank" rel="noopener noreferrer" className={link + ' hidden sm:inline'}>Contacto</a>
        </nav>

        <a href="/" className="justify-self-center w-24 md:w-32">
          <img src="/civis-wordmark-negro.svg" alt="cIvIs brAnd" width={2093} height={649} className="w-full h-auto block" />
        </a>

        <div className="justify-self-end">
          {estado && <span className="tracked text-ash">{estado}</span>}
        </div>
      </div>
    </header>
  )
}

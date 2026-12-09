import { sql, getConfig } from '@/lib/db'
import Tienda, { type DatosTienda } from '@/components/tienda'
import { LANZAMIENTO_MS, ENVIO_CENT } from '@/lib/constantes'

export const dynamic = 'force-dynamic'

// Fotos del Drop V en /public, por si la tabla fotos esta vacia.
const FOTOS_DROP_V = ['/drop5-1.webp', '/drop5-2.webp', '/drop5-3.webp', '/drop5-4.webp']

export default async function Home() {
  const cfg = await getConfig()

  const drops = (await sql`
    select id, numero, nombre, estado, precio_cent, unidades, specs
    from drops
    where numero <> 'ANIV'
    order by id desc limit 1
  `) as any[]

  const drop = drops[0]

  // A la hora del lanzamiento el drop se abre solo, sin tocar el panel.
  if (drop && drop.estado === 'proximamente' && Date.now() >= LANZAMIENTO_MS) {
    await sql`
      update drops set estado = 'activo'
      where id = ${drop.id} and estado = 'proximamente'
    `
    drop.estado = 'activo'
  }

  let fotos: string[] = []
  let variantes: any[] = []

  if (drop) {
    const guardadas = (await sql`
      select url from fotos where drop_id = ${drop.id} order by orden
    `) as any[]
    fotos = guardadas.length > 0 ? guardadas.map(f => f.url) : FOTOS_DROP_V

    variantes = (await sql`
      select id, talla, stock from variantes where drop_id = ${drop.id} order by id
    `) as any[]
  } else {
    fotos = FOTOS_DROP_V
  }

  const datos: DatosTienda = {
    estado: drop?.estado ?? 'proximamente',
    numero: drop?.numero ?? 'V',
    nombre: drop?.nombre ?? 'Civis Is a Fact',
    precioCent: drop?.precio_cent ?? 2500,
    unidades: drop?.unidades ?? 25,
    fotos,
    variantes,
    specs: String(drop?.specs ?? '').split('|').filter(Boolean),
    ciudadesGratis: (cfg.ciudades_sin_envio ?? 'Quito,Riobamba').split(',').map(c => c.trim()).filter(Boolean).join(' y '),
    envioCent: ENVIO_CENT,
    objetivoMs: LANZAMIENTO_MS,
    aviso: (cfg.sold_out_aviso ?? '').trim() || null,
  }

  return <Tienda {...datos} />
}

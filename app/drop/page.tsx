import { redirect } from 'next/navigation'

// La tienda vive en una sola pagina. Los enlaces viejos a /drop siguen sirviendo.
export default function Drop() {
  redirect('/')
}

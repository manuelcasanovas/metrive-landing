import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import BrandWall from '../components/ui/brand-wall'
import { BRAND_WALL } from '../data/productos'

export function MarcasPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  // ?linea= is the legacy name of the param
  const initialId = searchParams.get('marca') ?? searchParams.get('linea')

  useEffect(() => {
    document.title = 'Marcas — Metrive'
    return () => {
      document.title = 'Metrive — Alimentos balanceados'
    }
  }, [])

  // Keep ?marca= in sync with the open brand so the URL can be shared
  const handleSelect = (id: string | null) => {
    setSearchParams(id ? { marca: id } : {}, { replace: true })
  }

  return <BrandWall brands={BRAND_WALL} initialId={initialId} onSelect={handleSelect} />
}

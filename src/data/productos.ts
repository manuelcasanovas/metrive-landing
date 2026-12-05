export type BrandId = 'sabrositos' | 'criadores' | 'sabrofood' | 'metrive'

export type HotspotIcon =
  | 'protein'
  | 'package'
  | 'heart'
  | 'shield'
  | 'sparkles'
  | 'leaf'
  | 'bone'
  | 'flask'
  | 'factory'
  | 'wheat'
  | 'award'
  | 'zap'

export interface Brand {
  id: BrandId
  name: string
  /** Compact name for narrow screens */
  shortName?: string
  /** Who the brand is for, shown in the brand switcher */
  audience: string
  tagline: string
  /** Main brand color, used for chips, connector lines and the stage glow */
  color: string
}

export interface ProductHotspot {
  id: string
  icon: HotspotIcon
  label: string
  metric: string
  detail: string
  /** Point on the product image (0–1 of the square image box) the connector line ends at */
  anchor: { x: number; y: number }
  /** Slot around the product where the annotation text sits */
  slot: 'left-top' | 'left-bottom' | 'right-top' | 'right-bottom'
}

export interface Product {
  id: string
  brandId: BrandId
  name: string
  subtitle: string
  image: string
  imageAlt: string
  /** Normalizes how big the bag looks, since source images have different padding */
  imageScale: number
  /** Slight resting tilt in the overview lineup, in degrees */
  tilt: number
  hotspots: ProductHotspot[]
}

export const BRANDS: Brand[] = [
  {
    id: 'sabrositos',
    name: 'Sabrositos',
    audience: 'Perros y gatos',
    tagline: 'Sabor y nutrición equilibrada para una vida sana y feliz.',
    color: '#2F8F9D',
  },
  {
    id: 'criadores',
    name: 'Criadores',
    audience: 'Perros · Criaderos',
    tagline: 'Para los que más saben de perros.',
    color: '#3E6E8E',
  },
  {
    id: 'sabrofood',
    name: 'Sabrofood',
    audience: 'Mascotas',
    tagline: 'Alimento completo, rendidor y con mucho sabor.',
    color: '#8B2E2F',
  },
  {
    id: 'metrive',
    name: 'Metrive Balanceados',
    shortName: 'Metrive',
    audience: 'Animales de producción',
    tagline: 'Nutrición de alto rendimiento para cada etapa productiva.',
    color: '#EA580C',
  },
]

const CATALOG: Product[] = [
  {
    id: 'criadores',
    brandId: 'criadores',
    name: 'Criadores',
    subtitle: 'Nutrición profesional para perros adultos',
    image: '/productos/criadores.webp',
    imageAlt: 'Bolsas de alimento balanceado Criadores 11 kg y 1,5 kg',
    imageScale: 1,
    tilt: 4,
    hotspots: [
      {
        id: 'cr-rendimiento',
        icon: 'package',
        label: 'Formato criadero',
        metric: '11 kg',
        detail: 'Bolsa de 10 kg + 1 kg gratis de rendimiento.',
        anchor: { x: 0.38, y: 0.22 },
        slot: 'left-top',
      },
      {
        id: 'cr-compacto',
        icon: 'sparkles',
        label: 'Formato menor',
        metric: '1,5 kg',
        detail: 'Presentación práctica con 20% extra.',
        anchor: { x: 0.74, y: 0.72 },
        slot: 'right-bottom',
      },
      {
        id: 'cr-energia',
        icon: 'zap',
        label: 'Aporte diario',
        metric: 'Completo',
        detail: 'Energía sostenida para actividad intensa.',
        anchor: { x: 0.56, y: 0.38 },
        slot: 'right-top',
      },
      {
        id: 'cr-escala',
        icon: 'shield',
        label: 'Respaldo',
        metric: 'ISO 9001',
        detail: 'Consistencia nutricional en cada lote.',
        anchor: { x: 0.32, y: 0.74 },
        slot: 'left-bottom',
      },
    ],
  },
  {
    id: 'sabrositos-adultos-mix',
    brandId: 'sabrositos',
    name: 'Sabrositos Mix Adultos',
    subtitle: 'Sabor carne, pollo y cerdo',
    image: '/productos/sabrositos1.webp',
    imageAlt: 'Bolsa de alimento balanceado Sabrositos Mix Perros Adultos 9 kg',
    imageScale: 1.28,
    tilt: -5,
    hotspots: [
      {
        id: 's1-proteina',
        icon: 'protein',
        label: 'Proteína bruta',
        metric: '21%',
        detail: 'Proteínas de carne, pollo y cerdo.',
        anchor: { x: 0.46, y: 0.28 },
        slot: 'left-top',
      },
      {
        id: 's1-presentacion',
        icon: 'package',
        label: 'Presentación',
        metric: '9 kg',
        detail: 'Formato ahorro: pagás 8 kg y llevás 9 kg.',
        anchor: { x: 0.64, y: 0.3 },
        slot: 'right-top',
      },
      {
        id: 's1-nutricion',
        icon: 'heart',
        label: 'Equilibrio diario',
        metric: '100%',
        detail: 'Alimento completo para perros adultos.',
        anchor: { x: 0.4, y: 0.66 },
        slot: 'left-bottom',
      },
      {
        id: 's1-origen',
        icon: 'bone',
        label: 'Croquetas',
        metric: 'Mix',
        detail: 'Croquetas seleccionadas de alta palatabilidad.',
        anchor: { x: 0.6, y: 0.62 },
        slot: 'right-bottom',
      },
    ],
  },
  {
    id: 'sabrositos-cachorros',
    brandId: 'sabrositos',
    name: 'Sabrositos Cachorros',
    subtitle: 'Carne, cereales y vegetales',
    image: '/productos/sabrositos2.webp',
    imageAlt: 'Bolsa de alimento balanceado Sabrositos Mix Perros Cachorros 1,5 kg',
    imageScale: 1,
    tilt: 0,
    hotspots: [
      {
        id: 's2-proteina',
        icon: 'protein',
        label: 'Proteína bruta',
        metric: '26%',
        detail: 'Soporte proteico para la etapa de crecimiento.',
        anchor: { x: 0.38, y: 0.24 },
        slot: 'left-top',
      },
      {
        id: 's2-omega',
        icon: 'sparkles',
        label: 'Ácidos grasos',
        metric: 'Omega 3 y 6',
        detail: 'Articulaciones fuertes y pelaje brillante.',
        anchor: { x: 0.64, y: 0.24 },
        slot: 'right-top',
      },
      {
        id: 's2-presentacion',
        icon: 'package',
        label: 'Presentación',
        metric: '1,5 kg',
        detail: 'Envase práctico de conservación diaria.',
        anchor: { x: 0.36, y: 0.82 },
        slot: 'left-bottom',
      },
      {
        id: 's2-defensas',
        icon: 'leaf',
        label: 'Salud intestinal',
        metric: 'Prebióticos',
        detail: 'Con antioxidantes naturales y metionina.',
        anchor: { x: 0.66, y: 0.84 },
        slot: 'right-bottom',
      },
    ],
  },
  {
    id: 'sabrositos-mordida-pequena',
    brandId: 'sabrositos',
    name: 'Sabrositos Mordida Pequeña',
    subtitle: 'Carnes y cereales seleccionados',
    image: '/productos/sabrositos3.webp',
    imageAlt: 'Bolsa de alimento balanceado Sabrositos Mix Mordida Pequeña 1,5 kg',
    imageScale: 0.94,
    tilt: 5,
    hotspots: [
      {
        id: 's3-proteina',
        icon: 'protein',
        label: 'Proteína bruta',
        metric: '23%',
        detail: 'Fórmula de carnes y cereales balanceados.',
        anchor: { x: 0.33, y: 0.2 },
        slot: 'left-top',
      },
      {
        id: 's3-croqueta',
        icon: 'bone',
        label: 'Croqueta',
        metric: 'Mordida chica',
        detail: 'Textura adaptada para fácil masticación.',
        anchor: { x: 0.66, y: 0.22 },
        slot: 'right-top',
      },
      {
        id: 's3-presentacion',
        icon: 'package',
        label: 'Presentación',
        metric: '1,5 kg',
        detail: 'Tamaño ideal para razas pequeñas.',
        anchor: { x: 0.36, y: 0.8 },
        slot: 'left-bottom',
      },
      {
        id: 's3-vitalidad',
        icon: 'heart',
        label: 'Bienestar integral',
        metric: '5 beneficios',
        detail: 'Defensas, digestión y salud cardiovascular.',
        anchor: { x: 0.64, y: 0.78 },
        slot: 'right-bottom',
      },
    ],
  },
  {
    id: 'sabrofood',
    brandId: 'sabrofood',
    name: 'Sabrofood',
    subtitle: 'Perros sabor carne · Alimento completo',
    image: '/productos/sabrofood.webp',
    imageAlt: 'Bolsa de alimento balanceado Sabro Food Perros Sabor Carne 3 kg',
    imageScale: 1,
    tilt: -4,
    hotspots: [
      {
        id: 'sf-energia',
        icon: 'zap',
        label: 'Vitalidad',
        metric: 'Alta energía',
        detail: 'Formulado para el ritmo diario activo.',
        anchor: { x: 0.36, y: 0.26 },
        slot: 'left-top',
      },
      {
        id: 'sf-sabor',
        icon: 'heart',
        label: 'Palatabilidad',
        metric: 'Sabor carne',
        detail: 'Aceptación superior en cada ración.',
        anchor: { x: 0.62, y: 0.36 },
        slot: 'right-top',
      },
      {
        id: 'sf-presentacion',
        icon: 'package',
        label: 'Presentación',
        metric: '3 kg',
        detail: 'Bolsa rendidora con cierre de conservación.',
        anchor: { x: 0.38, y: 0.78 },
        slot: 'left-bottom',
      },
      {
        id: 'sf-digestibilidad',
        icon: 'leaf',
        label: 'Digestión',
        metric: 'Fibras',
        detail: 'Fibras naturales y alta digestibilidad.',
        anchor: { x: 0.64, y: 0.72 },
        slot: 'right-bottom',
      },
    ],
  },
  {
    id: 'metrive-balanceados',
    brandId: 'metrive',
    name: 'Alimentos Balanceados Metrive',
    subtitle: 'Vacunos, aves, porcinos, equinos y más',
    image: '/productos/metrive-balanceados.svg',
    imageAlt: 'Bolsa ilustrativa de Alimentos Balanceados Metrive para animales de producción',
    imageScale: 1.08,
    tilt: 3,
    hotspots: [
      {
        id: 'mb-bovinos',
        icon: 'shield',
        label: 'Línea bovina exclusiva',
        metric: 'Sin harinas animales',
        detail: 'Planta de línea única para bovinos, sin riesgo de contaminación.',
        anchor: { x: 0.36, y: 0.22 },
        slot: 'left-top',
      },
      {
        id: 'mb-especies',
        icon: 'wheat',
        label: 'Especies',
        metric: '+7 especies',
        detail: 'Vacunos de carne y leche, aves, porcinos, ovinos, equinos y conejos.',
        anchor: { x: 0.64, y: 0.66 },
        slot: 'right-top',
      },
      {
        id: 'mb-laboratorio',
        icon: 'flask',
        label: 'Laboratorio propio',
        metric: 'Trazabilidad',
        detail: 'Análisis de cada materia prima antes de entrar a producción.',
        anchor: { x: 0.42, y: 0.53 },
        slot: 'left-bottom',
      },
      {
        id: 'mb-calidad',
        icon: 'award',
        label: 'Calidad certificada',
        metric: 'IRAM-ISO 9001',
        detail: 'Sistema de gestión de la calidad certificado.',
        anchor: { x: 0.66, y: 0.82 },
        slot: 'right-bottom',
      },
    ],
  },
]

/** Lineup order: the first five are visible in the overview, centered on index 2 */
const LINEUP_ORDER = [
  'sabrofood',
  'sabrositos-adultos-mix',
  'sabrositos-cachorros',
  'criadores',
  'metrive-balanceados',
  'sabrositos-mordida-pequena',
]

export const PRODUCTS: Product[] = LINEUP_ORDER.map(
  (id) => CATALOG.find((p) => p.id === id) as Product,
)

export function getBrand(id: BrandId): Brand {
  return BRANDS.find((b) => b.id === id) ?? BRANDS[0]
}

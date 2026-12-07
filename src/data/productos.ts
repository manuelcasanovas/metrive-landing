import type { WallArt, WallBrand } from '../components/ui/brand-wall'

export type ProductBrandId =
  | 'sabrositos-adultos-mix'
  | 'sabrositos-cachorros'
  | 'sabrositos-mordida-pequena'
  | 'criadores'
  | 'sabrofood'
  | 'hanko'

export interface ProductHotspot {
  id: string
  label: string
  metric: string
  detail: string
  /** Strict non-overlapping editorial position around the zoomed center bag */
  positionClass: string
  /** Which side the orange connector dot sits on (facing the center bag) */
  align: 'left' | 'right'
}

export type PetBrandLine = 'sabrositos' | 'criadores' | 'sabrofood' | 'hanko'

export interface ProductBrand {
  id: ProductBrandId
  brand: PetBrandLine
  stage: string
  name: string
  /** Shorter title used on the brand wall, where one product stands for the whole brand */
  showcaseName?: string
  subtitle: string
  category: string
  image: string
  imageAlt: string
  /** Subtle warm glow hex for the central diffused backdrop */
  glowHex: string
  hotspots: [ProductHotspot, ProductHotspot, ProductHotspot, ProductHotspot]
}

const LEFT_TOP = 'left-[2%] top-[14%] lg:left-[5%]'
const LEFT_BOTTOM = 'left-[2%] bottom-[12%] lg:left-[5%]'
const RIGHT_TOP = 'right-[2%] top-[20%] lg:right-[5%]'
const RIGHT_BOTTOM = 'right-[2%] bottom-[16%] lg:right-[5%]'

export const PRODUCT_BRANDS: ProductBrand[] = [
  {
    id: 'sabrositos-adultos-mix',
    brand: 'sabrositos',
    stage: 'Perros adultos',
    name: 'Sabrositos Mix Adultos',
    subtitle: 'Sabor carne, pollo y cerdo',
    category: 'Perros Adultos · Metrive',
    image: '/productos/sabrositos1.webp',
    imageAlt: 'Bolsa de alimento balanceado Sabrositos Mix Perros Adultos 9 kg',
    glowHex: '#FB923C',
    hotspots: [
      {
        id: 's1-proteina',
        label: 'Proteína bruta',
        metric: '21%',
        detail: 'Más proteínas de carne, pollo y cerdo.',
        positionClass: LEFT_TOP,
        align: 'left',
      },
      {
        id: 's1-presentacion',
        label: 'Presentación',
        metric: '9 kg',
        detail: 'Formato ahorro: pagás 8 kg y llevás 9 kg.',
        positionClass: LEFT_BOTTOM,
        align: 'left',
      },
      {
        id: 's1-nutricion',
        label: 'Equilibrio diario',
        metric: '100%',
        detail: 'Alimento completo para perros adultos.',
        positionClass: RIGHT_TOP,
        align: 'right',
      },
      {
        id: 's1-origen',
        label: 'Calidad Metrive',
        metric: 'Mix',
        detail: 'Croquetas seleccionadas de alta palatabilidad.',
        positionClass: RIGHT_BOTTOM,
        align: 'right',
      },
    ],
  },
  {
    id: 'sabrositos-cachorros',
    brand: 'sabrositos',
    stage: 'Cachorros',
    name: 'Sabrositos Cachorros',
    showcaseName: 'Sabrositos',
    subtitle: 'Carne, cereales y vegetales',
    category: 'Crecimiento Saludable · Metrive',
    image: '/productos/sabrositos2.webp',
    imageAlt: 'Bolsa de alimento balanceado Sabrositos Mix Perros Cachorros 1,5 kg',
    glowHex: '#F97316',
    hotspots: [
      {
        id: 's2-proteina',
        label: 'Proteína bruta',
        metric: '26%',
        detail: 'Soporte proteico para etapa de crecimiento.',
        positionClass: LEFT_TOP,
        align: 'left',
      },
      {
        id: 's2-presentacion',
        label: 'Presentación',
        metric: '1,5 kg',
        detail: 'Envase práctico de conservación diaria.',
        positionClass: LEFT_BOTTOM,
        align: 'left',
      },
      {
        id: 's2-omega',
        label: 'Ácidos grasos',
        metric: 'Omega 3 & 6',
        detail: 'Articulaciones fuertes y pelaje brillante.',
        positionClass: RIGHT_TOP,
        align: 'right',
      },
      {
        id: 's2-defensas',
        label: 'Salud intestinal',
        metric: 'Prebióticos',
        detail: 'Con antioxidantes naturales y metionina.',
        positionClass: RIGHT_BOTTOM,
        align: 'right',
      },
    ],
  },
  {
    id: 'sabrositos-mordida-pequena',
    brand: 'sabrositos',
    stage: 'Adultos · mordida pequeña',
    name: 'Sabrositos Mordida Pequeña',
    subtitle: 'Carnes y cereales seleccionados',
    category: 'Perros Adultos · Metrive',
    image: '/productos/sabrositos3.webp',
    imageAlt: 'Bolsa de alimento balanceado Sabrositos Mix Mordida Pequeña 1,5 kg',
    glowHex: '#FB923C',
    hotspots: [
      {
        id: 's3-proteina',
        label: 'Proteína bruta',
        metric: '23%',
        detail: 'Fórmula de carnes y cereales balanceados.',
        positionClass: LEFT_TOP,
        align: 'left',
      },
      {
        id: 's3-presentacion',
        label: 'Presentación',
        metric: '1,5 kg',
        detail: 'Tamaño ideal para razas pequeñas.',
        positionClass: LEFT_BOTTOM,
        align: 'left',
      },
      {
        id: 's3-croqueta',
        label: 'Diseño de croqueta',
        metric: 'Mordida chica',
        detail: 'Textura adaptada para fácil masticación.',
        positionClass: RIGHT_TOP,
        align: 'right',
      },
      {
        id: 's3-vitalidad',
        label: 'Bienestar integral',
        metric: '5 Beneficios',
        detail: 'Defensas, digestión y salud cardiovascular.',
        positionClass: RIGHT_BOTTOM,
        align: 'right',
      },
    ],
  },
  {
    id: 'criadores',
    brand: 'criadores',
    stage: 'Perros adultos',
    name: 'Criadores',
    subtitle: 'Nutrición profesional para perros adultos',
    category: 'Línea Criadores · Metrive',
    image: '/productos/criadores.webp',
    imageAlt: 'Bolsas de alimento balanceado Criadores 11 kg y 1,5 kg',
    glowHex: '#F97316',
    hotspots: [
      {
        id: 'cr-rendimiento',
        label: 'Formato criadero',
        metric: '11 kg',
        detail: 'Bolsa de 10 kg + 1 kg gratis de rendimiento.',
        positionClass: LEFT_TOP,
        align: 'left',
      },
      {
        id: 'cr-compacto',
        label: 'Formato menor',
        metric: '1,5 kg',
        detail: 'Presentación práctica con 20% extra.',
        positionClass: LEFT_BOTTOM,
        align: 'left',
      },
      {
        id: 'cr-energia',
        label: 'Aporte diario',
        metric: 'Completo',
        detail: 'Energía sostenida para actividad intensa.',
        positionClass: RIGHT_TOP,
        align: 'right',
      },
      {
        id: 'cr-escala',
        label: 'Respaldo',
        metric: 'Metrive',
        detail: 'Consistencia nutricional en cada lote.',
        positionClass: RIGHT_BOTTOM,
        align: 'right',
      },
    ],
  },
  {
    id: 'sabrofood',
    brand: 'sabrofood',
    stage: 'Perros adultos',
    name: 'Sabro Food',
    subtitle: 'Perros sabor carne · Alimento completo',
    category: 'Nutrición Clásica · Metrive',
    image: '/productos/sabrofood.webp',
    imageAlt: 'Bolsa de alimento balanceado Sabro Food Perros Sabor Carne 3 kg',
    glowHex: '#EA580C',
    hotspots: [
      {
        id: 'sf-energia',
        label: 'Vitalidad',
        metric: 'Alta energía',
        detail: 'Formulado para el ritmo diario activo.',
        positionClass: LEFT_TOP,
        align: 'left',
      },
      {
        id: 'sf-presentacion',
        label: 'Presentación',
        metric: '3 kg',
        detail: 'Bolsa rendidora con cierre de conservación.',
        positionClass: LEFT_BOTTOM,
        align: 'left',
      },
      {
        id: 'sf-digestibilidad',
        label: 'Digestión',
        metric: 'Fibras',
        detail: 'Fibras naturales y alta digestibilidad.',
        positionClass: RIGHT_TOP,
        align: 'right',
      },
      {
        id: 'sf-sabor',
        label: 'Palatabilidad',
        metric: 'Sabor carne',
        detail: 'Aceptación superior en cada ración.',
        positionClass: RIGHT_BOTTOM,
        align: 'right',
      },
    ],
  },
  // TODO: Hanko figures are placeholders until the real product sheet is available.
  {
    id: 'hanko',
    brand: 'hanko',
    stage: 'Perros adultos',
    name: 'Hanko',
    subtitle: 'Alimento natural sin colorantes',
    category: 'Línea Natural · Metrive',
    image: '/productos/hanko_paquete.webp',
    imageAlt: 'Bolsa de alimento natural para perros Hanko sabor carne y pollo',
    glowHex: '#F97316',
    hotspots: [
      {
        id: 'hk-natural',
        label: 'Ingredientes',
        metric: '100% natural',
        detail: 'Sin colorantes ni saborizantes artificiales.',
        positionClass: LEFT_TOP,
        align: 'left',
      },
      {
        id: 'hk-presentacion',
        label: 'Presentación',
        metric: '15 kg',
        detail: 'Bolsa con cierre para conservar la frescura.',
        positionClass: LEFT_BOTTOM,
        align: 'left',
      },
      {
        id: 'hk-proteina',
        label: 'Proteína bruta',
        metric: '24%',
        detail: 'Carnes seleccionadas como primer ingrediente.',
        positionClass: RIGHT_TOP,
        align: 'right',
      },
      {
        id: 'hk-digestion',
        label: 'Digestión',
        metric: 'Prebióticos',
        detail: 'Fibras naturales para una digestión liviana.',
        positionClass: RIGHT_BOTTOM,
        align: 'right',
      },
    ],
  },
]

/** One product per brand on the /marcas brand wall, in wall order. */
const WALL_PRODUCT_IDS: ProductBrandId[] = ['sabrositos-cachorros', 'criadores', 'sabrofood', 'hanko']

const BRAND_CLAIMS: Record<PetBrandLine, string> = {
  sabrositos: 'Nutrición equilibrada y sabor para perros y gatos.',
  criadores: 'Para los que más saben de perros.',
  sabrofood: 'Nutrición completa y rendidora para todos los días.',
  hanko: 'Alimento natural, sin colorantes.',
}

/** Visible artwork box of each bag image (source px), measured on the transparent canvas. */
const BAG_ART: Record<PetBrandLine, WallArt> = {
  sabrositos: { x: 220, y: 45, w: 572, h: 904, W: 1000, H: 1000 },
  criadores: { x: 86, y: 27, w: 351, h: 444, W: 500, H: 500 },
  sabrofood: { x: 100, y: 44, w: 300, h: 409, W: 500, H: 500 },
  hanko: { x: 446, y: 428, w: 953, h: 1503, W: 1792, H: 2400 },
}

export const BRAND_WALL: WallBrand[] = WALL_PRODUCT_IDS.map((id) => {
  const p = PRODUCT_BRANDS.find((x) => x.id === id)!
  return {
    id: p.brand,
    name: p.showcaseName ?? p.name,
    claim: BRAND_CLAIMS[p.brand],
    image: p.image,
    imageAlt: p.imageAlt,
    art: BAG_ART[p.brand],
    specs: p.hotspots.map(({ label, metric, detail }) => ({ label, metric, detail })),
  }
})

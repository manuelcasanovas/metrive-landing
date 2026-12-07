import {
  Beef,
  Bird,
  SlidersHorizontal,
  FlaskConical,
  Milk,
  PiggyBank,
  Rabbit,
  ShieldCheck,
  Trophy,
  Wheat,
  Cog,
  type LucideIcon,
} from 'lucide-react'

// TODO: reemplazar por el email institucional real.
export const CONTACT_EMAIL = 'contacto@metrive.com.ar'
// TODO: reemplazar por la URL real del portal de Acceso Clientes.
export const CLIENT_ACCESS_URL = '#'

export const SLOGAN = 'Alimentos que alimentan tus ganancias'

export const CONSUMER_LINE = {
  label: '0 800 222 1093',
  href: 'tel:08002221093',
}

function mapsUrl(lat: number, lng: number) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
}


export interface Plant {
  id: string
  name: string
  activities: string[]
  address: string
  city: string
  phone: { label: string; href: string }
  mapsUrl: string
  coords: { lat: number; lng: number }
}

export const PLANTS: Plant[] = [
  {
    id: 'antartida',
    name: 'Planta de Alimentos Balanceados',
    activities: ['Alimentos balanceados', 'Oficina de ventas'],
    address: 'Avda. Antártida Argentina 325',
    city: 'Salto (CP 2741), Buenos Aires',
    phone: { label: '+54 9 2474 431007', href: 'tel:+5492474431007' },
    mapsUrl: mapsUrl(-34.3068, -60.245),
    coords: { lat: -34.3068, lng: -60.245 }, // OSM: "Metrive" sobre Av. Antártida Argentina
  },
  {
    id: 'ruta-31',
    name: 'Complejo Industrial Ruta 31',
    activities: [
      'Alimento para mascotas',
      'Aceitera',
      'Acopio',
      'Centro de distribución',
      'Oficinas centrales',
    ],
    address: 'Ruta 31 y 191',
    city: 'Salto (CP 2741), Buenos Aires',
    phone: { label: '+54 9 2474 430780', href: 'tel:+5492474430780' },
    mapsUrl: mapsUrl(-34.3212, -60.2408),
    coords: { lat: -34.3212, lng: -60.2408 }, // OSM: "Metrive S.A." junto a la rotonda Ruta 31 / 191
  },
]

export const DEPARTMENTS = [
  'Consultas y Sugerencias',
  'Ventas',
  'Calidad',
  'Comercio Exterior',
  'Departamento Técnico',
  'RRHH',
] as const

export type Department = (typeof DEPARTMENTS)[number]

export interface Milestone {
  period: string
  title: string
  description: string
}

export const MILESTONES: Milestone[] = [
  {
    period: '1974',
    title: 'Fundación en Salto',
    description:
      'Nace Metrive en Salto, Buenos Aires, dedicada a la compra-venta, limpieza y clasificación de cereales y a la elaboración de mezclas para aves.',
  },
  {
    period: 'Década del 80',
    title: 'Tecnología y exportación',
    description:
      'Incorporamos tecnología para producir alimentos balanceados para vacunos, cerdos, aves, equinos y conejos, y comenzamos a exportar.',
  },
  {
    period: '1993 – 1996',
    title: 'Planta de acopio de 120.000 t',
    description:
      'Construimos la nueva planta de acopio de cereales con 120.000 toneladas de capacidad y sumamos los procesos de desactivado y extrusado de soja.',
  },
  {
    period: '1999 – 2002',
    title: 'Fábrica de alimentos para mascotas',
    description:
      'Inauguramos una fábrica automatizada de última generación con laboratorio propio, envasado automático y nave de expedición.',
  },
  {
    period: 'Actualidad',
    title: 'Planta aceitera',
    description:
      'Completamos la integración vertical con la planta de aceite de soja desgomado y expeller, del grano al producto terminado.',
  },
]

export const CERTIFICATIONS = [
  { code: 'IRAM-ISO 9001:2008', label: 'Sistema de Gestión de la Calidad' },
  { code: 'IQNet', label: 'Management System' },
  { code: 'RL 9000-388', label: 'Certificado IRAM' },
]

export const DIFFERENTIALS: Array<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: FlaskConical,
    title: 'Laboratorio propio',
    text: 'Analizamos cada partida de materias primas antes de que ingrese al proceso.',
  },
  {
    icon: Cog,
    title: 'Automatización industrial',
    text: 'Dosificación, extrusión y envasado automatizados para lotes consistentes.',
  },
  {
    icon: ShieldCheck,
    title: 'Línea única para bovinos',
    text: 'Planta exclusiva libre de contaminación con harinas de origen animal.',
  },
]

export interface BalanceadoLine {
  id: string
  species: string
  icon: LucideIcon
  stages: string[]
  benefits: string[]
}

export const BALANCEADOS_LINES: BalanceadoLine[] = [
  {
    id: 'vacunos-carne',
    species: 'Vacunos de carne',
    icon: Beef,
    stages: ['Recría', 'Terminación', 'Feedlot'],
    benefits: ['Mayor ganancia de peso diaria', 'Línea única libre de harinas animales'],
  },
  {
    id: 'vacunos-leche',
    species: 'Vacunos de leche',
    icon: Milk,
    stages: ['Guachera', 'Recría', 'Lactancia'],
    benefits: ['Sustitutos lácteos para terneros', 'Soporte a la producción de leche'],
  },
  {
    id: 'aves',
    species: 'Aves',
    icon: Bird,
    stages: ['Iniciador', 'Crecimiento', 'Postura'],
    benefits: ['Conversión alimenticia eficiente', 'Formulación por etapa productiva'],
  },
  {
    id: 'porcinos',
    species: 'Porcinos',
    icon: PiggyBank,
    stages: ['Lechones', 'Crecimiento', 'Terminación'],
    benefits: ['Desarrollo uniforme del lote', 'Soja desactivada de producción propia'],
  },
  {
    id: 'ovinos',
    species: 'Ovinos',
    icon: Wheat,
    stages: ['Corderos', 'Engorde', 'Reproductores'],
    benefits: ['Suplementación estratégica', 'Materias primas seleccionadas'],
  },
  {
    id: 'equinos',
    species: 'Equinos',
    icon: Trophy,
    stages: ['Mantenimiento', 'Trabajo', 'Deporte'],
    benefits: ['Energía para alto rendimiento', 'Fibra y digestibilidad'],
  },
  {
    id: 'conejos',
    species: 'Conejos',
    icon: Rabbit,
    stages: ['Gazapos', 'Engorde', 'Reproductoras'],
    benefits: ['Pellet de alta digestibilidad', 'Fórmula balanceada por etapa'],
  },
  {
    id: 'especial',
    species: 'Producción especial',
    icon: SlidersHorizontal,
    stages: ['A medida'],
    benefits: ['Formulaciones a pedido del productor', 'Asesoramiento del Departamento Técnico'],
  },
]


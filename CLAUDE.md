# CLAUDE.md — Proyecto Web Metrive S.A.

## 1. Contexto de Negocio y Marca
- **Empresa:** Metrive S.A. (Salto, Buenos Aires, Argentina — fundada en 1974).
- **Rubro:** Agroindustria y nutrición animal (alimentos balanceados, alimentos para mascotas, acopio de cereales y procesamiento de soja).
- **Eslogan:** *"Alimentos que alimentan tus ganancias."*
- **Diferenciales:** Certificación IRAM-ISO 9001:2008, laboratorio propio, planta de línea única para bovinos libre de harinas de origen animal e integración vertical.
- **Unidades y Marcas:**
  - **Alimentos Balanceados Metrive:** Vacunos (carne/leche), aves, porcinos, ovinos, equinos y conejos.
  - **Mascotas:** Sabrositos, Criadores (*"Para los que más saben de perros"*), Sabrofood y Hanko.
  - **Aceitera y Acopio:** Aceite de soja desgomado, expeller y almacenamiento de 120.000 toneladas.
- **Datos institucionales detallados:** Para direcciones exactas (Av. Antártida Argentina 325 / Ruta 31 y 191), teléfonos (`0 800 222 1093`) e historia completa, consultar los datos existentes en el código fuente antes de inventar copy.
- **Idioma:** Todo el copy visible en la UI va en español argentino neutro/profesional. Nombres de componentes, variables, interfaces y archivos van en inglés (respetando los archivos ya existentes).

## 2. Stack, Gestor de Paquetes y Comandos
- **Stack:** React + TypeScript + Vite + Tailwind CSS + React Router (`react-router-dom`) + Framer Motion.
- **Gestor de paquetes:** Usar **exclusivamente `npm`** (`package-lock.json`). Nunca ejecutar `pnpm` ni `yarn` ni generar lockfiles alternativos.
  - `npm run dev`: Servidor de desarrollo local.
  - `npm run build`: Validación de tipos (`tsc -b`) y compilación de producción. Es la única verificación automática: no hay linter ni tests.
  - `npm run preview`: Sirve el build de producción.
- **TypeScript:** Con `noUnusedLocals`/`noUnusedParameters`, cualquier import o variable sin usar rompe el build.

## 3. Arquitectura y Archivos Críticos
- `src/data/productos.ts`: Fuente única de verdad (*Single Source of Truth*) del catálogo de productos, marcas y rutas de assets. **No modificar su esquema de tipos ni estructura sin confirmación explícita.**
- `src/data/empresa.ts`: Datos institucionales (email de contacto, URL de Acceso Clientes, línea 0800, plantas, unidades, historia). Tiene TODOs pendientes con el email real y la URL del portal.
- `src/App.tsx`: Router con `/` y `/marcas` (cualquier otra ruta redirige a `/`). `ScrollManager` hace scroll a los anclas (`/#contacto`) al navegar y vuelve arriba al cambiar de ruta. `Navbar` y `SiteFooter` envuelven todas las páginas.
- `src/pages/HomePage.tsx`: Landing principal (`/`). Compone las secciones de `src/components/home/` separadas por `PawprintTrail`. Anclas de sección: `#inicio`, `#nosotros`, `#unidades`, `#historia`, `#ubicacion`, `#contacto`.
- `src/pages/MarcasPage.tsx`: Muro de marcas (`/marcas`, componente `ui/brand-wall.tsx`). La marca abierta se sincroniza con `?marca=` (acepta `?linea=` como alias heredado).
- `src/components/home/ContactSection.tsx`: Sin backend; al enviar arma un `mailto:` a `CONTACT_EMAIL`. Lee `?depto=` para preseleccionar el área.
- `src/components/`: `Navbar`, `SiteFooter`, `HomeHero`, `PawprintTrail`, `SectionHeading`, más `home/*` (secciones de la home) y `ui/*` (piezas reutilizables: `brand-wall`, `ExpandMap`, `photo-accordion`, `how-it-works`).
- **Código sin uso:** `PillNav`, `FallingKibbleScroll`, `Features`, `CTA` y `Footer` no se importan en ningún lado. No editarlos como si estuvieran en uso.

## 4. Lineamientos de Diseño, UI y Código
- **Paleta de colores:**
  - Fondo principal: Blanco hueso cálido (`#FAF7F2`).
  - Acento principal: Naranja institucional Metrive. Los tokens están en `src/index.css` bajo `@theme` (Tailwind v4, sin `tailwind.config`): `hueso`, `crema`, `carbon`, `carbon-soft`, `metrive`, `metrive-ink`, `font-display`. Usar esas clases; no inventar tonos genéricos nuevos.
  - Textos y contrastes: Tonos oscuros cálidos / carbón (evitar negro puro `#000000` si rompe la calidez editorial).
- **TypeScript estricto:** Prohibido usar `any`. Tipar todas las props, estructuras de productos y variantes de animación.
- **Modularidad:** Si un componente supera ~150–200 líneas o mezcla datos duros con UI, extraer los datos a `src/data/` y dividir subcomponentes en `src/components/`.
- **Responsive (Mobile-first):** Todo componente nuevo o editado debe funcionar correctamente desde mobile (`375px`) hasta desktop (`1280px+`).
- **Animaciones y assets:** Animar únicamente propiedades GPU-friendly (`transform`, `opacity`), aplicar `pointer-events-none` en capas decorativas de scroll (huellas, croquetas) para no bloquear clics y respetar `prefers-reduced-motion`.

## 5. Reglas de Eficiencia y Flujo de Trabajo
- **Respuestas telegráficas:** Sé directo y conciso. Sin saludos, introducciones ni explicaciones teóricas; al terminar, indicá únicamente qué archivos se crearon o modificaron.
- **Edición quirúrgica:** Usá siempre `Edit` para parchear líneas puntuales en lugar de reescribir archivos completos con `Write`.
- **Lectura mínima:** Antes de abrir un archivo grande, buscá la línea exacta con `Grep` y leé solo el bloque necesario.
- **Archivos ignorados:** Nunca leas ni analices `node_modules/`, `dist/`, `package-lock.json` ni binarios/imágenes dentro de `src/public/` (`.webp`, `.png`, `.jpg`, `.avif`).
- **Assets estáticos:** Viven en `src/public/` (`publicDir` en `vite.config.ts`) y se referencian desde la raíz, p. ej. `/productos/hanko_paquete.webp`. Preferir WebP para imágenes nuevas.
- **Verificación obligatoria:** Al finalizar cambios estructurales o de componentes, ejecutá `npm run build` (o `npx tsc --noEmit`) para confirmar que no queden errores antes de cerrar la tarea.

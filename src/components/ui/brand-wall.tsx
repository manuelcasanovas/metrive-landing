import { useEffect, useRef, useState, type CSSProperties } from 'react'

/*
 * Brand Wall — adapted from 21st.dev "Deck Rack Add To Cart".
 * One floating bag per brand over a veiled photo. Hover lifts a bag; click glides the camera in and a
 * frosted card fades up with the brand's details. No cart, rod, clips or wordmark from the original.
 *
 * The world (.bw-scene) is laid out once at the focused size (--bw-k = K) and the camera only ever scales
 * it DOWN (1/K on the wall, 1 when focused), so bags are rasterised at their largest size and the glide is
 * a compositor transform. Positions come from container units, so no layout reads are needed.
 * Landscape: one row of bags. Portrait (≤ 4/5): a 2×2 grid, and the card rises from the bottom.
 */

export interface WallArt {
  /** Visible artwork box inside the image canvas, in source pixels */
  x: number
  y: number
  w: number
  h: number
  /** Full canvas size */
  W: number
  H: number
}

export interface WallSpec {
  label: string
  metric: string
  detail: string
}

export interface WallBrand {
  id: string
  name: string
  claim: string
  image: string
  imageAlt: string
  art: WallArt
  specs: WallSpec[]
}

export interface BrandWallProps {
  brands: WallBrand[]
  /** Brand opened when the wall mounts (e.g. from ?marca=) */
  initialId?: string | null
  onSelect?: (id: string | null) => void
  backgroundSrc?: string
  title?: string
  hint?: string
  height?: string
  className?: string
}

// Wall positions in wall units: one row (landscape) and a 2×2 grid (portrait)
const ROW_X = [-30, -10, 10, 30]
const GRID = [
  [-16, -21],
  [16, -21],
  [-16, 21],
  [16, 21],
]

const P = 'cubic-bezier(.76,0,.24,1)'
const CSS =
  "@property --bw-p{syntax:'<number>';inherits:true;initial-value:0}" +
  '.bw-root{position:relative;width:100%;overflow:hidden;overflow:clip;container:bw/size;isolation:isolate;' +
  '--bw-ink:var(--color-carbon);--bw-soft:var(--color-carbon-soft);--bw-paper:var(--color-hueso);--bw-g:clamp(16px,3cqw,40px);' +
  'color:var(--bw-ink);background:var(--bw-paper);-webkit-font-smoothing:antialiased;user-select:none}' +
  '.bw-root img{max-width:none;display:block;pointer-events:none;-webkit-user-drag:none}' +
  '.bw-root :where(button){font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
  '.bw-root :where(button):focus-visible{outline:2px solid var(--color-metrive-ink);outline-offset:4px;border-radius:12px}' +
  // Photo background + light veil; it softly blurs while a brand is open
  '.bw-bg{position:absolute;inset:-24px;z-index:-1;background-size:cover;background-position:center;transform:scale(1.02);transition:filter .6s ease .5s}' +
  '.bw-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,var(--bw-paper),transparent 22%,transparent 72%,var(--bw-paper)),color-mix(in oklab,var(--bw-paper) 78%,transparent)}' +
  '.bw-root[data-on] .bw-bg{filter:blur(6px)}' +
  // Camera
  '.bw-scene{position:absolute;inset:0;--u:min(1cqw,1.55cqh);--bw-k:1.7;--bw-s:calc(1/var(--bw-k));--bw-sx:0;--bw-sy:4;--hl:24;' +
  '--bw-cx:var(--bw-cxl,0);--bw-cy:var(--bw-cyl,0);transform-origin:50% 50%;will-change:transform;' +
  'transform:translate(calc(var(--bw-sx)*1cqw - var(--bw-cx)*var(--u)*var(--bw-k)),calc(var(--bw-sy)*1cqh - var(--bw-cy)*var(--u)*var(--bw-k))) scale(var(--bw-s));' +
  'transition:transform 1.15s ' + P + '}' +
  '.bw-scene[data-on]{--bw-s:1;--bw-sx:-23;--bw-sy:2}' +
  '@container bw (max-aspect-ratio:4/5){.bw-scene{--u:1.2cqw;--bw-k:1.65;--hl:36;--bw-sy:6;--bw-cx:var(--bw-cxp,0);--bw-cy:var(--bw-cyp,0)}.bw-scene[data-on]{--bw-sx:0;--bw-sy:-22.3}}' +
  // Bags
  '.bw-board{--bw-p:0;--x:var(--xl);--y:var(--yl);--h:var(--hl);--w:calc(var(--h)*var(--r));position:absolute;z-index:2;' +
  'left:calc(50% + var(--x)*var(--u)*var(--bw-k));top:calc(50% + (var(--y) - .8*var(--bw-p))*var(--u)*var(--bw-k));' +
  'width:calc(var(--w)*(1 + .08*var(--bw-p))*var(--u)*var(--bw-k));height:calc(var(--h)*(1 + .08*var(--bw-p))*var(--u)*var(--bw-k));' +
  'transform:translate(-50%,-50%);transition:--bw-p .65s cubic-bezier(.3,1.35,.45,1)}' +
  '@container bw (max-aspect-ratio:4/5){.bw-board{--x:var(--xp);--y:var(--yp)}}' +
  '@media (hover:hover){.bw-board:hover{--bw-p:1}}' +
  '.bw-board:focus-visible{--bw-p:1}' +
  '.bw-board[data-sel]{--bw-p:1;z-index:3}' +
  '.bw-float{position:absolute;inset:0;animation:bw-float 4.6s ease-in-out infinite alternate;animation-delay:calc(var(--i)*-1.15s);transition:filter .25s ease,opacity .4s ease}' +
  '.bw-art{position:absolute;inset:0;overflow:hidden;filter:drop-shadow(0 calc(.6*var(--u)*var(--bw-k)) calc(.9*var(--u)*var(--bw-k)) rgba(28,25,23,.18))}' +
  '.bw-art img{position:absolute}' +
  // Floor shadow under each bag: shrinks as the bag rises
  '.bw-shadow{position:absolute;left:12%;right:12%;bottom:calc(-3.2*var(--u)*var(--bw-k));height:calc(1.6*var(--u)*var(--bw-k));border-radius:50%;' +
  'background:radial-gradient(closest-side,rgba(28,25,23,calc(.26 - .06*var(--bw-p))),transparent);animation:bw-shadow 4.6s ease-in-out infinite alternate;animation-delay:calc(var(--i)*-1.15s)}' +
  '@keyframes bw-float{from{transform:translateY(3%)}to{transform:translateY(-3%)}}' +
  '@keyframes bw-shadow{from{transform:scaleX(1);opacity:1}to{transform:scaleX(.82);opacity:.7}}' +
  '.bw-scene[data-on] .bw-board:not([data-sel]) .bw-float{filter:blur(3px);opacity:.75;transition:filter .5s ease 1.05s,opacity .5s ease 1.05s}' +
  // Heading + hint
  '.bw-head{position:absolute;z-index:6;left:0;right:0;top:calc(var(--bw-g) + 72px);text-align:center;padding:0 var(--bw-g);transition:opacity .4s ease,transform .4s ease}' +
  '.bw-root[data-on] .bw-head{opacity:0;transform:translateY(-8px);pointer-events:none}' +
  '.bw-title{margin:0;font-family:var(--font-display);font-weight:800;font-size:clamp(2rem,4.6cqw,3.4rem);line-height:1;letter-spacing:-.03em}' +
  '.bw-hint{margin:.8em 0 0;font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--bw-soft)}' +
  // Detail card
  '.bw-card{position:absolute;z-index:7;left:46cqw;top:52%;width:min(30rem,max(38cqw,19.5rem),54cqw - var(--bw-g));box-sizing:border-box;padding:clamp(20px,2.4cqw,34px);border-radius:24px;' +
  'background:color-mix(in oklab,#fff 68%,transparent);backdrop-filter:blur(22px) saturate(1.15);-webkit-backdrop-filter:blur(22px) saturate(1.15);' +
  'box-shadow:inset 0 0 0 1px rgba(255,255,255,.7),0 30px 60px -30px rgba(28,25,23,.35);' +
  'opacity:0;filter:blur(8px);transform:translate(0,calc(-50% + 18px));pointer-events:none;will-change:opacity,filter,transform;' +
  'transition:opacity .28s ease,filter .28s ease,transform .28s ease}' +
  '.bw-card[data-open]{opacity:1;filter:blur(0);transform:translate(0,-50%);pointer-events:auto;' +
  'transition:opacity .55s ease .8s,filter .6s ease .8s,transform .75s cubic-bezier(.2,.8,.2,1) .8s}' +
  '@container bw (max-aspect-ratio:4/5){.bw-card{left:var(--bw-g);right:var(--bw-g);top:auto;bottom:var(--bw-g);width:auto;transform:translate(0,18px)}.bw-card[data-open]{transform:translate(0,0)}}' +
  '.bw-eyebrow{margin:0;font-size:11px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--color-metrive-ink)}' +
  '.bw-name{margin:.3em 0 0;font-family:var(--font-display);font-weight:800;font-size:clamp(2rem,4cqw,3.2rem);line-height:1;letter-spacing:-.03em}' +
  '.bw-claim{margin:.7em 0 0;font-size:15px;font-weight:500;line-height:1.45;color:var(--bw-soft)}' +
  '.bw-specs{margin:1.2em 0 0;display:grid;grid-template-columns:auto 1fr;column-gap:1.6em;row-gap:.7em;font-size:13px;line-height:1.35}' +
  '.bw-specs dt{font-size:10px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--bw-soft);padding-top:.2em}' +
  '.bw-specs dd{margin:0}' +
  '.bw-specs strong{display:block;font-weight:700;color:var(--bw-ink)}' +
  '.bw-specs span{color:var(--bw-soft)}' +
  '.bw-back{margin-top:1.4em;min-height:44px;display:inline-flex;align-items:center;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--bw-soft);transition:color .2s ease}' +
  '.bw-back:hover{color:var(--color-metrive-ink)}' +
  '.bw-card[data-open] .bw-st{animation:bw-up .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(.85s + var(--i)*55ms)}' +
  '@keyframes bw-up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}' +
  '@container bw (max-aspect-ratio:4/5){.bw-specs{font-size:12px;row-gap:.5em}.bw-claim{font-size:14px}}' +
  '@media (prefers-reduced-motion:reduce){.bw-scene,.bw-board,.bw-card,.bw-card[data-open],.bw-bg,.bw-float,.bw-head{transition-duration:.01s;transition-delay:0s}' +
  '.bw-float,.bw-shadow,.bw-card[data-open] .bw-st{animation:none}}'

type Vars = CSSProperties & Record<`--${string}`, string | number>

export default function BrandWall({
  brands,
  initialId,
  onSelect,
  backgroundSrc = '/productos/marcas_background.webp',
  title = 'Nuestras marcas',
  hint = 'Tocá una marca para ver su detalle',
  height = 'max(620px, 100svh)',
  className = '',
}: BrandWallProps) {
  const [sel, setSel] = useState<number | null>(null)
  // The card stays mounted (inert while closed) so its frosted layer exists before the first reveal
  const [card, setCard] = useState<number>(0)
  const [open, setOpen] = useState(false)
  const timer = useRef(0)
  const boards = useRef<(HTMLButtonElement | null)[]>([])
  const cardEl = useRef<HTMLDivElement | null>(null)
  const backBtn = useRef<HTMLButtonElement | null>(null)

  const wait = (ms: number) => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms)

  const focus = (i: number) => {
    if (i === sel && open) return
    window.clearTimeout(timer.current)
    const go = () => {
      setSel(i)
      setCard(i)
      setOpen(true)
      onSelect?.(brands[i].id)
    }
    if (open) {
      setOpen(false)
      timer.current = window.setTimeout(go, wait(300))
    } else go()
  }

  const close = () => {
    if (sel === null) return
    window.clearTimeout(timer.current)
    const was = sel
    setOpen(false)
    onSelect?.(null)
    timer.current = window.setTimeout(() => {
      setSel(null)
      boards.current[was]?.focus({ preventScroll: true })
    }, wait(260))
  }

  // Deep link: open the requested brand once, after a beat so the camera glide is visible
  useEffect(() => {
    const i = brands.findIndex((b) => b.id === initialId)
    if (i < 0) return
    const t = window.setTimeout(() => focus(i), wait(350))
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  useEffect(() => () => window.clearTimeout(timer.current), [])
  // inert keeps the closed card out of the tab order (set by hand: React 18 and 19 disagree on the prop)
  useEffect(() => {
    cardEl.current?.toggleAttribute('inert', !open)
  }, [open])
  useEffect(() => {
    if (!open) return
    const t = window.setTimeout(() => backBtn.current?.focus({ preventScroll: true }), wait(900))
    return () => window.clearTimeout(t)
  }, [open, card])

  const b = brands[card]
  const on = sel !== null ? '' : undefined
  const pos = (i: number) => ({ xl: ROW_X[i] ?? 0, xp: GRID[i]?.[0] ?? 0, yp: GRID[i]?.[1] ?? 0 })
  const focused = sel === null ? null : pos(sel)

  return (
    <div className={`bw-root ${className}`} style={{ height }} data-on={on}>
      <style>{CSS}</style>
      <div aria-hidden="true" className="bw-bg" style={{ backgroundImage: `url('${backgroundSrc}')` }} />

      <div
        className="bw-scene"
        data-on={on}
        style={
          {
            '--bw-cxl': focused?.xl ?? 0,
            '--bw-cxp': focused?.xp ?? 0,
            '--bw-cyp': focused?.yp ?? 0,
          } as Vars
        }
        onClick={close}
      >
        {brands.map((brand, i) => {
          const { xl, xp, yp } = pos(i)
          const { art } = brand
          return (
            <button
              key={brand.id}
              ref={(el) => {
                boards.current[i] = el
              }}
              type="button"
              className="bw-board"
              data-sel={sel === i ? '' : undefined}
              style={{ '--xl': xl, '--yl': 0, '--xp': xp, '--yp': yp, '--r': art.w / art.h, '--i': i } as Vars}
              aria-label={`${brand.name}: ver detalle`}
              aria-expanded={sel === i}
              onClick={(e) => {
                e.stopPropagation()
                focus(i)
              }}
            >
              <span className="bw-shadow" aria-hidden="true" />
              <span className="bw-float">
                <span className="bw-art">
                  {/* Window sized to the visible artwork; the padded image is offset inside it */}
                  <img
                    src={brand.image}
                    alt=""
                    draggable={false}
                    style={{
                      width: `${(art.W / art.w) * 100}%`,
                      left: `${(-art.x / art.w) * 100}%`,
                      top: `${(-art.y / art.h) * 100}%`,
                    }}
                  />
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <header className="bw-head">
        <h1 className="bw-title">{title}</h1>
        <p className="bw-hint">{hint}</p>
      </header>

      <div
        className="bw-card"
        data-open={open ? '' : undefined}
        role="dialog"
        aria-label={b?.name ?? 'Marca'}
        aria-hidden={!open}
        ref={cardEl}
      >
        {b && (
          <div key={b.id}>
            <p className="bw-eyebrow bw-st" style={{ '--i': 0 } as Vars}>
              Metrive · Marca {String(card + 1).padStart(2, '0')}
            </p>
            <h2 className="bw-name bw-st" style={{ '--i': 1 } as Vars}>
              {b.name}
            </h2>
            <p className="bw-claim bw-st" style={{ '--i': 2 } as Vars}>
              {b.claim}
            </p>
            <dl className="bw-specs bw-st" style={{ '--i': 3 } as Vars}>
              {b.specs.map((s) => (
                <div key={s.label} style={{ display: 'contents' }}>
                  <dt>{s.label}</dt>
                  <dd>
                    <strong>{s.metric}</strong>
                    <span>{s.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <button ref={backBtn} type="button" className="bw-back bw-st" style={{ '--i': 4 } as Vars} onClick={close}>
              ← Volver a las marcas
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

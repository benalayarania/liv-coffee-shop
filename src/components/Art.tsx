import type { Item } from '@/lib/menu'

/** Plaster ceiling rosette in relief: each line is drawn twice, a light edge and a shadow edge. */
export function Rosette({ petals = 12, className, flat }: { petals?: number; className?: string; flat?: boolean }) {
  const rings = [96, 88, 62, 34, 12]
  const body = (
    <>
      {rings.map((r) => <circle key={r} r={r} />)}
      {Array.from({ length: petals }, (_, k) => (
        <g key={k} transform={`rotate(${(360 / petals) * k})`}>
          <path d="M0-34C-13-44-13-54 0-62 13-54 13-44 0-34Z" />
          <path d="M0-64C-9-70-8-80 0-86 8-80 9-70 0-64Z" />
          <path d="M0-12C-6-18-6-27 0-33 6-27 6-18 0-12Z" />
        </g>
      ))}
    </>
  )
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true" fill="none" strokeWidth="2.2">
      {!flat && <circle r="96" fill="#fff" fillOpacity=".14" />}
      <g stroke="#2a1a11" strokeOpacity=".2" transform="translate(1.3 1.7)">{body}</g>
      <g stroke="#fff" strokeOpacity=".8">{body}</g>
    </svg>
  )
}

const leaf = 'M0 30C-5 22-24 18-24 4-24-6-12-8-8-2-12-14-4-20 0-12 4-20 12-14 8-2 12-8 24-6 24 4 24 18 5 22 0 30Z'

/** Latte seen from above, with poured milk. */
export function CupTop({ colors, className }: { colors: [string, string]; className?: string }) {
  return (
    <svg viewBox="-60 -60 120 120" className={className} aria-hidden="true">
      <ellipse cx="4" cy="7" rx="50" ry="49" fill="#2a1a11" opacity=".16" />
      <circle r="49" fill="#efe6d8" />
      <circle r="49" fill="none" stroke="#fff" strokeWidth="2" opacity=".8" />
      <circle r="41" fill="#2a1a11" opacity=".18" />
      <circle r="40" cy="1" fill={colors[0]} />
      {colors[0] !== colors[1] && (
        <g fill={colors[1]} transform="translate(0 -2)">
          <path d={leaf} />
          <path d="M0 22V-8" stroke={colors[0]} strokeWidth="2" />
          <path d="M0 16C-7 12-15 10-17 4M0 16C7 12 15 10 17 4M0 5C-4 2-5 0-5-4M0 5C4 2 5 0 5-4" stroke={colors[0]} strokeWidth="2" fill="none" />
        </g>
      )}
    </svg>
  )
}

export function Drawing({ item, className }: { item: Pick<Item, 'id' | 'kind' | 'colors'>; className?: string }) {
  const [a, b] = item.colors
  if (item.kind === 'cup') return <CupTop colors={item.colors} className={className} />
  const g = `g-${item.id}`
  return (
    <svg viewBox="-60 -60 120 120" className={className} aria-hidden="true">
      {item.kind === 'glass' && (
        <>
          <defs>
            <linearGradient id={g} x1="0" y1="1" x2="0" y2="0">
              <stop offset=".32" stopColor={a} />
              <stop offset=".62" stopColor={b} />
            </linearGradient>
          </defs>
          <ellipse cx="6" cy="50" rx="30" ry="6" fill="#2a1a11" opacity=".16" />
          <path d="M14-56 4 34" stroke="#2a1a11" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M-27-40H27L21 44Q20 50 14 50H-14Q-20 50-21 44Z" fill="#fff" opacity=".65" />
          <path d="M-24-28H24L18.5 41Q18 46 13 46H-13Q-18 46-18.500 41Z" fill={`url(#${g})`} />
          <g fill="#fff" opacity=".42">
            <rect x="-17" y="-26" width="15" height="15" rx="3" transform="rotate(-12 -10 -18)" />
            <rect x="3" y="-20" width="14" height="14" rx="3" transform="rotate(16 10 -13)" />
            <rect x="-9" y="-8" width="13" height="13" rx="3" transform="rotate(30 -3 -2)" />
          </g>
          <path d="M-20-36-15 40" stroke="#fff" strokeWidth="3" opacity=".7" strokeLinecap="round" />
        </>
      )}
      {item.kind === 'cookie' && (
        <>
          <ellipse cx="4" cy="8" rx="44" ry="42" fill="#2a1a11" opacity=".15" />
          <path d="M0-43C14-45 24-36 32-30 43-20 43-8 43 3 42 18 35 28 25 35 15 43 4 42-6 42-20 42-30 33-37 23-44 12-43 0-41-11-38-25-28-33-18-39-12-42-6-42 0-43Z" fill={a} />
          {[[-18, -18, 7], [12, -22, 8], [24, 2, 6], [-2, 2, 9], [-24, 10, 6], [10, 23, 8], [-10, 27, 5]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={b} />)}
          <path d="M-33-12C-29-26-18-34-6-35" stroke="#fff" strokeWidth="3" opacity=".45" fill="none" strokeLinecap="round" />
        </>
      )}
      {item.kind === 'cake' && (
        <>
          <ellipse cx="5" cy="36" rx="46" ry="8" fill="#2a1a11" opacity=".15" />
          <path d="M-38 34V-8C-40-28-20-34 0-34S40-28 38-8V34Q38 38 34 38H-34Q-38 38-38 34Z" fill={b} />
          <path d="M-32 32V-6C-33-22-16-27 0-27S33-22 32-6V32Z" fill={a} />
          <path d="M-20 18C-10 2-4 22 6 6S20-4 24-10" stroke={b} strokeWidth="8" fill="none" strokeLinecap="round" opacity=".85" />
        </>
      )}
      {item.kind === 'muffin' && (
        <>
          <ellipse cx="4" cy="40" rx="34" ry="7" fill="#2a1a11" opacity=".15" />
          <path d="M-30 0H30L22 40H-22Z" fill="#6b4326" />
          <path d="M-18 2-13 38M-6 2-4 38M6 2 4 38M18 2 13 38" stroke="#2a1a11" strokeWidth="2" opacity=".35" />
          <path d="M-38 2C-42-22-20-38 0-38S42-22 38 2C34 12-34 12-38 2Z" fill={a} />
          {[[-18, -10, 5], [2, -24, 6], [18, -8, 5], [-4, -4, 4], [-14, -26, 3.500]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={b} />)}
        </>
      )}
      {item.kind === 'bag' && (
        <>
          <ellipse cx="5" cy="48" rx="34" ry="6" fill="#2a1a11" opacity=".15" />
          <path d="M-28-44H28V44Q28 48 24 48H-24Q-28 48-28 44Z" fill="#e0cdb0" />
          <path d="M-28-44H28V-32H-28Z" fill="#c9b08c" />
          <rect x="-18" y="-16" width="36" height="42" rx="3" fill={a} />
          <circle cy="5" r="9" fill={b} />
        </>
      )}
    </svg>
  )
}

export type SceneId = 'ceiling' | 'bar' | 'tray' | 'window'
export const scenes: SceneId[] = ['bar', 'tray', 'ceiling', 'window']

function Nested({ x, y, s, children }: { x: number; y: number; s: number; children: React.ReactNode }) {
  return <svg x={x - s / 2} y={y - s / 2} width={s} height={s}>{children}</svg>
}

/** Four drawn views of the room. Light always comes from the windows on the left. */
export function Scene({ id, className }: { id: SceneId; className?: string }) {
  const p = `sc-${id}`
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${p}-wall`} x1="0" x2="1"><stop stopColor="#f7f1e6" /><stop offset="1" stopColor="#d8c6a6" /></linearGradient>
        <linearGradient id={`${p}-glow`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffd98a" /><stop offset=".5" stopColor="#e8d3ac" /><stop offset="1" stopColor="#cdb890" /></linearGradient>
        <linearGradient id={`${p}-wood`} x1="0" x2="1"><stop stopColor="#b5834f" /><stop offset="1" stopColor="#7d5029" /></linearGradient>
        <linearGradient id={`${p}-stone`} x1="0" x2="1"><stop stopColor="#dcc8a2" /><stop offset="1" stopColor="#ab9165" /></linearGradient>
      </defs>
      {id === 'ceiling' && (
        <>
          <rect width="800" height="600" fill="#e9e1d4" />
          <path d="M0 0H800V600H520L0 180Z" fill="#f3ede3" />
          {[[170, 150, 270, 12], [440, 110, 170, 10], [650, 210, 310, 16], [330, 360, 250, 14], [90, 430, 150, 8], [560, 490, 230, 12], [760, 480, 140, 8], [230, 580, 150, 10]].map(([x, y, s, n]) => (
            <Nested key={`${x}${y}`} x={x} y={y} s={s}><Rosette petals={n} /></Nested>
          ))}
        </>
      )}
      {id === 'bar' && (
        <>
          <rect width="800" height="600" fill={`url(#${p}-wall)`} />
          <path d="M0 0H800V120L0 60Z" fill="#f8f4ec" />
          {[[130, 40, 90], [330, 48, 130], [560, 60, 100], [720, 60, 120]].map(([x, y, s]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(1 .42)`}><Nested x={0} y={0} s={s}><Rosette /></Nested></g>
          ))}
          <path d="M60 60H150V600H60Z" fill={`url(#${p}-stone)`} />
          <path d="M75 120h30M90 210h40M70 300h26M100 390h34M78 470h30" stroke="#8d7449" strokeWidth="4" strokeLinecap="round" opacity=".5" />
          <path d="M420 190H800V204H420Z" fill="#8a5c33" />
          <path d="M420 204H800V226H420Z" fill="#ffdf9b" opacity=".8" />
          {[450, 490, 530, 580, 620, 670, 710, 750].map((x, k) => <path key={x} d={`M${x - 12} ${160 - (k % 3) * 6}H${x + 12}L${x + 8} 190H${x - 8}Z`} fill={['#f2e8d8', '#b79ad0', '#f2e8d8', '#a9bf6e', '#f2e8d8', '#6b4326', '#e9b44c', '#f2e8d8'][k]} />)}
          <path d="M470 268H640V352H470Z" fill="#2b2420" /><path d="M484 282H626V306H484Z" fill="#8d8680" /><circle cx="510" cy="330" r="9" fill="#d9b36a" /><circle cx="600" cy="330" r="9" fill="#d9b36a" />
          <path d="M230 350C420 330 600 350 800 350V378C600 378 420 362 226 384Z" fill="#fbf6ec" />
          <path d="M232 384C420 362 600 378 800 378V560C600 560 420 560 262 580 236 520 230 440 232 384Z" fill={`url(#${p}-glow)`} />
          {[310, 400, 500, 610, 720].map((x) => <path key={x} d={`M${x} 382V566`} stroke="#b59c6c" strokeWidth="2" opacity=".5" />)}
          {[340, 520, 690].map((x) => (
            <g key={x}><ellipse cx={x} cy="452" rx="46" ry="11" fill={`url(#${p}-wood)`} /><path d={`M${x - 34} 458 ${x - 46} 596M${x + 34} 458 ${x + 46} 596M${x - 40} 530H${x + 40}`} stroke="#55331a" strokeWidth="10" strokeLinecap="round" /></g>
          ))}
          <path d="M150 600 262 580C420 560 600 560 800 560V600Z" fill="#cdbfa8" />
        </>
      )}
      {id === 'tray' && (
        <>
          <rect width="800" height="600" fill="#e2d3bd" />
          {Array.from({ length: 60 }, (_, k) => {
            const x = (k * 137) % 800, y = (k * 223) % 600, r = 8 + ((k * 7) % 22)
            return <path key={k} d={`M${x} ${y}l${r} ${-r * 0.4} ${r * 0.7} ${r * 0.8} ${-r * 0.9} ${r * 0.7}Z`} fill={['#c9ad8c', '#b98b6d', '#f0e6d6', '#a98f74'][k % 4]} />
          })}
          <ellipse cx="424" cy="330" rx="310" ry="262" fill="#2a1a11" opacity=".22" />
          <circle cx="400" cy="300" r="270" fill={`url(#${p}-wood)`} />
          <circle cx="400" cy="300" r="244" fill="#99683a" />
          <path d="M190 230C300 210 500 250 610 220M170 310C300 290 480 330 630 300M200 400C320 380 500 420 600 385" stroke="#7d5029" strokeWidth="5" fill="none" opacity=".55" />
          <Nested x={400} y={185} s={250}><CupTop colors={['#a9bf6e', '#f5ebdd']} /></Nested>
          <Nested x={290} y={375} s={250}><CupTop colors={['#b79ad0', '#f5ebdd']} /></Nested>
          <Nested x={512} y={375} s={250}><CupTop colors={['#e9b44c', '#f5ebdd']} /></Nested>
        </>
      )}
      {id === 'window' && (
        <>
          <rect width="800" height="600" fill={`url(#${p}-wall)`} />
          <path d="M40 60H470V470H40Z" fill="#bcd2c4" /><path d="M40 300C120 250 170 330 260 280S400 290 470 260V470H40Z" fill="#8fae8c" />
          <path d="M255 60V470M40 200H470" stroke="#fbf6ec" strokeWidth="10" />
          {[40, 88, 136, 330, 378, 426].map((x, k) => <path key={x} d={`M${x} 40C${x + 10} 200 ${x - 8} 360 ${x + 6} 500H${x + 56}C${x + 40} 360 ${x + 58} 200 ${x + 48} 40Z`} fill="#fff" opacity={k % 2 ? 0.72 : 0.86} />)}
          <path d="M520 0H660V600H520Z" fill={`url(#${p}-stone)`} />
          <path d="M540 80h46M590 170h40M548 260h30M580 350h52M546 440h40" stroke="#8d7449" strokeWidth="5" strokeLinecap="round" opacity=".5" />
          <path d="M0 500H800V600H0Z" fill="#cdbfa8" /><path d="M0 600 190 500H430L330 600Z" fill="#f3e6c8" opacity=".75" />
          <ellipse cx="400" cy="574" rx="190" ry="18" fill="#2a1a11" opacity=".2" />
          <path d="M372 410H428L446 574H354Z" fill="#7d5029" /><path d="M372 410H396L384 574H354Z" fill="#a8744a" />
          <ellipse cx="400" cy="404" rx="220" ry="44" fill="#7d5029" /><ellipse cx="400" cy="394" rx="220" ry="42" fill="#c08c58" />
          <path d="M330 374 452 362 468 378 340 394Z" fill="#f5ebdd" /><path d="M338 362 446 354 462 368 346 380Z" fill="#c9547a" />
          <path d="M520 352H566L560 390Q543 398 526 390Z" fill="#f5ebdd" /><ellipse cx="543" cy="352" rx="23" ry="6" fill="#a9bf6e" />
          {[150, 690].map((x) => <g key={x}><ellipse cx={x} cy="470" rx="56" ry="13" fill={`url(#${p}-wood)`} /><path d={`M${x - 40} 476 ${x - 54} 596M${x + 40} 476 ${x + 54} 596M${x - 47} 540H${x + 47}`} stroke="#55331a" strokeWidth="11" strokeLinecap="round" /></g>)}
        </>
      )}
    </svg>
  )
}

/** Numbers each path command takes. */
const ARGS: Record<string, number> = {m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0}

interface Subpath {
  d: string
  min: number
  max: number
}

/** Splits path data into its closed shapes, each rewritten to start at an absolute point. */
function subpaths(d: string): Subpath[] {
  const shapes: Subpath[] = []
  let shape: Subpath | null = null
  let [x, y, startX, startY] = [0, 0, 0, 0]

  for (const [, command, text] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    let type = command.toLowerCase()
    const size = ARGS[type]
    if (size === undefined) return []
    const relative = command === type
    const values = type === 'a' ? arcNumbers(text) : (text.match(/-?(?:\d*\.\d+|\d+\.?)/g) ?? []).map(Number)

    if (type === 'z') {
      if (shape) shape.d += 'Z'
      ;[x, y] = [startX, startY]
      continue
    }

    for (let i = 0; i + size <= values.length; i += size) {
      const args = values.slice(i, i + size)
      const [baseX, baseY] = relative ? [x, y] : [0, 0]

      if (type === 'm') {
        x = startX = baseX + args[0]
        y = startY = baseY + args[1]
        shape = {d: `M${x} ${y}`, min: x, max: x}
        shapes.push(shape)
        // Further pairs after a move are lines.
        type = 'l'
        continue
      }
      if (!shape) return []

      shape.d += `${relative ? type : type.toUpperCase()}${args.join(' ')}`
      // Control points are close enough for telling letters apart.
      const xs = type === 'v' ? [] : type === 'h' || type === 'a' ? [args[size === 7 ? 5 : 0]] : args.filter((_, index) => index % 2 === 0)
      for (const value of xs) {
        shape.min = Math.min(shape.min, baseX + value)
        shape.max = Math.max(shape.max, baseX + value)
      }
      if (type !== 'v') x = baseX + (type === 'h' ? args[0] : args[size - 2])
      if (type !== 'h') y = baseY + args[size - 1]
    }
  }
  return shapes
}

/** Arc flags may be written without separators ("0 01.5.5"), so arcs need their own reading. */
function arcNumbers(text: string) {
  const values: number[] = []
  let rest = text
  while (rest.trim()) {
    const flag = values.length % 7 === 3 || values.length % 7 === 4
    const match = /^[\s,]*/.exec(rest)![0]
    rest = rest.slice(match.length)
    const number = (flag ? /^[01]/ : /^-?(?:\d*\.\d+|\d+\.?)/).exec(rest)?.[0]
    if (!number) break
    values.push(Number(number))
    rest = rest.slice(number.length)
  }
  return values
}

export interface SvgLetters {
  viewBox: string
  /** One path per letter (or symbol), from left to right. */
  letters: string[]
}

/**
 * Splits a logo SVG into its letters, so each can move by itself. Shapes that overlap sideways
 * (the hole in an "o", the parts of a symbol) stay together. Returns null when it can't be split.
 */
export function splitSvgLetters(svg: string): SvgLetters | null {
  const root = /<svg[^>]*>/.exec(svg)?.[0]
  if (!root) return null
  const [width, height] = ['width', 'height'].map((name) => Number(new RegExp(`\\s${name}="([\\d.]+)`).exec(root)?.[1]))
  const viewBox = /\sviewBox="([\d\s.,-]+)"/.exec(root)?.[1] ?? (width && height ? `0 0 ${width} ${height}` : null)
  if (!viewBox) return null

  // Clip paths and masks are not part of the drawing.
  const drawing = svg.replace(/<(defs|clipPath|mask)[\s\S]*?<\/\1>/g, '')
  const shapes = [...drawing.matchAll(/<path[^>]*?\sd="([^"]+)"/g)]
    .flatMap(([, d]) => subpaths(d))
    .sort((a, b) => a.min - b.min)

  const letters: Subpath[] = []
  for (const shape of shapes) {
    const last = letters.at(-1)
    if (last && shape.min < last.max) {
      last.d += shape.d
      last.max = Math.max(last.max, shape.max)
    } else {
      letters.push({...shape})
    }
  }
  return letters.length > 1 ? {viewBox, letters: letters.map((letter) => letter.d)} : null
}

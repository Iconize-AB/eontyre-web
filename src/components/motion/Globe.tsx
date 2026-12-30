'use client'

import {useEffect, useRef} from 'react'

/** Black and white world map (longitude × latitude), drawn from Natural Earth's public-domain coastlines. */
const LAND_MAP = '/globe-land.png'

/** Radians per second, and the resting angles. Starts over the Americas and the Atlantic. */
const SPIN = 0.035
const TILT = (18 * Math.PI) / 180
const MAX_TILT = (70 * Math.PI) / 180
const START = (50 * Math.PI) / 180

const ENTRANCE_MS = 3500

const VERTEX = `#version 300 es
in vec3 place;
in vec3 traits; // x: random 0–1, y: 1 on a coast, z: 1 on land
uniform mat3 turn;
uniform vec2 scale;
uniform float dot_size, form, time, hover, morph;
uniform vec3 pointer;
out vec3 tone;

const float PI = 3.14159265;

/** Where this dot sits on the tyre: around the wheel by longitude, around the profile by latitude. */
vec3 tyre(vec3 q) {
  float around = atan(q.x, q.z) + time * 0.25;
  float profile = asin(clamp(q.y, -1.0, 1.0)) * 2.0;
  float outward = cos(profile);
  // Grooves in the tread, which faces outward.
  float groove = outward > 0.35 && sin(around * 38.0 + sin(profile * 3.0) * 1.2) > 0.55 ? 0.9 : 1.0;
  float radius = 0.56 + 0.27 * outward * groove;
  vec3 t = vec3(radius * cos(around), radius * sin(around), 0.24 * sin(profile));
  // Turned to show both the tread and the sidewall.
  float a = -0.62, b = 0.28;
  t = vec3(t.x * cos(a) + t.z * sin(a), t.y, -t.x * sin(a) + t.z * cos(a));
  return vec3(t.x, t.y * cos(b) - t.z * sin(b), t.y * sin(b) + t.z * cos(b));
}

void main() {
  // Dots grow out from the middle, some a little later than others.
  float grown = 1.0 - pow(1.0 - clamp(form * 1.5 - traits.x * 0.5, 0.0, 1.0), 3.0);
  float m = smoothstep(0.0, 1.0, clamp(morph * 1.5 - traits.x * 0.5, 0.0, 1.0));
  vec3 p = mix(turn * place * grown, tyre(place), m);
  // Ocean dots only take part in the tyre.
  float present = mix(traits.z, 1.0, m);

  // A ripple in orange around the mouse, on the near side only.
  float away = distance(p, pointer);
  float ripple = hover * smoothstep(0.5, 0.0, away) * step(0.0, p.z) * (0.55 + 0.45 * sin(away * 31.0 - time * 3.0));
  p *= 1.0 + 0.02 * ripple;

  float near = smoothstep(-0.12, 0.2, p.z);
  vec3 grey = vec3(0.24) * mix(0.22, 1.0, near) * mix(0.72, 1.05, fract(traits.x * 3.7));
  tone = mix(grey, vec3(0.85, 0.36, 0.04), ripple * 0.5) * smoothstep(0.0, 0.35, grown) * present;

  float depth = 4.0 / (4.0 - p.z);
  gl_Position = vec4(p.xy * scale * depth, 0.0, 1.0);
  gl_PointSize = present * dot_size * depth * mix(0.45, 1.05, fract(traits.x * 7.3)) * (1.0 + 0.5 * traits.y) * (1.0 + 0.3 * ripple);
}`

const FRAGMENT = `#version 300 es
precision mediump float;
in vec3 tone;
out vec4 color;

void main() {
  float alpha = 1.0 - smoothstep(0.35, 0.5, distance(gl_PointCoord, vec2(0.5)));
  color = vec4(tone, 1.0) * alpha;
}`

/** A random-looking number from 0 to 1 that is the same on every visit. */
const noise = (seed: number) => Math.abs(Math.sin(seed * 12.9898) * 43758.5453) % 1

/** Evenly spread dots on a sphere: x, y, z, random, coast, land. Ocean dots are only kept for the tyre. */
async function sphereDots(count: number, withOcean: boolean) {
  const image = new Image()
  image.src = LAND_MAP
  await image.decode()
  const {width, height} = image
  const canvas = new OffscreenCanvas(width, height)
  const context = canvas.getContext('2d')!
  context.drawImage(image, 0, 0)
  const pixels = context.getImageData(0, 0, width, height).data
  const isLand = (x: number, y: number) =>
    pixels[(Math.min(Math.max(y, 0), height - 1) * width + ((x + width) % width)) * 4] > 127

  const dots: number[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    // Nudged out of line at random, or the even spacing shows up as a pattern.
    const y = 1 - (2 * (i + 0.5 + (noise(i) - 0.5) * 220)) / count
    if (Math.abs(y) >= 1) continue
    const radius = Math.sqrt(1 - y * y)
    const angle = i * golden + ((noise(i + 0.5) - 0.5) * 0.008) / radius
    const [x, z] = [Math.sin(angle) * radius, Math.cos(angle) * radius]
    const column = Math.floor((Math.atan2(x, z) / (2 * Math.PI) + 0.5) * width)
    const row = Math.floor((Math.acos(y) / Math.PI) * height)
    const land = isLand(column, row)
    if (!land) {
      if (withOcean) dots.push(x, y, z, noise(i + 0.25), 0, 0)
      continue
    }
    // About one degree away; wider near the poles, where the map is stretched.
    const reach = Math.round(4 / Math.max(radius, 0.15))
    const coast = !isLand(column - reach, row) || !isLand(column + reach, row) || !isLand(column, row - 4) || !isLand(column, row + 4)
    dots.push(x, y, z, noise(i + 0.25), coast ? 1 : 0, 1)
  }
  return new Float32Array(dots)
}

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

/**
 * A slowly turning globe of dots that fills its positioned parent. The mouse leaves an orange ripple and can drag it.
 * With `morph`, it turns into a tyre while the nearest `[data-morph-track]` ancestor scrolls by.
 * Decorative: it only loads and runs while near the screen, and stands still with reduced motion.
 */
export function Globe({className = '', morph = false}: {className?: string; morph?: boolean}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let stop: (() => void) | undefined
    let cancelled = false

    const observer = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        // Phones get fewer dots; they are also closer together there.
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const dots = await sphereDots(window.innerWidth < 768 ? 45000 : 90000, morph && !still).catch(() => null)
        if (dots && !cancelled) stop = run(canvas, dots, morph && !still)
      },
      {rootMargin: '400px'},
    )
    observer.observe(canvas)
    return () => {
      cancelled = true
      observer.disconnect()
      stop?.()
    }
  }, [morph])

  return <canvas ref={ref} aria-hidden="true" className={`cursor-grab touch-pan-y active:cursor-grabbing ${className}`} />
}

/** Draws the globe until the returned function is called. Without WebGL 2 nothing is drawn. */
function run(canvas: HTMLCanvasElement, dots: Float32Array, morphs: boolean) {
  const gl = canvas.getContext('webgl2', {alpha: true, antialias: false, depth: false, powerPreference: 'low-power'})
  const program = gl && createProgram(gl)
  if (!gl || !program) return () => {}

  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, dots, gl.STATIC_DRAW)
  for (const [name, size, offset] of [
    ['place', 3, 0],
    ['traits', 3, 12],
  ] as const) {
    const location = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 24, offset)
  }
  // The brightest dot wins, so crowded places don't turn white.
  gl.enable(gl.BLEND)
  gl.blendEquation(gl.MAX)
  const uniform = Object.fromEntries(
    ['turn', 'scale', 'dot_size', 'form', 'time', 'hover', 'pointer', 'morph'].map((name) => [name, gl.getUniformLocation(program, name)]),
  )

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // The globe's radius as a share of the canvas height; perspective makes it look a little larger.
  const RADIUS = 0.79
  let angle = START
  let tilt = TILT
  let push = 0
  let form = still ? 1 : 0
  let hover = 0
  let hovering = false
  let morph = 0
  // How far the pinned hero has scrolled: 0 is the globe, 1 the tyre.
  const track = morphs ? canvas.closest<HTMLElement>('[data-morph-track]') : null
  const readMorph = () => {
    if (!track) return 0
    const rect = track.getBoundingClientRect()
    const room = rect.height - window.innerHeight
    return room > 0 ? Math.min(Math.max(-rect.top / room, 0), 1) : 0
  }
  let pointer: {x: number; y: number} | null = null
  let drag: {x: number; y: number} | null = null
  let frame = 0
  let last = 0
  let visible = false

  const draw = (now: number) => {
    const aspect = canvas.width / canvas.height
    const [sa, ca, st, ct] = [Math.sin(angle), Math.cos(angle), Math.sin(tilt), Math.cos(tilt)]
    // Turn around the poles, then tip towards the viewer (column by column).
    gl.uniformMatrix3fv(uniform.turn, false, [ca, st * sa, -ct * sa, 0, ct, st, sa, -st * ca, ct * ca])
    gl.uniform2f(uniform.scale, RADIUS / aspect, RADIUS)
    gl.uniform1f(uniform.dot_size, canvas.height / 185)
    gl.uniform1f(uniform.form, form)
    gl.uniform1f(uniform.time, now / 1000)
    gl.uniform1f(uniform.hover, hover * (1 - morph))
    gl.uniform1f(uniform.morph, morph)
    if (pointer) {
      const [x, y] = [(pointer.x * aspect) / RADIUS, pointer.y / RADIUS]
      const beyond = Math.hypot(x, y)
      gl.uniform3f(uniform.pointer, x, y, beyond < 1 ? Math.sqrt(1 - beyond * beyond) : 0)
    }
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.POINTS, 0, dots.length / 6)
  }

  const tick = (now: number) => {
    const seconds = Math.min((now - last) / 1000, 0.1)
    last = now
    form = Math.min(1, form + (seconds * 1000) / ENTRANCE_MS)
    if (!drag) {
      push *= Math.exp(-seconds * 2.5)
      angle += (SPIN + push) * seconds
    }
    hover += ((hovering ? 1 : 0) - hover) * (1 - Math.exp(-seconds * 6))
    // Eased towards the scroll position, so a quick scroll still looks smooth.
    morph += (readMorph() - morph) * (1 - Math.exp(-seconds * 8))
    draw(now)
    frame = requestAnimationFrame(tick)
  }
  const update = () => {
    cancelAnimationFrame(frame)
    frame = 0
    if (!visible || still) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const resize = new ResizeObserver(() => {
    const density = Math.min(window.devicePixelRatio, 2)
    canvas.width = Math.round(canvas.clientWidth * density)
    canvas.height = Math.round(canvas.clientHeight * density)
    gl.viewport(0, 0, canvas.width, canvas.height)
    draw(performance.now())
  })
  resize.observe(canvas)
  const onScreen = new IntersectionObserver((entries) => {
    // Updates can arrive together; the last one is current.
    visible = entries[entries.length - 1].isIntersecting
    update()
  })
  onScreen.observe(canvas)

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const rect = canvas.getBoundingClientRect()
    hovering = true
    pointer = {
      x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
      y: 1 - ((event.clientY - rect.top) / rect.height) * 2,
    }
    if (!drag) return
    const turn = (event.clientX - drag.x) / (rect.height * 0.4)
    angle += turn
    push = turn * 30
    tilt = Math.min(MAX_TILT, Math.max(-MAX_TILT, tilt + (event.clientY - drag.y) / (rect.height * 0.4)))
    drag = {x: event.clientX, y: event.clientY}
    if (still) draw(performance.now())
  }
  const onDown = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    drag = {x: event.clientX, y: event.clientY}
    push = 0
    canvas.setPointerCapture(event.pointerId)
  }
  const onUp = () => (drag = null)
  // The last place is kept, so the ripple fades out where it was.
  const onLeave = () => (hovering = false)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onUp)
  canvas.addEventListener('pointerleave', onLeave)

  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    onScreen.disconnect()
    canvas.removeEventListener('pointermove', onMove)
    canvas.removeEventListener('pointerdown', onDown)
    canvas.removeEventListener('pointerup', onUp)
    canvas.removeEventListener('pointercancel', onUp)
    canvas.removeEventListener('pointerleave', onLeave)
  }
}

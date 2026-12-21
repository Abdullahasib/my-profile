// Windborne seeds, glints on the water and fireflies over the cricket field.
export function atmosphere(canvas, reduced) {
  const ctx = canvas.getContext('2d')
  const seedCount = matchMedia('(max-aspect-ratio: 6/5)').matches ? 18 : 42
  const seeds = Array.from({ length: seedCount }, () => [
    Math.random(),
    Math.random(),
    Math.random(),
  ])
  let pos = -1,
    frame,
    lastPaint = 0
  function paint(time) {
    frame = 0
    if (time - lastPaint < 32) { frame = requestAnimationFrame(paint); return }
    lastPaint = time
    const chapter = Math.round(pos)
    const ambient = [0, 1, 6].includes(chapter)
    if (pos < 0 || reduced.matches) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      return
    }
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    ctx.clearRect(0, 0, w, h)
    const t = time / 1000
    if (ambient)
      seeds.forEach(([u, v, z], i) => {
        const water = chapter === 0 && i > 28
        const x = water ? u * w * 0.58 : ((u + t * 0.015 * (z + 0.4)) % 1) * w
        const y = water
          ? (w / h < 1.2 ? 0.83 : 0.77) * h + v * h * 0.09
          : (v * h +
              23 * Math.sin(t * 0.7 + u * 81) +
              h * 2 -
              pos * h * z * 0.35) %
            h
        const pulse = Math.max(0, Math.sin(t * 2 + z * 53))
        ctx.fillStyle = chapter ? '#ffcf6e' : '#fffde6'
        ctx.globalAlpha = pulse * (water ? 0.98 : 0.74)
        ctx.beginPath()
        ctx.ellipse(
          x,
          y,
          (water ? 6 : 2) * z + 1,
          water ? 1 : z * 1.8 + 0.4,
          water ? 0 : t + v * 50,
          0,
          Math.PI * 2,
        )
        ctx.fill()
      })
    if (pos < 0.7) kite(ctx, w, h, pos)
    if (pos > 0.78 && pos < 1.55) boundary(ctx, w, h, pos)
    if (ambient) frame = requestAnimationFrame(paint)
  }
  return (p) => {
    pos = p
    if (!frame) frame = requestAnimationFrame(paint)
  }
}

let audio, interval
export function music(on) {
  document.querySelector('#sound').ariaPressed = String(on)
  if (!on) {
    clearInterval(interval)
    audio?.close()
    audio = null
    return
  }
  audio = new AudioContext()
  let step = 0
  function chord() {
    const root = [146.83, 110, 130.81, 98][step++ % 4]
    for (const [i, ratio] of [1, 1.5, 2, 3, 4.5].entries()) {
      const note = audio.createOscillator(),
        gain = audio.createGain()
      const t = audio.currentTime + i * 0.36
      note.frequency.value = root * ratio
      note.connect(gain).connect(audio.destination)
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.053 / (i + 1), t + 0.8)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 6)
      note.start(t)
      note.stop(t + 6)
    }
  }
  chord()
  interval = setInterval(chord, 3800)
}

// Folded kite and twin streamers. Scroll position is the flight clock so
// reversing a gesture also reverses the path through the scene.
function kite(ctx, w, h, pos) {
  const u = 0.29 + pos
  if (u < 0.02 || u > 0.98) return
  const phase = u * Math.PI
  const wing = Math.sin(phase)
  const size = Math.min(w, h) * 0.11 * wing
  const x = w * (1.18 - u * 1.36)
  // On narrow screens the copy fills the top half, so the kite flies lower.
  const narrow = w / h < 1.2
  const y =
    h *
    ((narrow ? 0.86 : 0.68) -
      (narrow ? 0.2 : 0.42) * wing +
      0.06 * Math.sin(phase * 3))
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(0.95 + 0.42 * Math.sin(phase * 2))
  ctx.globalAlpha = wing
  for (const sign of [-1, 1]) {
    ctx.beginPath()
    ctx.moveTo(0, size)
    for (let i = 1; i < 90; i++) {
      const t = i / 90
      ctx.lineTo(
        t * size * (sign * 0.36 + Math.sin(t * 10 - phase * 5) * 0.45),
        size * (1 + t * 3.3),
      )
    }
    ctx.strokeStyle = sign === 1 ? '#fb4a2e' : '#cc2918'
    ctx.lineWidth = size * 0.038
    ctx.stroke()
    const edge = [sign * 0.64, -0.25]
    for (const top of [true, false]) {
      const vertices = [[-0.12, -0.25], edge, [0, top ? -0.85 : 1]]
      ctx.beginPath()
      for (const [a, b] of vertices) ctx.lineTo(a * size, b * size)
      ctx.closePath()
      ctx.fillStyle =
        sign > 0 ? (top ? '#ff7242' : '#fa3f21') : top ? '#e72d18' : '#bd251e'
      ctx.fill()
    }
  }
  ctx.restore()
}

// A chalk line follows the shot from the wicket to the boundary.
function boundary(ctx, w, h, pos) {
  const mobile = w / h < 1.2
  const end = Math.min(1, (pos - 0.78) * 1.75)
  ctx.save()
  ctx.globalAlpha = Math.min(1, (1.55 - pos) * 4)
  ctx.strokeStyle = '#fff3c9'
  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  ctx.setLineDash([7, 7])
  ctx.beginPath()
  for (let i = 0; i <= 100 * end; i++) {
    const u = i / 100
    const x = mobile ? 0.24 + 0.85 * u : 0.16 + 0.46 * u
    const y = mobile
      ? 0.79 - 0.27 * Math.sin(Math.PI * u)
      : 0.71 - 0.47 * Math.sin(Math.PI * u)
    ctx.lineTo(x * w, y * h + Math.sin(i * 0.5) * 0.65)
  }
  ctx.stroke()
  ctx.restore()
}

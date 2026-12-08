/**
 * softmax-bars: raw scores in, probabilities out.
 * Drag the top of any score bar on the left. The right side shows softmax probabilities at the
 * temperature from the slider (param "T"). With "correct" set, the readout shows the
 * cross-entropy loss for that answer in bits, minus log base 2 of its probability.
 * Outputs scores, probs, top (index of the most likely), pTop, pCorrect and loss.
 */
import { COLORS, clamp, clear, line, text, readout, roundRect, snapTo, nice } from '../../utils/draw.js'

const softmax = (z, T) => {
  const m = Math.max(...z)
  const e = z.map((v) => Math.exp((v - m) / T))
  const s = e.reduce((a, b) => a + b, 0)
  return e.map((v) => v / s)
}

export default {
  defaults: {
    scores: [2, 1, 0],
    labels: ['A', 'B', 'C'],
    T: 1,
    correct: null,
    lockScores: false,
    range: [-2, 5],
    snap: 0.5,
  },
  aspect: 1.15,

  init(p) {
    return { z: [...p.scores], drag: null }
  },

  layout(w, h, p) {
    const top = 78
    const bottom = h - 34
    const n = p.scores.length
    const half = (w - 24) / 2
    const bw = Math.min(46, (half - 12) / n - 8)
    return { top, bottom, half, bw, n, w }
  },

  zY(L, p, z) {
    const [lo, hi] = p.range
    return L.bottom - ((z - lo) / (hi - lo)) * (L.bottom - L.top)
  },

  barX(L, side, i) {
    const start = side === 0 ? 12 : 12 + L.half + 12
    const slot = (L.half - 12) / L.n
    return start + slot * i + (slot - L.bw) / 2
  },

  draw(ctx, s, p, view) {
    const { w, h } = view
    const L = view.layout
    clear(ctx, w, h)
    const T = Math.max(0.05, p.T)
    const probs = softmax(s.z, T)
    const colors = [COLORS.cyan, COLORS.pink, COLORS.amber, COLORS.violet, COLORS.lime]
    text(ctx, 'scores', 12 + (L.half - 12) / 2, L.top - 10, { align: 'center', size: 12, color: COLORS.muted })
    text(ctx, 'probabilities', 24 + L.half + (L.half - 12) / 2, L.top - 10, { align: 'center', size: 12, color: COLORS.muted })
    const y0 = this.zY(L, p, 0)
    line(ctx, 12, y0, 12 + L.half - 12, y0, { color: COLORS.axis, width: 1 })
    line(ctx, 24 + L.half, L.bottom, w - 12, L.bottom, { color: COLORS.axis, width: 1 })
    s.z.forEach((z, i) => {
      const c = colors[i % colors.length]
      const x = this.barX(L, 0, i)
      const yz = this.zY(L, p, z)
      ctx.fillStyle = c
      ctx.globalAlpha = 0.55
      roundRect(ctx, x, Math.min(y0, yz), L.bw, Math.max(2, Math.abs(yz - y0)), 5)
      ctx.fill()
      ctx.globalAlpha = 1
      if (!p.lockScores) {
        ctx.fillStyle = c
        roundRect(ctx, x - 2, yz - 4, L.bw + 4, 8, 4)
        ctx.fill()
      }
      text(ctx, nice(z), x + L.bw / 2, yz + (z >= 0 ? -14 : 14), { align: 'center', size: 12, weight: 700, color: c })
      text(ctx, p.labels[i] ?? '', x + L.bw / 2, L.bottom + 14, { align: 'center', size: 12, weight: 600, color: p.correct === i ? COLORS.lime : COLORS.muted })
      const xp = this.barX(L, 1, i)
      const hp = probs[i] * (L.bottom - L.top)
      ctx.fillStyle = c
      roundRect(ctx, xp, L.bottom - hp, L.bw, Math.max(1, hp), 5)
      ctx.fill()
      text(ctx, nice(probs[i]), xp + L.bw / 2, L.bottom - hp - 12, { align: 'center', size: 12, weight: 700, color: c })
      text(ctx, p.labels[i] ?? '', xp + L.bw / 2, L.bottom + 14, { align: 'center', size: 12, weight: 600, color: p.correct === i ? COLORS.lime : COLORS.muted })
    })
    readout(ctx, 8, 8, [['temperature ', COLORS.muted], [nice(T), COLORS.text], ['  sum of probabilities ', COLORS.muted], [nice(probs.reduce((a, b) => a + b, 0)), COLORS.lime]], { size: 12 })
    if (p.correct != null) {
      const pc = probs[p.correct]
      readout(ctx, 8, 38, [['right answer ', COLORS.muted], [p.labels[p.correct] ?? '', COLORS.lime], ['  p = ', COLORS.muted], [nice(pc), COLORS.lime], ['  loss ', COLORS.muted], [`${nice(-Math.log2(pc))} bits`, COLORS.pink]], { size: 12 })
    }
  },

  pointerDown(s, pt, p, view) {
    if (p.lockScores) return false
    const L = view.layout
    if (pt.x > 12 + L.half) return false
    let best = 0
    let bestD = Infinity
    s.z.forEach((z, i) => {
      const d = Math.abs(this.barX(L, 0, i) + L.bw / 2 - pt.x)
      if (d < bestD) {
        bestD = d
        best = i
      }
    })
    s.drag = best
    this.pointerMove(s, pt, p, view)
    return true
  },

  pointerMove(s, pt, p, view) {
    if (s.drag == null) return
    const L = view.layout
    const [lo, hi] = p.range
    const z = lo + ((L.bottom - pt.y) / (L.bottom - L.top)) * (hi - lo)
    s.z[s.drag] = clamp(snapTo(z, p.snap), lo, hi)
    s.changed = true
  },

  pointerUp(s) {
    s.drag = null
    s.changed = true
  },

  action(s, id, p) {
    if (id === 'reset') Object.assign(s, this.init(p))
  },

  output(s, p) {
    const probs = softmax(s.z, Math.max(0.05, p.T))
    let top = 0
    probs.forEach((v, i) => {
      if (v > probs[top]) top = i
    })
    const pc = p.correct != null ? probs[p.correct] : null
    return { scores: [...s.z], probs, top, pTop: probs[top], pCorrect: pc, loss: pc != null ? -Math.log2(pc) : null }
  },
}

/**
 * dot-product: two arrows from a common tail on an integer grid.
 * Shows the dot product a·b, both lengths, the angle between them and the cosine, plus the shadow
 * (projection) of B on the line of A. The dot product readout turns green when the arrows agree,
 * grey at a right angle and red when they disagree.
 * Outputs a, b, dot, cos, angle (degrees), magA and magB so puzzles can check goals like "make a·b = 0".
 */
import { COLORS, clamp, createFrame, clear, clipFrame, grid, axes, arrow, line, handle, text, readout, snapTo, nice } from '../../utils/draw.js'

const fmtVec = ([x, y]) => `(${x}, ${y})`
const dotOf = (a, b) => a[0] * b[0] + a[1] * b[1]
const len = (v) => Math.hypot(v[0], v[1])

export default {
  defaults: {
    a: [4, 0],
    b: [2, 3],
    lockA: false,
    lockB: false,
    snap: 1,
    bounds: [-5, 6, -3, 5],
    showProjection: true,
    showCos: true,
    labels: { a: 'A', b: 'B' },
  },
  aspect: 1.15,

  init(p) {
    return { a: [...p.a], b: [...p.b], drag: null }
  },

  layout(w, h, p) {
    return { f: createFrame({ x: 8, y: 70, w: w - 16, h: h - 78 }, p.bounds, true) }
  },

  draw(ctx, s, p, view) {
    const { w, h } = view
    const { f } = view.layout
    clear(ctx, w, h)
    grid(ctx, f, 1, 5)
    axes(ctx, f)
    const O = [f.X(0), f.Y(0)]
    const P = ([x, y]) => [f.X(x), f.Y(y)]
    const la = p.labels?.a ?? 'A'
    const lb = p.labels?.b ?? 'B'
    const d = dotOf(s.a, s.b)
    const mA = len(s.a)
    const mB = len(s.b)
    const cos = mA && mB ? d / (mA * mB) : 0
    const tone = Math.abs(d) < 1e-9 ? COLORS.muted : d > 0 ? COLORS.green : COLORS.red

    // Shadow of B on the line through A
    if (p.showProjection && mA > 0) {
      const t = d / (mA * mA)
      const proj = [s.a[0] * t, s.a[1] * t]
      const [px, py] = P(proj)
      const [bx, by] = P(s.b)
      // the line through A, extended both ways
      const far = 40
      ctx.save()
      clipFrame(ctx, f)
      line(ctx, f.X(-s.a[0] * far), f.Y(-s.a[1] * far), f.X(s.a[0] * far), f.Y(s.a[1] * far), { color: COLORS.faint, width: 1, dash: [4, 5], alpha: 0.7 })
      ctx.restore()
      line(ctx, bx, by, px, py, { color: COLORS.faint, width: 1.5, dash: [3, 4] })
      line(ctx, O[0], O[1], px, py, { color: tone, width: 6, alpha: 0.55 })
    }

    const [ax, ay] = P(s.a)
    const [bx, by] = P(s.b)
    arrow(ctx, O[0], O[1], ax, ay, { color: COLORS.cyan, width: 3.5 })
    arrow(ctx, O[0], O[1], bx, by, { color: COLORS.pink, width: 3.5 })
    text(ctx, la, ax + (s.a[0] >= 0 ? 10 : -18), ay - 12, { size: 14, weight: 700, color: COLORS.cyan })
    text(ctx, lb, bx + (s.b[0] >= 0 ? 10 : -18), by - 12, { size: 14, weight: 700, color: COLORS.pink })

    // Angle arc between the arrows
    if (mA > 0 && mB > 0) {
      const t1 = Math.atan2(-s.a[1], s.a[0])
      const t2 = Math.atan2(-s.b[1], s.b[0])
      let delta = t2 - t1
      while (delta > Math.PI) delta -= 2 * Math.PI
      while (delta < -Math.PI) delta += 2 * Math.PI
      ctx.save()
      ctx.strokeStyle = COLORS.amber
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(O[0], O[1], 26, t1, t1 + delta, delta < 0)
      ctx.stroke()
      ctx.restore()
    }

    if (!p.lockA) handle(ctx, ax, ay, COLORS.cyan, s.drag === 'a')
    if (!p.lockB) handle(ctx, bx, by, COLORS.pink, s.drag === 'b')

    let x = 8
    x += readout(ctx, x, 8, [[`${la} `, COLORS.cyan], [fmtVec(s.a), COLORS.text]], { size: 12 }) + 4
    x += readout(ctx, x, 8, [[`${lb} `, COLORS.pink], [fmtVec(s.b), COLORS.text]], { size: 12 }) + 4
    readout(ctx, x, 8, [[`${la}·${lb} = `, COLORS.muted], [nice(d), tone]], { size: 12 })
    const angle = mA && mB ? (Math.acos(clamp(cos, -1, 1)) * 180) / Math.PI : 0
    const segs = [[`|${la}| `, COLORS.muted], [nice(mA), COLORS.cyan], [`  |${lb}| `, COLORS.muted], [nice(mB), COLORS.pink], ['  angle ', COLORS.muted], [`${Math.round(angle)}°`, COLORS.amber]]
    if (p.showCos) segs.push(['  cos ', COLORS.muted], [nice(cos), tone])
    readout(ctx, 8, 38, segs, { size: 12 })
  },

  pointerDown(s, pt, p, view) {
    const { f } = view.layout
    const candidates = []
    if (!p.lockA) candidates.push('a')
    if (!p.lockB) candidates.push('b')
    if (!candidates.length) return false
    let best = candidates[0]
    let bestD = Infinity
    for (const c of candidates) {
      const v = s[c]
      const dd = Math.hypot(f.X(v[0]) - pt.x, f.Y(v[1]) - pt.y)
      if (dd < bestD) {
        bestD = dd
        best = c
      }
    }
    s.drag = best
    this.pointerMove(s, pt, p, view)
    return true
  },

  pointerMove(s, pt, p, view) {
    if (!s.drag) return
    const { f } = view.layout
    const [xMin, xMax, yMin, yMax] = p.bounds
    let [wx, wy] = f.toWorld(pt.x, pt.y)
    wx = clamp(snapTo(wx, p.snap), Math.ceil(xMin), Math.floor(xMax))
    wy = clamp(snapTo(wy, p.snap), Math.ceil(yMin), Math.floor(yMax))
    s[s.drag] = [wx, wy]
    s.changed = true
  },

  pointerUp(s) {
    s.drag = null
    s.changed = true
  },

  action(s, id, p) {
    if (id === 'reset') Object.assign(s, this.init(p))
  },

  output(s) {
    const d = dotOf(s.a, s.b)
    const mA = len(s.a)
    const mB = len(s.b)
    const cos = mA && mB ? d / (mA * mB) : 0
    return { a: s.a, b: s.b, dot: d, cos, angle: (Math.acos(clamp(cos, -1, 1)) * 180) / Math.PI, magA: mA, magB: mB }
  },
}

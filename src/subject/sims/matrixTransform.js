/**
 * matrix-transform: a 2 by 2 matrix moves the whole plane.
 * Drag the tips of the two columns (where the matrix sends the x and y unit arrows) and watch the
 * grid follow. Optional: a fixed input vector v and its image Mv, a draggable bias (shifts the
 * origin, for a layer Wx + b), and a second fixed matrix "then" applied after M (stacked layers).
 * Outputs m ([[a, b], [c, d]]), col1, col2, mv, det, bias and, with "then", product.
 */
import { COLORS, clamp, createFrame, clear, clipFrame, grid, axes, arrow, line, handle, readout, snapTo, nice } from '../../utils/draw.js'

const mul = (A, B) => [
  [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
  [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]],
]
const apply = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y]
const fmtM = (M) => `[${nice(M[0][0])} ${nice(M[0][1])}; ${nice(M[1][0])} ${nice(M[1][1])}]`
const fmtV = (v) => `(${nice(v[0])}, ${nice(v[1])})`

export default {
  defaults: {
    m: [
      [1, 0],
      [0, 1],
    ],
    v: null, // [x, y] input vector to follow
    bias: null, // [bx, by] draggable shift when not null
    then: null, // a second fixed matrix applied after m
    lockCols: false,
    snap: 0.5,
    bounds: [-4, 5, -3, 5],
    gridExtent: 6,
    names: { m: 'M', then: 'N' },
  },
  aspect: 1.05,

  init(p) {
    return { m: p.m.map((r) => [...r]), bias: p.bias ? [...p.bias] : null, drag: null }
  },

  layout(w, h, p) {
    return { f: createFrame({ x: 8, y: 70, w: w - 16, h: h - 78 }, p.bounds, true) }
  },

  total(s, p) {
    return p.then ? mul(p.then, s.m) : s.m
  },

  map(s, p, pt) {
    const T = this.total(s, p)
    const out = apply(T, pt)
    const b = s.bias ? (p.then ? apply(p.then, s.bias) : s.bias) : [0, 0]
    return [out[0] + b[0], out[1] + b[1]]
  },

  draw(ctx, s, p, view) {
    const { w, h } = view
    const { f } = view.layout
    clear(ctx, w, h)
    grid(ctx, f, 1, 5)
    axes(ctx, f)
    const P = ([x, y]) => [f.X(x), f.Y(y)]
    const n = p.gridExtent

    // The moved grid
    ctx.save()
    clipFrame(ctx, f)
    for (let k = -n; k <= n; k++) {
      const a1 = P(this.map(s, p, [k, -n]))
      const a2 = P(this.map(s, p, [k, n]))
      const b1 = P(this.map(s, p, [-n, k]))
      const b2 = P(this.map(s, p, [n, k]))
      const major = k === 0
      line(ctx, a1[0], a1[1], a2[0], a2[1], { color: COLORS.lime, width: major ? 2 : 1, alpha: major ? 0.7 : 0.28 })
      line(ctx, b1[0], b1[1], b2[0], b2[1], { color: COLORS.lime, width: major ? 2 : 1, alpha: major ? 0.7 : 0.28 })
    }
    ctx.restore()

    const O = P(this.map(s, p, [0, 0]))
    const c1 = P(this.map(s, p, [1, 0]))
    const c2 = P(this.map(s, p, [0, 1]))
    arrow(ctx, O[0], O[1], c1[0], c1[1], { color: COLORS.cyan, width: 3.5 })
    arrow(ctx, O[0], O[1], c2[0], c2[1], { color: COLORS.pink, width: 3.5 })

    if (p.v) {
      const [vx, vy] = P(p.v)
      arrow(ctx, f.X(0), f.Y(0), vx, vy, { color: COLORS.text, width: 2, dash: [5, 5], alpha: 0.6 })
      const mv = P(this.map(s, p, p.v))
      arrow(ctx, O[0], O[1], mv[0], mv[1], { color: COLORS.amber, width: 4 })
    }

    if (!p.lockCols && !p.then) {
      handle(ctx, c1[0], c1[1], COLORS.cyan, s.drag === 'c1')
      handle(ctx, c2[0], c2[1], COLORS.pink, s.drag === 'c2')
    } else if (!p.lockCols && p.then) {
      // With a second matrix, drag the first matrix's columns before the second is applied.
      const d1 = P(s.m.map((r) => r[0]))
      const d2 = P(s.m.map((r) => r[1]))
      arrow(ctx, f.X(0), f.Y(0), d1[0], d1[1], { color: COLORS.cyan, width: 2, dash: [4, 4], alpha: 0.7 })
      arrow(ctx, f.X(0), f.Y(0), d2[0], d2[1], { color: COLORS.pink, width: 2, dash: [4, 4], alpha: 0.7 })
      handle(ctx, d1[0], d1[1], COLORS.cyan, s.drag === 'c1')
      handle(ctx, d2[0], d2[1], COLORS.pink, s.drag === 'c2')
    }
    if (s.bias) handle(ctx, O[0], O[1], COLORS.amber, s.drag === 'b')

    const names = p.names ?? {}
    let x = 8
    x += readout(ctx, x, 8, [[`${names.m ?? 'M'} `, COLORS.muted], [fmtM(s.m), COLORS.text]], { size: 12 }) + 4
    if (p.then) {
      x += readout(ctx, x, 8, [[`${names.then ?? 'N'} `, COLORS.muted], [fmtM(p.then), COLORS.text]], { size: 12 }) + 4
    }
    const segs = []
    if (p.then) segs.push([`${names.then ?? 'N'}${names.m ?? 'M'} `, COLORS.muted], [fmtM(this.total(s, p)), COLORS.lime], ['  ', COLORS.muted])
    if (s.bias) segs.push(['b ', COLORS.amber], [fmtV(s.bias), COLORS.text], ['  ', COLORS.muted])
    if (p.v) segs.push(['v ', COLORS.muted], [fmtV(p.v), COLORS.text], ['  out ', COLORS.amber], [fmtV(this.map(s, p, p.v)), COLORS.amber])
    if (segs.length) readout(ctx, 8, 38, segs, { size: 12 })
    else readout(ctx, 8, 38, [['column 1 ', COLORS.cyan], [fmtV(s.m.map((r) => r[0])), COLORS.text], ['  column 2 ', COLORS.pink], [fmtV(s.m.map((r) => r[1])), COLORS.text]], { size: 12 })
  },

  pointerDown(s, pt, p, view) {
    const { f } = view.layout
    const cands = []
    if (!p.lockCols) {
      const base = p.then ? [0, 0] : s.bias ?? [0, 0]
      const off = p.then ? [0, 0] : base
      cands.push(['c1', [s.m[0][0] + off[0], s.m[1][0] + off[1]]], ['c2', [s.m[0][1] + off[0], s.m[1][1] + off[1]]])
    }
    if (s.bias) cands.push(['b', p.then ? apply(p.then, s.bias) : s.bias])
    if (!cands.length) return false
    let best = null
    let bestD = Infinity
    for (const [id, [x, y]] of cands) {
      const d = Math.hypot(f.X(x) - pt.x, f.Y(y) - pt.y)
      if (d < bestD) {
        bestD = d
        best = id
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
    wx = clamp(snapTo(wx, p.snap), xMin, xMax)
    wy = clamp(snapTo(wy, p.snap), yMin, yMax)
    if (s.drag === 'b') {
      s.bias = [wx, wy]
    } else {
      const off = !p.then && s.bias ? s.bias : [0, 0]
      const col = s.drag === 'c1' ? 0 : 1
      s.m[0][col] = wx - off[0]
      s.m[1][col] = wy - off[1]
    }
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
    const T = this.total(s, p)
    return {
      m: s.m.map((r) => [...r]),
      col1: [s.m[0][0], s.m[1][0]],
      col2: [s.m[0][1], s.m[1][1]],
      mv: p.v ? this.map(s, p, p.v) : null,
      det: s.m[0][0] * s.m[1][1] - s.m[0][1] * s.m[1][0],
      bias: s.bias,
      product: p.then ? T : null,
      productCol1: p.then ? [T[0][0], T[1][0]] : null,
      productCol2: p.then ? [T[0][1], T[1][1]] : null,
    }
  },
}

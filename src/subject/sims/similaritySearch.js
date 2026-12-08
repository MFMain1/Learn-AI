/**
 * similarity-search: a tiny embedding space. Fixed items are arrows from the origin, each with a
 * label; the learner drags a query arrow. Every item is scored by cosine similarity to the query,
 * the closest in direction lights up, and a ranking shows the top three, the way photo search,
 * recommendations and retrieval pick results.
 * Outputs query, nearest (index of the best item), nearestCos and cos (all scores).
 */
import { COLORS, clamp, createFrame, clear, grid, axes, arrow, line, handle, text, readout, snapTo, nice } from '../../utils/draw.js'

const cosOf = (a, b) => {
  const la = Math.hypot(a[0], a[1])
  const lb = Math.hypot(b[0], b[1])
  return la && lb ? (a[0] * b[0] + a[1] * b[1]) / (la * lb) : 0
}

export default {
  defaults: {
    items: [
      { label: 'cat', v: [4, 1] },
      { label: 'dog', v: [3, 2] },
      { label: 'car', v: [-1, 4] },
      { label: 'truck', v: [-2, 3] },
    ],
    query: [1, 3],
    queryLabel: 'query',
    axisLabels: null, // [x label, y label], e.g. ['animal', 'vehicle']
    snap: 1,
    bounds: [-4, 6, -1, 5],
  },
  aspect: 1.15,

  init(p) {
    return { q: [...p.query], drag: false }
  },

  layout(w, h, p) {
    return { f: createFrame({ x: 8, y: 70, w: w - 16, h: h - 78 }, p.bounds, true) }
  },

  scores(s, p) {
    return p.items.map((it) => cosOf(s.q, it.v))
  },

  nearest(s, p) {
    const sc = this.scores(s, p)
    let best = 0
    sc.forEach((c, i) => {
      if (c > sc[best]) best = i
    })
    return best
  },

  draw(ctx, s, p, view) {
    const { w, h } = view
    const { f } = view.layout
    clear(ctx, w, h)
    grid(ctx, f, 1, 5)
    axes(ctx, f)
    const O = [f.X(0), f.Y(0)]
    const P = ([x, y]) => [f.X(x), f.Y(y)]
    if (p.axisLabels) {
      text(ctx, p.axisLabels[0], f.right - 4, O[1] + 12, { align: 'right', size: 11, color: COLORS.muted })
      text(ctx, p.axisLabels[1], O[0] + 6, f.top + 8, { size: 11, color: COLORS.muted })
    }
    const sc = this.scores(s, p)
    const best = this.nearest(s, p)
    p.items.forEach((it, i) => {
      const [x, y] = P(it.v)
      const on = i === best && Math.hypot(s.q[0], s.q[1]) > 0
      arrow(ctx, O[0], O[1], x, y, { color: on ? COLORS.lime : COLORS.faint, width: on ? 3.5 : 2.5, alpha: on ? 1 : 0.9 })
      text(ctx, it.label, x + (it.v[0] >= 0 ? 8 : -8), y - 10, { align: it.v[0] >= 0 ? 'left' : 'right', size: 13, weight: 700, color: on ? COLORS.lime : COLORS.muted })
    })
    const [qx, qy] = P(s.q)
    if (best != null) {
      const [nx, ny] = P(p.items[best].v)
      line(ctx, qx, qy, nx, ny, { color: COLORS.lime, width: 1.5, dash: [3, 4], alpha: 0.7 })
    }
    arrow(ctx, O[0], O[1], qx, qy, { color: COLORS.amber, width: 4 })
    text(ctx, p.queryLabel, qx + 10, qy + 14, { size: 13, weight: 700, color: COLORS.amber })
    handle(ctx, qx, qy, COLORS.amber, s.drag)

    // Ranking: top three by cosine similarity
    const order = sc.map((c, i) => [c, i]).sort((a, b) => b[0] - a[0]).slice(0, 3)
    let x = 8
    x += readout(ctx, x, 8, [[`${p.queryLabel} `, COLORS.amber], [`(${s.q[0]}, ${s.q[1]})`, COLORS.text]], { size: 12 }) + 4
    readout(ctx, x, 8, [['closest ', COLORS.muted], [p.items[best].label, COLORS.lime]], { size: 12 })
    const segs = [['cos  ', COLORS.muted]]
    order.forEach(([c, i], k) => {
      segs.push([`${k ? '   ' : ''}${p.items[i].label} `, k === 0 ? COLORS.lime : COLORS.muted], [nice(c), k === 0 ? COLORS.lime : COLORS.text])
    })
    readout(ctx, 8, 38, segs, { size: 12 })
  },

  pointerDown(s, pt, p, view) {
    s.drag = true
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
    s.q = [wx, wy]
    s.changed = true
  },

  pointerUp(s) {
    s.drag = false
    s.changed = true
  },

  action(s, id, p) {
    if (id === 'reset') Object.assign(s, this.init(p))
  },

  output(s, p) {
    const sc = this.scores(s, p)
    const best = this.nearest(s, p)
    return { query: s.q, nearest: best, nearestCos: sc[best], cos: sc }
  },
}

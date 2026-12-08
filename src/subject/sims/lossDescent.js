/**
 * loss-descent: a ball on a loss curve L(w) = k (w - best)^2.
 * Drag the ball to any weight and read the slope of the tangent line. Tap Step to take one
 * gradient descent step, w <- w - rate * slope, with the learning rate from the slider.
 * Small rates creep, good rates settle, rates that are too big overshoot or blow up.
 * Outputs w, loss, slope and steps.
 */
import { COLORS, clamp, createFrame, clear, clipFrame, grid, axes, line, dot, handle, readout, snapTo, nice } from '../../utils/draw.js'

export default {
  defaults: {
    best: 3,
    k: 1,
    w0: -1,
    rate: 0.25,
    showTangent: true,
    snap: 0.5,
    bounds: [-2, 8, -1, 26],
  },
  aspect: 1.1,

  init(p) {
    return { w: p.w0, trail: [], steps: 0, drag: false }
  },

  layout(w, h, p) {
    return { f: createFrame({ x: 8, y: 70, w: w - 16, h: h - 78 }, p.bounds, false) }
  },

  L(p, w) {
    return p.k * (w - p.best) ** 2
  },
  slope(p, w) {
    return 2 * p.k * (w - p.best)
  },

  draw(ctx, s, p, view) {
    const { w, h } = view
    const { f } = view.layout
    clear(ctx, w, h)
    grid(ctx, f, 1, 5)
    axes(ctx, f)
    const [xMin, xMax] = p.bounds
    ctx.save()
    clipFrame(ctx, f)
    ctx.strokeStyle = COLORS.cyan
    ctx.lineWidth = 3
    ctx.beginPath()
    for (let i = 0; i <= 160; i++) {
      const x = xMin + ((xMax - xMin) * i) / 160
      const X = f.X(x)
      const Y = f.Y(this.L(p, x))
      if (i) ctx.lineTo(X, Y)
      else ctx.moveTo(X, Y)
    }
    ctx.stroke()
    // trail of earlier steps
    s.trail.forEach((tw, i) => {
      const next = s.trail[i + 1] ?? s.w
      line(ctx, f.X(tw), f.Y(this.L(p, tw)), f.X(next), f.Y(this.L(p, next)), { color: COLORS.amber, width: 1.5, dash: [3, 4], alpha: 0.8 })
      dot(ctx, f.X(tw), f.Y(this.L(p, tw)), 3.5, COLORS.amber, 0.7)
    })
    if (p.showTangent) {
      const m = this.slope(p, s.w)
      const L0 = this.L(p, s.w)
      const dx = 1.5
      line(ctx, f.X(s.w - dx), f.Y(L0 - m * dx), f.X(s.w + dx), f.Y(L0 + m * dx), { color: COLORS.lime, width: 2.5 })
    }
    ctx.restore()
    handle(ctx, f.X(s.w), f.Y(clamp(this.L(p, s.w), p.bounds[2], p.bounds[3])), COLORS.amber, s.drag)
    readout(ctx, 8, 8, [['w ', COLORS.muted], [nice(s.w), COLORS.amber], ['  loss ', COLORS.muted], [nice(this.L(p, s.w)), COLORS.cyan], ['  slope ', COLORS.muted], [nice(this.slope(p, s.w)), COLORS.lime]], { size: 12 })
    readout(ctx, 8, 38, [['learning rate ', COLORS.muted], [nice(p.rate), COLORS.text], ['  steps ', COLORS.muted], [String(s.steps), COLORS.text]], { size: 12 })
  },

  pointerDown(s, pt, p, view) {
    s.drag = true
    this.pointerMove(s, pt, p, view)
    return true
  },

  pointerMove(s, pt, p, view) {
    if (!s.drag) return
    const { f } = view.layout
    const [xMin, xMax] = p.bounds
    s.w = clamp(snapTo(f.toWorld(pt.x, pt.y)[0], p.snap), xMin, xMax)
    s.trail = []
    s.steps = 0
    s.changed = true
  },

  pointerUp(s) {
    s.drag = false
    s.changed = true
  },

  action(s, id, p) {
    if (id === 'reset') Object.assign(s, this.init(p))
    if (id === 'step') {
      s.trail.push(s.w)
      if (s.trail.length > 30) s.trail.shift()
      s.w = s.w - p.rate * this.slope(p, s.w)
      if (Math.abs(s.w) > 1e6) s.w = Math.sign(s.w) * 1e6
      s.steps++
      s.changed = true
    }
  },

  output(s, p) {
    return { w: s.w, loss: this.L(p, s.w), slope: this.slope(p, s.w), steps: s.steps }
  },
}

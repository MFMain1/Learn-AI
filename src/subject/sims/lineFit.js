/**
 * line-fit: a model is a line, the data are points, and the loss is the average squared miss.
 * Drag the left handle to move the intercept b and the right handle to tilt the slope w.
 * Each miss is drawn as a vertical stick with its square, so the loss is literally total area.
 * Outputs w, b and mse (mean squared error).
 */
import { COLORS, clamp, createFrame, clear, clipFrame, grid, axes, line, dot, handle, readout, snapTo, nice } from '../../utils/draw.js'

export default {
  defaults: {
    points: [
      [1, 2],
      [2, 3],
      [3, 5],
      [4, 6],
    ],
    w: 0.5,
    b: 1,
    handleX: 5,
    snap: 0.25,
    showSquares: true,
    bounds: [-0.5, 6, -0.5, 8],
  },
  aspect: 1.1,

  init(p) {
    return { w: p.w, b: p.b, drag: null }
  },

  layout(w, h, p) {
    return { f: createFrame({ x: 8, y: 70, w: w - 16, h: h - 78 }, p.bounds, true) }
  },

  mse(s, p) {
    const n = p.points.length
    return p.points.reduce((acc, [x, y]) => acc + (s.w * x + s.b - y) ** 2, 0) / n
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
    for (const [x, y] of p.points) {
      const yh = s.w * x + s.b
      const r = yh - y
      if (p.showSquares && Math.abs(r) > 1e-9) {
        const side = Math.abs(r) * f.sx
        ctx.fillStyle = COLORS.pink
        ctx.globalAlpha = 0.16
        ctx.fillRect(f.X(x), Math.min(f.Y(y), f.Y(yh)), side, side)
        ctx.globalAlpha = 1
      }
      line(ctx, f.X(x), f.Y(y), f.X(x), f.Y(yh), { color: COLORS.pink, width: 2 })
    }
    line(ctx, f.X(xMin), f.Y(s.w * xMin + s.b), f.X(xMax), f.Y(s.w * xMax + s.b), { color: COLORS.cyan, width: 3 })
    ctx.restore()
    for (const [x, y] of p.points) dot(ctx, f.X(x), f.Y(y), 5.5, COLORS.amber)
    handle(ctx, f.X(0), f.Y(s.b), COLORS.cyan, s.drag === 'b')
    handle(ctx, f.X(p.handleX), f.Y(s.w * p.handleX + s.b), COLORS.lime, s.drag === 'w')
    readout(ctx, 8, 8, [['slope w ', COLORS.muted], [nice(s.w), COLORS.lime], ['  intercept b ', COLORS.muted], [nice(s.b), COLORS.cyan]], { size: 12 })
    readout(ctx, 8, 38, [['loss (average squared miss) ', COLORS.muted], [nice(this.mse(s, p)), COLORS.pink]], { size: 12 })
  },

  pointerDown(s, pt, p, view) {
    const { f } = view.layout
    const dB = Math.hypot(f.X(0) - pt.x, f.Y(s.b) - pt.y)
    const dW = Math.hypot(f.X(p.handleX) - pt.x, f.Y(s.w * p.handleX + s.b) - pt.y)
    s.drag = dB < dW ? 'b' : 'w'
    this.pointerMove(s, pt, p, view)
    return true
  },

  pointerMove(s, pt, p, view) {
    if (!s.drag) return
    const { f } = view.layout
    const [, , yMin, yMax] = p.bounds
    const wy = clamp(f.toWorld(pt.x, pt.y)[1], yMin, yMax)
    if (s.drag === 'b') s.b = snapTo(wy, p.snap)
    else s.w = snapTo((wy - s.b) / p.handleX, p.snap)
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
    return { w: s.w, b: s.b, mse: this.mse(s, p) }
  },
}

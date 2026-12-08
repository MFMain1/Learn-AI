/**
 * Diagram registry for this subject's reference sheet. An entry's "diagram" field in a module's
 * "equations" list names one of these. scripts/check-content.mjs reads the keys between the
 * braces below, so keep one per line.
 */
import * as D from './shapes.jsx'

export const DIAGRAMS = {
  'vector-list': D.VectorList,
  'vector-length': D.VectorLength,
  'vector-scale': D.VectorScale,
  'dot-product': D.DotProduct,
  'dot-angle': D.DotAngle,
  'cosine-similarity': D.CosineSimilarity,
  'matrix-columns': D.MatrixColumns,
  'matrix-rows': D.MatrixRows,
  layer: D.Layer,
  'param-count': D.ParamCount,
  compose: D.Compose,
  collapse: D.Collapse,
  'line-model': D.LineModel,
  mse: D.Mse,
  slope: D.Slope,
  power: D.Power,
  gradient: D.Gradient,
  'descent-step': D.DescentStep,
  softmax: D.Softmax,
  shift: D.Shift,
  temperature: D.Temperature,
  'cross-entropy': D.CrossEntropy,
  surprise: D.Surprise,
  pipeline: D.Pipeline,
}

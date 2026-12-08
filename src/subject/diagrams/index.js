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
}

/**
 * Small diagrams for this subject's reference sheet. Each one is a 120 x 72 SVG that shows what
 * its entry says as a picture: an arrow, a shadow, an angle. Labels are plain text.
 * Build them from the engine's primitives, then register each one in ./index.js.
 */
import { C, Frame, Label, Arrow, Axes } from '../../components/diagrams/primitives.jsx'

/* ---------------- Module 1: Meaning as direction ---------------- */

export function VectorList() {
  return (
    <Frame label="A song drawn as an arrow whose coordinates are its feature scores">
      <Axes x="energy" y="mood" />
      <Arrow x1={14} y1={62} x2={78} y2={22} color={C.cyan} width={2.2} />
      <line x1={78} y1={22} x2={78} y2={62} stroke={C.axis} strokeDasharray="2 2" />
      <line x1={14} y1={22} x2={78} y2={22} stroke={C.axis} strokeDasharray="2 2" />
      <Label x={82} y={20} color={C.cyan}>
        song = (4, 3)
      </Label>
    </Frame>
  )
}

export function VectorLength() {
  return (
    <Frame label="An arrow as the long side of a right triangle with legs 3 and 4 and length 5">
      <line x1={20} y1={60} x2={84} y2={60} stroke={C.lime} strokeWidth={2} strokeDasharray="4 2" />
      <line x1={84} y1={60} x2={84} y2={12} stroke={C.lime} strokeWidth={2} strokeDasharray="4 2" />
      <Arrow x1={20} y1={60} x2={84} y2={12} color={C.cyan} width={2.4} />
      <Label x={52} y={70} anchor="middle" color={C.lime}>
        3
      </Label>
      <Label x={89} y={39} color={C.lime}>
        4
      </Label>
      <Label x={40} y={30} anchor="middle" color={C.cyan}>
        length 5
      </Label>
    </Frame>
  )
}

export function VectorScale() {
  return (
    <Frame label="An arrow and a twice-as-long arrow on the same line">
      <Arrow x1={14} y1={62} x2={104} y2={8} color={C.cyan} width={1.6} dash="3 2" />
      <Arrow x1={14} y1={62} x2={59} y2={35} color={C.lime} width={2.6} />
      <Label x={62} y={46} color={C.lime}>
        v
      </Label>
      <Label x={92} y={28} color={C.cyan}>
        2v
      </Label>
    </Frame>
  )
}

export function DotProduct() {
  return (
    <Frame label="Two lists of numbers multiplied position by position and added">
      <Label x={10} y={20} color={C.cyan} size={9}>
        a = ( 2 , 1 , 3 )
      </Label>
      <Label x={10} y={36} color={C.pink} size={9}>
        b = ( 4 , 0 , 1 )
      </Label>
      <line x1={10} y1={42} x2={104} y2={42} stroke={C.axis} />
      <Label x={10} y={58} color={C.lime} size={9}>
        8 + 0 + 3 = 11
      </Label>
    </Frame>
  )
}

export function DotAngle() {
  return (
    <Frame label="Arrow b casting a shadow on the line of arrow a, with the angle between them">
      <line x1={14} y1={58} x2={112} y2={58} stroke={C.axis} strokeDasharray="2 3" />
      <line x1={66} y1={20} x2={66} y2={58} stroke={C.axis} strokeDasharray="2 2" />
      <line x1={14} y1={58} x2={66} y2={58} stroke={C.lime} strokeWidth={5} strokeOpacity={0.5} />
      <Arrow x1={14} y1={58} x2={104} y2={58} color={C.cyan} width={2.2} />
      <Arrow x1={14} y1={58} x2={66} y2={20} color={C.pink} width={2.2} />
      <path d="M30 58 A16 16 0 0 0 27 49" fill="none" stroke={C.amber} strokeWidth={1.5} />
      <Label x={33} y={52} color={C.amber} italic>
        θ
      </Label>
      <Label x={106} y={52} color={C.cyan}>
        a
      </Label>
      <Label x={68} y={18} color={C.pink}>
        b
      </Label>
      <Label x={40} y={68} anchor="middle" color={C.lime}>
        shadow
      </Label>
    </Frame>
  )
}

export function CosineSimilarity() {
  return (
    <Frame label="Three pairs of arrows: same direction scores 1, a right angle scores 0, opposite scores minus 1">
      <Arrow x1={8} y1={50} x2={34} y2={50} color={C.cyan} width={1.8} />
      <Arrow x1={8} y1={50} x2={30} y2={40} color={C.lime} width={1.8} />
      <Label x={20} y={66} anchor="middle" color={C.lime}>
        near 1
      </Label>
      <Arrow x1={48} y1={50} x2={74} y2={50} color={C.cyan} width={1.8} />
      <Arrow x1={48} y1={50} x2={48} y2={24} color={C.amber} width={1.8} />
      <Label x={60} y={66} anchor="middle" color={C.amber}>
        0
      </Label>
      <Arrow x1={98} y1={50} x2={116} y2={50} color={C.cyan} width={1.8} />
      <Arrow x1={98} y1={50} x2={80} y2={50} color={C.pink} width={1.8} />
      <Label x={98} y={66} anchor="middle" color={C.pink}>
        −1
      </Label>
    </Frame>
  )
}

/* ---------------- Module 2: Matrices that move space ---------------- */

export function MatrixColumns() {
  return (
    <Frame label="The output is v1 copies of column one plus v2 copies of column two, placed tip to tail">
      <Arrow x1={14} y1={60} x2={58} y2={46} color={C.cyan} width={2} />
      <Arrow x1={58} y1={46} x2={74} y2={14} color={C.pink} width={2} />
      <Arrow x1={14} y1={60} x2={74} y2={14} color={C.amber} width={2.4} />
      <Label x={30} y={66} color={C.cyan}>
        v₁ × col 1
      </Label>
      <Label x={70} y={36} color={C.pink}>
        v₂ × col 2
      </Label>
      <Label x={78} y={14} color={C.amber}>
        Mv
      </Label>
    </Frame>
  )
}

export function MatrixRows() {
  return (
    <Frame label="Each output entry is one row of the matrix dotted with the input">
      <Label x={8} y={22} color={C.cyan} size={9}>
        row 1 · v → out 1
      </Label>
      <Label x={8} y={40} color={C.pink} size={9}>
        row 2 · v → out 2
      </Label>
      <Label x={8} y={60} color={C.text} size={8}>
        one dot product per output
      </Label>
    </Frame>
  )
}

export function Layer() {
  return (
    <Frame label="Inputs connect to every output through weights, and each output adds a bias">
      {[16, 36, 56].map((y) => [20, 52].map((y2) => <line key={`${y}-${y2}`} x1={22} y1={y} x2={96} y2={y2} stroke={C.lime} strokeOpacity={0.6} strokeWidth={1.2} />))}
      {[16, 36, 56].map((y) => (
        <circle key={y} cx={22} cy={y} r={5} fill={C.cyan} />
      ))}
      {[20, 52].map((y) => (
        <circle key={y} cx={96} cy={y} r={6} fill={C.pink} />
      ))}
      <Label x={6} y={70} color={C.cyan}>
        x
      </Label>
      <Label x={104} y={38} color={C.pink}>
        y
      </Label>
      <Label x={54} y={70} anchor="middle" color={C.lime}>
        W, plus b
      </Label>
    </Frame>
  )
}

export function ParamCount() {
  return (
    <Frame label="A grid of weights, one per input and output pair, plus one bias per output">
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={14 + c * 14} y={12 + r * 14} width={12} height={12} rx={2} fill={C.cyan} fillOpacity={0.5} />))}
      {[0, 1, 2].map((r) => (
        <rect key={r} x={82} y={12 + r * 14} width={12} height={12} rx={2} fill={C.amber} fillOpacity={0.6} />
      ))}
      <Label x={14} y={66} color={C.cyan}>
        3 × 4 weights
      </Label>
      <Label x={78} y={66} color={C.amber}>
        3 biases
      </Label>
    </Frame>
  )
}

export function Compose() {
  return (
    <Frame label="Applying M then N is the same as applying the single matrix N M">
      <Label x={6} y={26} color={C.text} size={9}>
        x → M → N →
      </Label>
      <Label x={6} y={50} color={C.lime} size={9}>
        x → NM →
      </Label>
      <Label x={96} y={38} color={C.amber} size={9}>
        same
      </Label>
    </Frame>
  )
}

export function Collapse() {
  return (
    <Frame label="Two linear layers stacked with no bend in between act like one linear layer">
      <rect x={10} y={22} width={22} height={28} rx={4} fill={C.cyan} fillOpacity={0.4} />
      <rect x={38} y={22} width={22} height={28} rx={4} fill={C.pink} fillOpacity={0.4} />
      <Label x={64} y={40} color={C.text} size={10}>
        =
      </Label>
      <rect x={76} y={22} width={30} height={28} rx={4} fill={C.lime} fillOpacity={0.45} />
      <Label x={58} y={66} anchor="middle" color={C.text}>
        two layers, one layer
      </Label>
    </Frame>
  )
}

/* ---------------- Module 3: Learning by going downhill ---------------- */

export function LineModel() {
  return (
    <Frame label="A straight line through scattered points, with slope w and intercept b">
      <Axes x="x" y="ŷ" />
      <line x1={14} y1={50} x2={110} y2={14} stroke={C.cyan} strokeWidth={2.2} />
      {[
        [30, 40],
        [52, 40],
        [74, 26],
        [96, 22],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={2.5} fill={C.amber} />
      ))}
      <Label x={18} y={46} color={C.cyan} italic>
        b
      </Label>
      <Label x={86} y={14} color={C.cyan}>
        slope w
      </Label>
    </Frame>
  )
}

export function Mse() {
  return (
    <Frame label="Each miss between a point and the line drawn as a square; the loss is the average area">
      <line x1={10} y1={56} x2={112} y2={20} stroke={C.cyan} strokeWidth={2} />
      <rect x={36} y={30} width={17} height={17} fill={C.pink} fillOpacity={0.25} />
      <line x1={36} y1={30} x2={36} y2={47} stroke={C.pink} strokeWidth={1.6} />
      <circle cx={36} cy={30} r={2.5} fill={C.amber} />
      <rect x={80} y={32} width={10} height={10} fill={C.pink} fillOpacity={0.25} />
      <line x1={80} y1={32} x2={80} y2={42} stroke={C.pink} strokeWidth={1.6} />
      <circle cx={80} cy={42} r={2.5} fill={C.amber} />
      <Label x={60} y={68} anchor="middle" color={C.pink}>
        average of the squares
      </Label>
    </Frame>
  )
}

export function Slope() {
  return (
    <Frame label="A tangent line touching a curve; its steepness is the derivative">
      <Axes x="w" y="L" />
      <path d="M16 10 Q 60 100 108 10" fill="none" stroke={C.cyan} strokeWidth={2} />
      <line x1={22} y1={26} x2={66} y2={58} stroke={C.lime} strokeWidth={1.8} />
      <circle cx={42} cy={41} r={3} fill={C.amber} />
      <Label x={70} y={52} color={C.lime}>
        slope
      </Label>
    </Frame>
  )
}

export function Power() {
  return (
    <Frame label="A bowl-shaped parabola whose slope is twice the distance from the bottom">
      <Axes x="w" y="L" />
      <path d="M20 8 Q 62 104 104 8" fill="none" stroke={C.cyan} strokeWidth={2} />
      <line x1={62} y1={56} x2={62} y2={62} stroke={C.axis} />
      <Label x={62} y={70} anchor="middle" color={C.text}>
        c
      </Label>
      <Label x={86} y={44} color={C.lime}>
        slope 2(w − c)
      </Label>
    </Frame>
  )
}

export function Gradient() {
  return (
    <Frame label="Contour rings of a loss bowl with an arrow pointing uphill and a descent step pointing downhill">
      {[34, 24, 14].map((r) => (
        <ellipse key={r} cx={60} cy={38} rx={r * 1.6} ry={r} fill="none" stroke={C.cyan} strokeOpacity={0.5} />
      ))}
      <circle cx={60} cy={38} r={2.5} fill={C.lime} />
      <Arrow x1={92} y1={30} x2={108} y2={22} color={C.pink} width={1.8} />
      <Arrow x1={92} y1={30} x2={74} y2={35} color={C.lime} width={1.8} />
      <Label x={96} y={16} color={C.pink}>
        ∇L
      </Label>
      <Label x={62} y={66} anchor="middle" color={C.lime}>
        step goes against it
      </Label>
    </Frame>
  )
}

export function DescentStep() {
  return (
    <Frame label="Steps down a bowl: small steps creep, a good step settles, a big step overshoots">
      <path d="M12 10 Q 60 100 108 10" fill="none" stroke={C.cyan} strokeWidth={2} />
      <circle cx={24} cy={26} r={3} fill={C.amber} />
      <circle cx={40} cy={44} r={3} fill={C.amber} />
      <circle cx={52} cy={51} r={3} fill={C.amber} />
      <path d="M24 26 L40 44 L52 51" fill="none" stroke={C.amber} strokeDasharray="2 2" />
      <Label x={60} y={68} anchor="middle" color={C.text}>
        w ← w − η × slope
      </Label>
    </Frame>
  )
}

/* ---------------- Module 4: Predictions as probabilities ---------------- */

export function Softmax() {
  return (
    <Frame label="Raw scores on the left become probability bars that add to one on the right">
      <rect x={10} y={20} width={10} height={36} fill={C.cyan} fillOpacity={0.5} />
      <rect x={24} y={38} width={10} height={18} fill={C.pink} fillOpacity={0.5} />
      <rect x={38} y={50} width={10} height={6} fill={C.amber} fillOpacity={0.5} />
      <Arrow x1={54} y1={38} x2={66} y2={38} color={C.text} width={1.2} />
      <rect x={72} y={16} width={10} height={40} fill={C.cyan} />
      <rect x={86} y={42} width={10} height={14} fill={C.pink} />
      <rect x={100} y={51} width={10} height={5} fill={C.amber} />
      <Label x={60} y={68} anchor="middle" color={C.lime}>
        exponentiate, then share out
      </Label>
    </Frame>
  )
}

export function Shift() {
  return (
    <Frame label="Raising every score by the same amount leaves the probabilities unchanged">
      <Label x={8} y={22} color={C.cyan} size={9}>
        scores 2, 1, 0
      </Label>
      <Label x={8} y={38} color={C.pink} size={9}>
        scores 7, 6, 5
      </Label>
      <Label x={8} y={58} color={C.lime} size={9}>
        same probabilities
      </Label>
    </Frame>
  )
}

export function Temperature() {
  return (
    <Frame label="Low temperature gives one tall bar, high temperature gives even bars">
      <rect x={10} y={12} width={10} height={44} fill={C.cyan} />
      <rect x={24} y={52} width={10} height={4} fill={C.cyan} fillOpacity={0.6} />
      <rect x={38} y={54} width={10} height={2} fill={C.cyan} fillOpacity={0.6} />
      <rect x={70} y={34} width={10} height={22} fill={C.pink} />
      <rect x={84} y={37} width={10} height={19} fill={C.pink} />
      <rect x={98} y={39} width={10} height={17} fill={C.pink} />
      <Label x={30} y={68} anchor="middle" color={C.cyan}>
        cold
      </Label>
      <Label x={90} y={68} anchor="middle" color={C.pink}>
        hot
      </Label>
    </Frame>
  )
}

export function CrossEntropy() {
  return (
    <Frame label="Loss falls from high to zero as the probability of the right answer rises to one">
      <Axes x="p" y="loss" />
      <path d="M18 8 Q 26 52 110 61" fill="none" stroke={C.pink} strokeWidth={2.2} />
      <Label x={108} y={56} anchor="end" color={C.lime}>
        p = 1, loss 0
      </Label>
    </Frame>
  )
}

export function Surprise() {
  return (
    <Frame label="Each halving of the probability adds one bit of surprise">
      <Label x={8} y={18} color={C.text} size={9}>
        p = 1/2 → 1 bit
      </Label>
      <Label x={8} y={34} color={C.text} size={9}>
        p = 1/4 → 2 bits
      </Label>
      <Label x={8} y={50} color={C.text} size={9}>
        p = 1/8 → 3 bits
      </Label>
      <Label x={8} y={66} color={C.lime} size={8}>
        halve p, add one bit
      </Label>
    </Frame>
  )
}

export function Pipeline() {
  return (
    <Frame label="Text becomes an embedding, a layer gives scores, softmax gives category probabilities">
      <Label x={4} y={24} color={C.text} size={8}>
        report
      </Label>
      <Arrow x1={30} y1={21} x2={40} y2={21} color={C.text} width={1} />
      <Label x={42} y={24} color={C.cyan} size={8}>
        e
      </Label>
      <Arrow x1={50} y1={21} x2={60} y2={21} color={C.text} width={1} />
      <Label x={62} y={24} color={C.pink} size={8}>
        We + b
      </Label>
      <Arrow x1={92} y1={21} x2={102} y2={21} color={C.text} width={1} />
      <Label x={104} y={24} color={C.lime} size={8}>
        p
      </Label>
      <Label x={60} y={52} anchor="middle" color={C.text}>
        embed, score, softmax
      </Label>
    </Frame>
  )
}

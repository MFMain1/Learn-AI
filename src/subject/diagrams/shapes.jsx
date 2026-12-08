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

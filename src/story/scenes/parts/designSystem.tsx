// Stop three, System: the wireframe's last screen again, finished, with the
// parts it is made of laid out beside it. Every part lines up with its place
// in the screen. The line is the baseline of the type, then the screen's edge.

import type { ReactNode } from "react";
import { Build, Dot, Hand } from "../../ink";
import { BASELINE, CHECK, SCREEN } from "./designLine";
import { Bloom, Label, Measure, pace, weight } from "./designPens";

const EXACT = weight(1.1);
const HAIR = weight(0.7);

/** The specimen column. Its rows share their height with rows in the screen. */
const COLUMN = { x: 886, w: 256 };
const ROW = { tints: 1938, toggle: 2068, field: 2118, button: 2175 };

/** The screen's side margin. */
const PAD = 18;

function Type() {
  const { x, w } = COLUMN;
  const cap = BASELINE.y - 162;
  const mean = BASELINE.y - 118;
  return (
    <>
      <path className="ink ink-fine" style={HAIR} d={`M${x - 54} ${cap}H${x + w + 10}M${x - 54} ${mean}H${x + w + 10}`} />
      <text x={x} y={BASELINE.y} fontSize={232} className="tint-ink" fontFamily="Instrument Serif, Georgia, serif" letterSpacing="-0.03em" data-fade>
        Aa
      </text>
      <Measure from={[x + w - 4, cap]} to={[x + w - 4, BASELINE.y]} label="162" side={9} className="ink ink-violet" />
      <Label x={x - 54} y={cap - 7}>
        Cap height
      </Label>
    </>
  );
}

/** One violet, six strengths. */
function Tints() {
  const size = 36;
  const gap = (COLUMN.w - size * 6) / 5;
  return (
    <>
      {[0.12, 0.26, 0.42, 0.6, 0.8, 1].map((strength, i) => {
        const x = COLUMN.x + i * (size + gap);
        return (
          <g key={strength}>
            <g className="design-tint" style={pace({ d: i * 0.5 })}>
              <rect className="tint-violet" fillOpacity={strength} x={x} y={ROW.tints} width={size} height={size} rx={8} data-fade />
            </g>
            <rect className="ink ink-violet" style={HAIR} x={x} y={ROW.tints} width={size} height={size} rx={8} />
            <Label x={x + size / 2} y={ROW.tints + size + 17} anchor="middle" size={11}>
              {[100, 200, 300, 400, 500, 600][i]}
            </Label>
          </g>
        );
      })}
    </>
  );
}

function Toggle({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y - 11})`}>
      <rect className="ink" style={EXACT} width={40} height={22} rx={11} />
      <g className="design-track">
        <rect className="tint-violet" width={40} height={22} rx={11} data-fade />
      </g>
      <g className="design-knob">
        <circle className="tint-paper" cx={29} cy={11} r={8} data-fade />
        <circle className="ink" style={EXACT} cx={29} cy={11} r={8} />
      </g>
    </g>
  );
}

function Field({ x, y, w, children }: { x: number; y: number; w: number; children: string }) {
  return (
    <>
      <rect className="ink" style={EXACT} x={x} y={y - 19} width={w} height={38} rx={9} />
      <Label x={x + 14} y={y + 5} size={14}>
        {children}
      </Label>
    </>
  );
}

/** The main action has a wash of colour behind its outline; a quiet one is outline alone. */
function Button({ x, y, w, quiet = false, children }: { x: number; y: number; w: number; quiet?: boolean; children: string }) {
  const pill = { x, y: y - 22, width: w, height: 44, rx: 22 };
  return (
    <>
      {!quiet && <rect className="tint-wash" {...pill} data-fade />}
      <rect className="ink" style={EXACT} {...pill} />
      <text className="tint-ink" x={x + w / 2} y={y + 5.5} textAnchor="middle" fontSize={16} fontWeight={quiet ? 400 : 500} data-fade>
        {children}
      </text>
    </>
  );
}

function Controls() {
  const { x, w } = COLUMN;
  return (
    <>
      <Label x={x} y={ROW.toggle + 5} size={14}>
        Remind me
      </Label>
      <Toggle x={x + w - 40} y={ROW.toggle} />
      <Field x={x} y={ROW.field} w={w}>
        Add a note
      </Field>
      <g className="design-caret">
        <path className="ink ink-violet" style={weight(1.6)} d={`M${x + 92} ${ROW.field - 9}v18`} />
      </g>
      <Button x={x} y={ROW.button} w={w * 0.56}>
        Set off
      </Button>
      <Button x={x + w * 0.56 + 12} y={ROW.button} w={w * 0.44 - 12} quiet>
        Later
      </Button>
    </>
  );
}

/** One corner under the glass, and the steps every gap is made from. */
function CornersAndSpaces() {
  const x = COLUMN.x;
  const y = 2246;
  const r = 52;
  const steps = [8, 16, 24, 32, 40];
  let at = x + 116;
  return (
    <>
      <path className="tint-wash" d={`M${x} ${y + 96}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}H${x + 92}V${y + 96}Z`} data-fade />
      <path className="ink" style={weight(1.6)} d={`M${x} ${y + 96}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}H${x + 92}`} />
      <circle className="ink ink-violet" style={HAIR} cx={x + r} cy={y + r} r={r} />
      <path className="ink ink-violet" style={weight(1)} d={`M${x + r} ${y + r}L${(x + r - r * Math.SQRT1_2).toFixed(1)} ${(y + r - r * Math.SQRT1_2).toFixed(1)}`} />
      <Dot x={x + r} y={y + r} r={3} tone="violet" />
      <Label x={x + r + 8} y={y + r + 4}>
        r 34
      </Label>
      {steps.map((s) => {
        const left = at;
        at += s + 6;
        return (
          <g key={s}>
            <rect className="tint-violet" fillOpacity={0.28} x={left} y={y + 78 - s} width={s} height={s} data-fade />
            <path className="ink ink-fine" d={`M${left} ${y + 82}v8h${s}v-8`} />
            <Label x={left + s / 2} y={y + 106} anchor="middle" size={11}>
              {s}
            </Label>
          </g>
        );
      })}
    </>
  );
}

/** Morning over the hills: the picture that filled the placeholder. 210 by 176. */
function Hills() {
  const ridge = "M0 106L16 97L33 78L45 83L69 43L79 58L87 54L104 85L117 93L134 70L146 77L159 61L178 87L195 95L210 90";
  const middle = "M0 130C30 113 54 109 84 121C112 133 140 119 168 109C186 103 200 105 210 108";
  const front = "M0 152C40 134 84 138 120 150C154 162 184 152 210 140";
  const shaded = ["M71 49L79 70", "M75 57L86 86", "M69 58L79 88", "M83 60L97 92", "M90 61L102 87", "M136 75L143 94", "M161 66L170 88", "M165 72L176 97", "M160 74L167 96", "M172 82L182 99", "M35 82L41 99", "M40 84L46 102"];
  const slopes = "M48 117.6l3.2 8M54 117.6l4.8 12M60 118.1l5.6 14M66 119.1l5.2 13M72 120.5l4 10M78 122.3l2.4 6M10 151.5l3.6 9M17 149.2l5.6 14M24 147.3l7.2 18M31 145.8l7.6 19M38 144.7l6.4 16M45 143.9l4.8 12M52 143.4l2.8 7M136 157.7l2.8 7M143 158.5l4.4 11M150 158.9l5.6 14M157 158.7l5.2 13M164 158.1l4 10M171 156.9l2.4 6";
  return (
    <>
      <clipPath id="design-picture">
        <rect width={210} height={176} rx={12} />
      </clipPath>
      <g clipPath="url(#design-picture)">
        <rect className="tint-paper" width={210} height={176} data-fade />
        <rect className="tint-wash" fillOpacity={0.6} width={210} height={176} data-fade />
        <g className="float" style={pace({ t: 11, a: 7 })}>
          <circle className="tint-paper" cx={122} cy={44} r={20} data-fade />
          <circle className="ink ink-fine" cx={124} cy={43} r={20} />
        </g>
        <path className="tint-violet" fillOpacity={0.12} d={`${ridge}H216V176H0Z`} transform="translate(-4 5)" data-fade />
        <path className="ink" style={weight(1.2)} d={ridge} />
        <path className="ink ink-fine" d={shaded.join("")} />
        <path className="tint-violet" fillOpacity={0.16} d={`${middle}V176H0Z`} data-fade />
        <path className="ink" style={EXACT} d={middle} />
        <path className="tint-violet" fillOpacity={0.2} d={`${front}V176H0Z`} data-fade />
        <path className="ink" style={weight(1.3)} d={front} />
        <path className="ink ink-fine" style={HAIR} d={slopes} />
        <path className="tint-paper" d="M84 176C92 166 122 164 118 156C115 151 104 150 108 146L114 148C112 151 126 153 128 158C131 167 108 168 104 176Z" data-fade />
        <path className="ink" style={EXACT} d="M163 154V126M163 128l-7 11M163 128l7 11M163 136l-9 13M163 136l9 13M179 151V130M179 132l-5 9M179 132l5 9M179 139l-7 10M179 139l7 10M28 141V122M28 124l-5 8M28 124l5 8M28 130l-6 9M28 130l6 9" />
        <path className="ink ink-fine" d="M28 40q5 -5 8 0q4 -5 8 -1M46 28q4 -4 6 0q3 -4 6 -1M22 24q3 -3 5 0q3 -3 5 -1" />
      </g>
      <rect className="ink" style={EXACT} width={210} height={176} rx={12} />
    </>
  );
}

/** A part of the screen that slides across to its place as the screen is finished. */
function Snapped({ children, order }: { children: ReactNode; order: number }) {
  return (
    <g className="design-snap" style={pace({ d: order * 0.14 })}>
      {children}
    </g>
  );
}

/** The left and bottom edges are the line itself, so they are not drawn here. */
function Edge() {
  const { x, y, w, h, r } = SCREEN;
  return (
    <>
      <path className="ink" style={weight(1.5)} d={`M${x} ${BASELINE.y + r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}`} />
      <path className="tint-ink" d={`M${x + w / 2 - 34} ${y + 16}h68a7 7 0 0 1 0 14h-68a7 7 0 0 1 0 -14Z`} data-fade />
      <path className="ink" style={weight(2.4)} d={`M${x + w / 2 - 38} ${y + h - 14}h76M${x + w + 3} ${y + 118}v44`} />
    </>
  );
}

function FinishedScreen() {
  const { x, y, w } = SCREEN;
  const inner = w - PAD * 2;
  const left = x + PAD;
  return (
    <>
      <Snapped order={0}>
        <g transform={`translate(${left} ${y + 44})`}>
          <Hills />
        </g>
      </Snapped>
      <Snapped order={1}>
        <text className="tint-ink" x={left} y={y + 257} fontSize={32} fontFamily="Instrument Serif, Georgia, serif" data-fade>
          Early hills
        </text>
        <Label x={left} y={y + 281} size={14}>
          6 km, back by breakfast
        </Label>
      </Snapped>
      <path className="ink ink-fine" d={`M${left} ${ROW.toggle - 30}h${inner}M${left} ${ROW.toggle + 24}h${inner}`} />
      <Snapped order={2}>
        <Label x={left} y={ROW.toggle + 5} size={14}>
          Remind me
        </Label>
        <Toggle x={left + inner - 40} y={ROW.toggle} />
      </Snapped>
      <Snapped order={3}>
        <Field x={left} y={ROW.field} w={inner}>
          Add a note
        </Field>
      </Snapped>
      <Snapped order={4}>
        <Button x={left} y={ROW.button} w={inner}>
          Set off
        </Button>
      </Snapped>
    </>
  );
}

/** Dotted guides from each part to its place in the screen. */
function Alignment() {
  const from = COLUMN.x + COLUMN.w + 8;
  const to = SCREEN.x + PAD - 8;
  return (
    <>
      {[ROW.toggle, ROW.field, ROW.button].map((y) => (
        <g key={y}>
          <path d={`M${from} ${y}H${to}`} fill="none" stroke="rgb(var(--violet))" strokeWidth={1.2} strokeDasharray="1 5" strokeLinecap="round" data-fade />
          <path className="ink ink-violet" style={weight(1)} d={`M${from - 3} ${y - 3}l6 6m0 -6l-6 6M${to - 3} ${y - 3}l6 6m0 -6l-6 6`} />
        </g>
      ))}
    </>
  );
}

/** The quarter circle that turns the line into a baseline. */
function Turn() {
  const { bend, y } = BASELINE;
  const cx = CHECK.x + bend;
  const cy = y - bend;
  return (
    <>
      <path className="ink ink-fine" style={HAIR} d={`M${cx} ${cy}H${CHECK.x}M${cx} ${cy}V${y}M${CHECK.x} ${y - bend}V${y + 22}M${CHECK.x - 22} ${y}H${cx}`} />
      <Dot x={cx} y={cy} r={3} tone="violet" />
    </>
  );
}

export function System() {
  const { x, y, w, h } = SCREEN;
  return (
    <>
      <Build near={[CHECK.x, BASELINE.y - BASELINE.bend]} after={-60} span={260}>
        <Turn />
      </Build>
      <Build near={[COLUMN.x, BASELINE.y]} after={-120} span={330}>
        <Type />
      </Build>
      <Build near={[COLUMN.x, BASELINE.y]} after={150} span={300}>
        <Tints />
      </Build>
      <Build near={[x, BASELINE.y + 34]} after={-170} span={420}>
        <Bloom x={x + w + 4} y={y + 174} r={112} seed={121} />
        <Edge />
        <FinishedScreen />
      </Build>
      <Build near={[x, BASELINE.y + 34]} after={-120} span={330}>
        <Controls />
      </Build>
      <Build near={[x, BASELINE.y + 34]} after={60} span={200}>
        <Alignment />
      </Build>
      <Build near={[x, BASELINE.y + 34]} after={10} span={270}>
        <CornersAndSpaces />
      </Build>
      <Build near={[x + 40, y + h]} span={240}>
        <Hand x={x + 58} y={y + h + 62} lines={["it all holds", "together"]} size={34} rot={-7} />
      </Build>
    </>
  );
}

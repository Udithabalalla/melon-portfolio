// The three stops on the way to the rock: observe, connect, reframe.

import { Build, Dot, Hand, handCircle, Scribble, Wash } from "../../ink";
import { Pin } from "./ideas-marks";
import { vars } from "./ideas-pen";

function Observe() {
  return (
    <>
      <Build near={[88, 391]} span={200}>
        <Dot x={88} y={391} r={3.6} />
        <Hand x={98} y={374} lines={["Observe"]} size={34} rot={-17} />
      </Build>
      <Build near={[88, 391]} after={90} span={260}>
        <g className="float" style={vars({ "--t": "8s", "--a": 3 })}>
          <path d="M171 372L211 375L207 417L176 414Z" className="tint-wash" data-fade />
          <path d="M149 383L187 382L197 390L193.5 435L145.5 433Z" className="tint-paper" data-fade />
          <path className="ink" d="M148 383C160 382 174 383 188 382M187 381.5L197.5 391M196.8 390C196 405 194.6 420 193.6 436M195 435C178 434.5 160 434 144.5 433M145.6 434.5C146.6 416 148 400 149 382" />
          <path className="ink ink-fine" d="M187 382C187.6 386 187 389 186.4 391.5C190 390 193 390 197 390.5" />
          <circle cx="158" cy="396" r="3" className="ink ink-fine" />
          <Scribble x={154} y={405} w={33} rows={3} gap={7.5} seed={4} />
        </g>
        <Hand x={176} y={474} lines={["Real people", "Real context"]} size={26} rot={-13} />
      </Build>
    </>
  );
}

function Connect() {
  return (
    <>
      <Build near={[311, 552]} span={200}>
        <Dot x={311} y={552} r={3.6} />
        <Hand x={322} y={540} lines={["Connect"]} size={34} rot={-17} />
      </Build>
      <Build near={[311, 552]} after={50} span={260}>
        <path className="ink" d={handCircle(286, 596, 26, 3)} />
        <g className="breathe" style={vars({ "--t": "5s" })}>
          <circle cx="318.5" cy="588" r="24.5" className="tint-paper" data-fade />
          <circle cx="318.5" cy="588" r="24.5" className="tint-violet" fillOpacity={0.42} data-fade />
          <Wash x={313} y={580} r={15} ry={11} seed={6} tone="violet" style={{ fillOpacity: 0.35 }} />
          <path className="ink" d={handCircle(318.5, 588, 24.5, 8)} />
        </g>
        <path className="ink" d={handCircle(349.5, 584, 26.5, 5)} />
        <Hand x={278} y={656} lines={["Find patterns", "& insights"]} size={26} rot={-11} />
      </Build>
    </>
  );
}

function Reframe() {
  return (
    <>
      <Build near={[527, 578]} span={200}>
        <Dot x={527} y={578} r={3.6} />
        <Hand x={534} y={564} lines={["Reframe"]} size={34} rot={-17} />
      </Build>
      <Build near={[527, 578]} after={60} span={260}>
        <g className="float" style={vars({ "--t": "9s", "--d": "-3s", "--a": 3 })}>
          <path d="M544 624L569 622L568 653L542 657Z" className="tint-wash" data-fade />
          <path d="M502 602L550 600L554 652L505 655Z" className="tint-paper" data-fade />
          <Pin x={527} y={602} r={7} />
          <path className="ink" d="M501 602C517 601 534 601 551 600M550 599C551 618 552.5 636 554.5 653M555 651.5C538 652.6 521 654 504 655.5M505 656.5C504 638 503 620 502 601" />
          <circle cx="513" cy="613" r="3" className="ink ink-fine" />
          <path className="ink" d="M538 606L544 610M539.5 604L545.5 608.5" />
          <Scribble x={511} y={623} w={34} rows={4} gap={7} seed={14} />
        </g>
        <Hand x={424} y={703} lines={["Turn insights", "into opportunities"]} size={26} rot={-10} />
      </Build>
    </>
  );
}

export function Stops() {
  return (
    <>
      <Observe />
      <Connect />
      <Reframe />
    </>
  );
}

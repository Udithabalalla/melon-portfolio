// 2026, AI product designer: a person and a machine, talking. The question is
// a tangle; the line carries it across and it comes back clear.

import { Build, Hand } from "../../ink";
import { Fir, Grass, Post, Sign } from "./peopleLand";
import { Arc, Bloom, nib, Solid, vars } from "./peopleMarks";
import { hatch } from "./peoplePen";
import { Walker } from "./peopleWalker";

/** A four-pointed star, like the one beside the name in the header. */
const spark = (x: number, y: number, r: number) => {
  const c = r * 0.16;
  return `M${x} ${y - r}Q${x + c} ${y - c} ${x + r} ${y}Q${x + c} ${y + c} ${x} ${y + r}Q${x - c} ${y + c} ${x - r} ${y}Q${x - c} ${y - c} ${x} ${y - r}Z`;
};

/** A field tablet, propped against a stone. */
function Tablet() {
  return (
    <>
      <Solid d="M520 2119C522 2086 542 2060 578 2052C610 2046 640 2066 654 2092L662 2118Z" />
      <path d="M578 2052L590 2078L624 2090L654 2092M624 2090L632 2117" className="ink ink-fine" />
      <path d={hatch([634, 2096], [656, 2098], [4, 18], 7, 3)} className="ink ink-fine" style={nib(0.6)} />
      <g transform="translate(498 2042) rotate(-5)">
        <Solid d="M12 -3L113 -3Q121 -3 121 5L121 71" ink="ink ink-fine" />
        <Solid d="M8 0L110 0Q118 0 118 8L118 74Q118 82 110 82L8 82Q0 82 0 74L0 8Q0 0 8 0Z" w={1.4} />
        <path d="M8 8L110 8L110 74L8 74Z" className="tint-wash" data-fade />
        <path d="M8 8L110 8L110 74L8 74Z" className="ink ink-fine" />
        <path d={spark(28, 30, 11)} className="tint-ink" data-fade />
        <path d="M48 25L98 25M48 34L86 34M18 52L98 52M18 61L72 61" className="ink ink-fine" />
      </g>
    </>
  );
}

function Question() {
  return (
    <>
      <Solid d="M214 1814C212 1782 234 1770 270 1768C334 1764 398 1764 438 1770C468 1774 480 1790 479 1820C478 1856 464 1870 426 1874C400 1877 372 1876 348 1877C340 1890 332 1900 320 1910C323 1898 323 1888 320 1878C292 1877 266 1878 248 1874C222 1868 215 1848 214 1814Z" />
      <path d="M218 1826C212 1786 230 1772 266 1765C336 1759 406 1761 446 1769C476 1776 484 1796 481 1826C478 1856 470 1866 448 1874" className="ink ink-fine" />
    </>
  );
}

function Answer() {
  return (
    <Solid d="M519 1846L727 1846Q741 1846 741 1860L741 1928Q741 1942 727 1942L579 1942L559 1966L559 1942L519 1942Q505 1942 505 1928L505 1860Q505 1846 519 1846Z" />
  );
}

/** One stroke: tangled in the question, straight in the answer. */
const THOUGHT =
  "M252 1808C270 1788 312 1792 306 1816C298 1848 244 1854 246 1830C248 1802 328 1782 346 1804C362 1826 288 1860 272 1842C256 1820 304 1786 324 1808C340 1830 302 1864 320 1854C350 1836 366 1792 388 1798C410 1806 372 1848 354 1842C338 1834 366 1808 396 1820C422 1830 418 1844 440 1843C480 1840 486 1894 528 1894";

export function Dialogue() {
  return (
    <>
      <Build near={[851, 1877]} span={280}>
        <Bloom x={238} y={1884} r={92} ry={76} seed={3} />
        <Fir x={212} y={2112} h={120} seed={3} t={10} />
        <Fir x={186} y={2116} h={84} seed={6} t={8} />
      </Build>
      <Walker x={322} y={2119} near={[851, 1877]} />
      <Build near={[790, 1935]} span={280}>
        <Question />
        <Tablet />
        <Answer />
      </Build>
      <Build near={[740, 2015]} span={240}>
        <Bloom x={547} y={1896} r={34} seed={5} />
        <Arc d="M764 1870C786 1836 772 1804 738 1794" from={[764, 1870]} to={[738, 1794]} violet />
        <path d="M262 1846C252 1812 292 1786 328 1794C358 1802 336 1846 306 1848C282 1848 292 1812 322 1804C362 1796 396 1814 382 1836" className="ink ink-fine" />
        <path d={THOUGHT} className="ink" style={nib(1.5)} />
        <g className="twinkle" style={vars({ "--t": "3.5s" })}>
          <path d={spark(551, 1892, 20)} className="tint-violet" data-fade />
        </g>
        <path d="M589 1876L713 1876M589 1894L695 1894M589 1912L661 1912" className="ink" />
        <g className="twinkle" style={vars({ "--t": "2.6s", "--d": "-1s" })}>
          <path d={spark(707, 1824, 8)} className="tint-ink" data-fade />
        </g>
        <path d={spark(727, 1812, 4)} className="tint-violet" data-fade />
      </Build>
      <Build near={[716, 2054]} span={180}>
        <Post x={452} y={2120} h={120} seed={6} />
        <Sign x={404} y={2006} w={88} h={40} rot={3} flip seed={7}>
          today
        </Sign>
        <Grass x={452} y={2122} h={22} n={6} seed={5} />
        <Grass x={392} y={2120} h={18} n={5} seed={8} />
        <Hand x={494} y={1808} lines={["better conversations"]} size={28} rot={-6} />
      </Build>
    </>
  );
}

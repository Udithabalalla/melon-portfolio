// The person asking: a desk seen from just above, its front edge drawn by the
// line. A laptop, a sketchbook mid-question, tea, and something green.

import { Build, Dot, Hand, Wash } from "../../ink";
import { Arc, Pin } from "./ideas-marks";
import { across, box, edges, hatch, leaf, surface, vars, weight, xy } from "./ideas-pen";

/** Stem, then leaves as [x, y, angle, length]. */
const STEMS: { d: string; from: string; leaves: [number, number, number, number][] }[] = [
  {
    d: "M1715 703C1712 676 1704 650 1688 624",
    from: "85% 100%",
    leaves: [
      [1688, 624, -124, 27],
      [1694, 634, -176, 23],
      [1698, 641, -66, 22],
      [1705, 657, 166, 24],
      [1708, 665, -58, 18],
      [1712, 681, 176, 16],
    ],
  },
  {
    d: "M1727 703C1734 684 1743 668 1757 650",
    from: "0% 100%",
    leaves: [
      [1757, 650, -50, 25],
      [1749, 660, -98, 19],
      [1746, 664, 4, 20],
      [1736, 681, -88, 16],
      [1735, 684, 10, 16],
    ],
  },
  {
    d: "M1721 703C1724 676 1721 646 1727 617",
    from: "45% 100%",
    leaves: [
      [1727, 617, -84, 26],
      [1725.5, 629, -142, 23],
      [1725, 635, -30, 24],
      [1723.5, 653, -154, 21],
      [1723, 659, -22, 23],
      [1722.5, 679, -148, 17],
    ],
  },
];

function Plant() {
  return (
    <Build near={[1690, 738]} after={-50} span={260}>
      <Wash x={1702} y={654} r={36} ry={42} seed={5} />
      {STEMS.map(({ d, from, leaves }, i) => (
        <g key={d} className="sway" style={vars({ "--t": `${6 + i * 1.4}s`, "--a": "1.2deg", "--d": `${-i * 1.7}s`, "--from": from })}>
          <path className="ink" style={weight(1.15)} d={d} />
          {leaves.map(([x, y, angle, len]) => (
            <path key={`${x}${angle}`} className="ink" style={weight(0.9)} d={leaf(x, y, angle, len)} />
          ))}
        </g>
      ))}
      <path d="M1702 702L1741 702L1736 738L1708 738Z" className="tint-paper" data-fade />
      <path className="ink" style={weight(1.2)} d="M1701.5 702.5C1712 700 1731 700 1741.5 702.5C1742 705 1741.5 707.5 1740.5 710C1729 711.6 1714 711.6 1702.5 710C1701.6 707.5 1701.2 705 1701.5 702M1704 710C1705.5 720 1707 729 1708.5 738.5M1739 710C1738 720 1737 729 1735.5 738M1736 737.5C1727 739.5 1717 739.5 1707.5 737.5" />
      <path className="ink ink-fine" style={weight(0.6)} d={hatch([1737, 712], [1734.5, 734], [-11, 3], 9, 2)} />
    </Build>
  );
}

const screen = surface([1771, 616], [1904, 609], [1774, 695], [1902, 687]);
const deck = surface([1768, 702], [1908, 693], [1796, 731], [1946, 720]);

function Laptop() {
  return (
    <Build near={[1700, 741]} span={300}>
      <path d="M1768 702L1764.5 610L1910.5 603L1908 693L1946 720L1945 725L1799 736L1796 731Z" className="tint-paper" data-fade />
      <path d="M1786 604L1917 610L1913 684L1789 690Z" className="tint-wash" fillOpacity={0.6} data-fade />
      <path className="ink" style={weight(1.25)} d="M1768.5 703C1767 672 1765.8 644 1764.5 616C1764.3 611 1766 609.3 1770.5 609.2C1816 607.5 1860 605 1905 603.2C1909.5 603 1911.2 605 1911 609.5C1910.3 637 1909 666 1908 694" />
      <path className="ink ink-fine" d={edges([screen(0, 0), screen(1, 0), screen(1, 1), screen(0, 1), screen(0, 0)], 7)} />
      <path className="ink" style={weight(1.25)} d={edges([[1767, 702.2], [1909, 692.8], [1946, 720], [1796, 731], [1768, 702]], 3)} />
      <path className="ink" style={weight(1.1)} d="M1796 731C1795.8 734.5 1797 736.2 1800 736L1942 725.4C1945.5 725 1946.5 723 1946 720" />
      {/* Keys, row by row. */}
      <path className="ink ink-fine" d={[0.16, 0.28, 0.4, 0.52].flatMap((t, r) => [0, 1, 2, 3, 4, 5, 6, 7].map((k) => across(deck, t, 0.08 + k * 0.105 + r * 0.004, 0.155 + k * 0.105))).join("")} />
      <path className="ink ink-fine" d={box(deck, 0.36, 0.66, 0.62, 0.92)} />
      <path className="ink" style={weight(1.1)} d={across(screen, 0.18, 0.09, 0.34) + across(screen, 0.32, 0.17, 0.6) + across(screen, 0.6, 0.25, 0.52) + across(screen, 0.88, 0.09, 0.2)} />
      <path className="ink ink-violet" d={across(screen, 0.46, 0.25, 0.74) + across(screen, 0.74, 0.17, 0.44)} />
      <g className="twinkle" style={vars({ "--t": "1.6s" })}>
        <path className="ink ink-violet" d={`M${xy(screen(0.49, 0.68))}L${xy(screen(0.49, 0.8))}`} />
      </g>
      {/* A reminder stuck to the lid. */}
      <g className="sway" style={vars({ "--t": "6s", "--d": "-2s", "--a": "1.5deg", "--from": "50% 0%" })}>
        <path d="M1894 596L1926 599L1922 631C1912 631.5 1902 630 1891 627Z" className="tint-paper" data-fade />
        <path d="M1897 599L1929 602L1925 633L1894 629Z" className="tint-wash" data-fade />
        <path className="ink" style={weight(1.05)} d="M1893 596C1904 596.5 1915 598 1927 599M1926 598C1925 609 1923.5 620 1922 631.5M1923 631C1912 631.5 1902 630 1890.5 627M1891 628C1892 617 1893 607 1894 595" />
        <path className="ink ink-fine" d="M1902 608L1902.3 611M1911 609L1911.2 612M1899.5 616C1902 621.5 1909.5 622.5 1913 617.5" />
      </g>
    </Build>
  );
}

const leftPage = surface([1966, 694], [2046, 690], [1942, 739], [2041, 737], 7);

function Sketchbook() {
  return (
    <Build near={[1760, 746]} span={320}>
      <path d="M1966 694C1990 680 2028 681 2046 690C2064 680 2102 679 2126 689L2146 737L2145 741C2116 733 2068 733 2041 742C2016 734 1970 736 1942 743L1941 739Z" className="tint-paper" data-fade />
      <path d="M1996 687L2042 684L2036 730L1978 733Z" className="tint-wash" fillOpacity={0.55} data-fade />
      <path className="ink" style={weight(1.25)} d="M1941 740C1949 724 1957 709 1967 693C1990 682 2027 681 2046 690.5M2045 690.5C2064 681 2102 680 2127 689C2133 704 2140 720 2146 736.5" />
      <path className="ink" style={weight(1.25)} d="M1940 739.5C1970 729 2016 727 2041.5 737.5M2040 737.5C2067 727 2116 726 2147 736M2046 690C2045 706 2043 722 2041 738" />
      <path className="ink ink-fine" d="M1941 742.5C1970 732.5 2016 731 2041 740.5C2067 730.5 2116 729.5 2146.5 739" />
      <path className="ink ink-fine" style={weight(0.6)} d={hatch([2047, 693], [2043, 735], [11, -4], 13, 6)} />
      {/* Left: screens, tried and tried again. Right: the question behind them. */}
      <path className="ink ink-fine" d={edges([leftPage(0.14, 0.14), leftPage(0.36, 0.14), leftPage(0.36, 0.76), leftPage(0.14, 0.76), leftPage(0.14, 0.14)], 11, 1.5) + edges([leftPage(0.55, 0.2), leftPage(0.8, 0.2), leftPage(0.8, 0.62), leftPage(0.55, 0.62), leftPage(0.55, 0.2)], 17, 1.5)} />
      <path className="ink ink-fine" d={across(leftPage, 0.28, 0.17, 0.32) + across(leftPage, 0.4, 0.17, 0.28) + across(leftPage, 0.32, 0.6, 0.74) + across(leftPage, 0.82, 0.55, 0.86) + across(leftPage, 0.44, 0.4, 0.51) + `M${xy(leftPage(0.48, 0.37))}L${xy(leftPage(0.51, 0.44))}L${xy(leftPage(0.47, 0.5))}`} />
      <path d={box(leftPage, 0.17, 0.52, 0.33, 0.66)} className="tint-violet" fillOpacity={0.6} data-fade />
      <path d={box(leftPage, 0.6, 0.42, 0.75, 0.54)} className="tint-violet" fillOpacity={0.6} data-fade />
      <g transform="matrix(1 -0.05 -0.14 0.76 2058 709)">
        <Hand x={0} y={0} lines={["why?"]} size={29} rot={0} />
      </g>
      <path className="ink ink-violet" d="M2055 716.5C2068 713 2083 712.5 2099 714.5" />
    </Build>
  );
}

function Pen() {
  return (
    <Build near={[1840, 747]} span={180}>
      <path d="M2100 716L2109 709.5L2167 690L2170 694.5L2111.5 715Z" className="tint-paper" data-fade />
      <path d="M2140 699L2166 690.3C2169.5 689.5 2171.5 693.5 2168.5 695L2142.2 704.3Z" className="tint-solid" fillOpacity={0.88} data-fade />
      <path className="ink" style={weight(1.1)} d="M2099.5 716L2108.5 709.5L2166 690.2C2169.8 689.3 2171.8 693.5 2168.5 695.2L2111 715ZM2108.5 709.5L2111 715M2139 699.3L2141.5 704.6" />
      <path d="M2099.5 716L2103.2 713.3L2104.4 715.6Z" className="tint-ink" data-fade />
      <path className="ink ink-fine" style={weight(0.6)} d={hatch([2114, 717], [2138, 708.5], [6, 1.5], 6, 9)} />
    </Build>
  );
}

function Tea() {
  return (
    <Build near={[1820, 747]} span={240}>
      <Wash x={2202} y={712} r={25} ry={25} seed={12} />
      <path d="M2170 688C2170 682 2210 682 2210 688L2206 730C2204 737 2176 737 2174 730Z" className="tint-paper" data-fade />
      <path d="M2174 689.5C2180 686 2201 686 2206.5 689.5C2200 693 2180 693 2174 689.5Z" className="tint-solid" fillOpacity={0.82} data-fade />
      <path className="ink" style={weight(1.2)} d="M2170 688C2170 681.5 2210 681.5 2210 688C2210 694.5 2170 694.5 2170 688ZM2170 688C2171 703 2172.5 717 2174 730C2176 737 2204 737 2206 730C2207.5 717 2209 703 2210 688" />
      <path className="ink" style={weight(1.1)} d="M2209 696C2221 692 2227 699 2224 709C2221.5 718 2214 721.5 2207 721M2208.5 701C2216 698.5 2220 702 2218.5 708.5C2217 714 2213 716 2207.5 716" />
      <path className="ink ink-fine" style={weight(0.6)} d={hatch([2207.5, 697], [2204, 729], [-13, 4], 12, 3)} />
      {/* The tea bag's tag. */}
      <g className="sway" style={vars({ "--t": "5s", "--a": "3deg", "--from": "40% 0%" })}>
        <path className="ink ink-fine" d="M2183 693C2182 699 2182.5 705 2182 711" />
        <path d="M2177.5 711L2187 712L2186 723L2176.5 722Z" className="tint-paper" data-fade />
        <path className="ink ink-fine" d="M2177.5 711L2187.2 712L2186 723L2176.5 722Z" />
        <circle cx={2181.8} cy={717} r={1.8} className="tint-violet" data-fade />
      </g>
      <g className="drift" style={vars({ "--t": "7s" })}>
        <path className="ink ink-fine" d="M2184 675C2174 660 2194 650 2187 634C2183 625 2187 617 2192 611" />
      </g>
      <g className="drift" style={vars({ "--t": "9s", "--d": "-4s" })}>
        <path className="ink ink-fine" d="M2197 675C2190 664 2204 656 2199 645C2196 638 2199 633 2202 629" />
      </g>
    </Build>
  );
}

/** The desk's own thickness, and a page that slipped halfway over its edge. */
function Edge() {
  return (
    <>
      <Build near={[1740, 745]} span={260}>
        <Arc d="M1652 566C1668 584 1674 596 1676 612" dotted />
        <Pin x={1652} y={566} r={2.6} />
        <path className="ink ink-fine" d="M1716 755C1760 757 1802 757.5 1842 757" />
        <path d="M1843 736L1910 731C1912 748 1916 760 1921 773C1898 776 1876 778 1853 779C1849 765 1846 752 1843 736Z" className="tint-paper" data-fade />
        <path d="M1849 750L1914 746L1921 773L1853 779Z" className="tint-wash" fillOpacity={0.6} data-fade />
        <path className="ink" style={weight(1.15)} d="M1843 736C1845 752 1849 766 1853 780M1851.5 779C1875 778.5 1899 776 1922.5 772.5M1921 774C1916.5 761 1912.5 747 1910.5 731M1845 746C1868 746 1890 745.5 1913.5 744" />
        <path className="ink ink-fine" d="M1859 758L1900 755.5M1861 766L1886 764.5" />
      </Build>
      <Build near={[1930, 745]} span={440}>
        <path className="ink ink-fine" d="M1925 755.5C2010 753.5 2100 754 2186 755C2226 756 2251 772 2252 812" />
      </Build>
      <Build near={[2262, 806]} span={60}>
        <Dot x={2262} y={806} r={3.2} />
      </Build>
    </>
  );
}

export function Desk() {
  return (
    <>
      <Laptop />
      <Plant />
      <Edge />
      <Tea />
      <Sketchbook />
      <Pen />
    </>
  );
}

// The first stretch of the line, before it has met anyone: ruled, square, and
// sure of itself. It runs like a digital signal that softens into a curve as
// it nears the person.

const FROM = 322;
const TO = 802;
const Y = 702;
/** One pulse, up and down. */
const PULSE = 60;

function signal() {
  let d = "";
  for (let x = FROM; x <= TO; x++) {
    const t = (x - FROM) / (TO - FROM);
    // From nearly square to a plain wave, and from tall to almost still.
    const square = 0.8 + 18 * (1 - t) ** 2.4;
    const height = 3 + 25 * (1 - t) ** 0.8;
    const wave = Math.sin(2 * Math.PI * ((x - FROM) / PULSE - 0.25));
    const y = Y - (height * (1 + Math.tanh(square * wave) / Math.tanh(square))) / 2;
    d += `L${x} ${y.toFixed(1)}`;
  }
  return d;
}

export const STIFF = `M-60 405H148L190 447V648L244 ${Y}H${FROM}${signal()}C828 ${Y} 859 687.6 889 682.6`;

/** The same stretch, drawn by hand. The line learns it from a visitor's scribble. */
export const SOFT = "M-60 405L60 405C108 405 143 428 167 459S215 545 249 599C296 672 390 701 540 703C670 704.6 790 700 889 682.6";

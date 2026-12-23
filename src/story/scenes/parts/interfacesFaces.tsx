// Two small portraits: the planner on the persona card and the caregiver on
// the phone. Drawn large around the bridge of the nose, then scaled down.

import { rng } from "../../ink";
import { vars } from "./interfacesKit";

const w = (weight: number) => vars({ "--w": weight });

type PortraitProps = { x: number; y: number; scale?: number };

/** Short hairs of a beard, fanned along the jaw from ear to chin. */
function beard() {
  const r = rng(5);
  return Array.from({ length: 46 }, (_, i) => {
    const a = ((168 - i * 2.75) * Math.PI) / 180;
    const from = 0.76 + r() * 0.12;
    const to = 0.94 + r() * 0.04;
    const at = (k: number, lean: number) => `${(Math.cos(a + lean) * 29 * k - 0.5).toFixed(1)} ${(Math.sin(a + lean) * 37 * k + 8.5).toFixed(1)}`;
    return `M${at(from, 0)}L${at(to, -0.05)}`;
  }).join("");
}

export function Planner({ x, y, scale = 0.55 }: PortraitProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-34 54C-50 61 -70 66 -79 80L-80 76H62C56 70 38 66 14 60L0 46L-26 22Z" className="tint-paper" data-fade />
      <path d="M-30 14C-38 16 -44 2 -38 -8C-46 -34 -30 -66 4 -67C24 -67 34 -54 30 -34L31 -9L30 9C29 20 26 29 21 36C16 43 8 47 1 46C-10 45 -24 36 -30 14Z" className="tint-paper" data-fade />
      <path d="M27 -34C29 -25 31 -16 29.5 -9C28.5 -4 31 2 30 9C29 20 26 29 21 36C16 43 8 47 1 46C-10 45 -22 36 -27 22" className="ink" style={w(2)} />
      {/* Grey hair, combed back. */}
      <path d="M-31 -5C-39 -14 -43 -30 -37 -44C-30 -60 -12 -68 6 -67C22 -66 33 -57 31 -44C30 -39 29 -36 27 -33" className="ink" style={w(2)} />
      <path d="M27 -33C18 -43 2 -46 -10 -41C-19 -37 -24 -28 -24 -16M26 -39C14 -50 -4 -52 -17 -45C-27 -38 -31 -26 -31 -12M29 -46C14 -59 -10 -58 -23 -49C-33 -41 -37 -29 -35 -17M16 -62C-4 -65 -24 -57 -32 -44M-27 -28C-28 -20 -28 -14 -27 -8" className="ink" style={w(1.4)} />
      <path d="M-30 -7C-36 -12 -42 -6 -40 4C-38 12 -33 16 -28 13M-35 -2C-37 2 -36 6 -33 8" className="ink" style={w(1.6)} />
      <path d="M-6 -20C0 -24 7 -23 11 -19M17 -20C21 -23 25 -22 28 -19" className="ink" style={w(2.6)} />
      {/* Glasses, and eyes that are paying attention. */}
      <path d="M-7 -13H11C13 -13 14 -11 14 -8C14 -1 11 3 4 3C-5 3 -9 -1 -9 -8C-9 -11 -9 -13 -7 -13ZM18 -13H29C31 -13 31 -11 31 -8C31 -1 29 2 24 2C19 2 17 -2 17 -8C17 -11 17 -13 18 -13ZM14 -9C15 -10 16 -10 17 -9M-9 -9L-32 -6" className="ink" style={w(1.7)} />
      <path d="M-2 -5C1 -8 6 -8 8 -5M20 -5C22 -8 26 -8 28 -5" className="ink" style={w(1.5)} />
      <path d="M2 -5.8A2.3 2.3 0 0 0 6.5 -5.8ZM22 -5.8A2.1 2.1 0 0 0 26 -5.8Z" className="tint-ink" data-fade />
      <path d="M17 4C19 8 21 11 20.5 14C19.5 17.5 14 18 11 16M20 28C14 30.5 6 30 1 27M12 34C10 35 7 35 5 34" className="ink" style={w(1.6)} />
      <path d={`${beard()}M7 24L8 21M11 23L12 20M16 23L16 20M20 24L19 21`} className="ink" style={w(1.1)} strokeOpacity={0.75} />
      <path d="M-26 24C-26 38 -28 46 -34 54M4 47C5 53 8 57 14 60" className="ink" style={w(1.8)} />
      <path d="M-34 54C-30 62 -24 70 -16 75L0 60L6 75L15 60M-34 54C-50 61 -70 64 -80 76M15 61C32 66 50 68 60 76M-60 76C-58 73 -57 71 -55 70" className="ink" style={w(1.8)} />
    </g>
  );
}

export function Carer({ x, y, scale = 0.55 }: PortraitProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M46 -6C52 -13 66 -9 68 3C70 16 58 25 48 21C42 18 41 2 46 -6Z" className="tint-solid" data-fade />
      <path d="M-4 60C-18 65 -42 68 -52 84L-58 110H90C88 96 86 84 78 76C66 64 52 60 38 54L30 16L4 36Z" className="tint-paper" data-fade />
      <path d="M-26 -32C-29 -24 -31 -16 -29 -8C-28 -4 -31 2 -30 8C-29 18 -25 26 -20 33C-15 40 -9 44 -3 43.5C8 42 21 33 29 16C52 -10 20 -74 -26 -32Z" className="tint-paper" data-fade />
      <path d="M-28 -24C-29.5 -18 -30.5 -13 -29 -8C-28 -4 -31 2 -30 8C-29 18 -25 26 -20 33C-15 40 -9 44 -3 43.5C8 42 21 33 27 20" className="ink" style={w(2)} />
      {/* Hair parted in the middle and pinned up, with a few strands that got away. */}
      <path d="M-29 -20C-37 -44 -20 -66 5 -67C35 -68 52 -43 48 -12C47 2 44 13 36 21C34 14 38 8 40 2C41 -7 35 -12 29 -8C23 -23 9 -33 -5 -47C-12 -38 -22 -31 -29 -20Z" className="tint-solid" data-fade />
      <path d="M2 -60C22 -60 38 -44 42 -20M-1 -55C18 -52 33 -38 39 -19M-3 -50C12 -43 27 -30 34 -14M-8 -48C-16 -42 -24 -34 -28 -26M-6 -58C-18 -52 -27 -42 -29 -32M50 -3C58 -7 65 0 62 10M47 4C53 0 60 4 58 14" className="ink ink-paper" style={w(1.1)} strokeOpacity={0.6} />
      <path d="M-29 -22C-33 -12 -33 -2 -35 6M30 -8C27 2 29 12 25 22M44 14C46 22 43 28 45 35M66 -4C70 -9 74 -9 77 -7M58 23C61 27 60 31 63 34M4 -67C12 -71 22 -70 29 -65" className="ink" style={w(1.2)} />
      <path d="M31 -4C36 -8 40 -4 39 3C37 10 33 14 30 12" className="ink" style={w(1.6)} />
      <circle cx={34} cy={17} r={2.2} className="tint-violet" data-fade />
      <path d="M-25 -13.5C-22 -16.5 -17 -16.5 -13 -14.5M0 -15.5C5 -19 11 -18.5 16 -13.5" className="ink" style={w(1.9)} />
      {/* Looking down, kindly. */}
      <path d="M-24 -5C-21 -2.5 -16 -2.5 -12.5 -5M1 -5C5 -1.5 11 -1.5 15 -5M-23 -4L-25.5 -2.5M-19 -3L-20 -0.5M14 -4L17 -2M10 -2.5L11.5 0.5" className="ink" style={w(1.9)} />
      <path d="M-23 -8.5C-20 -10 -16 -10 -14 -8.5M3 -9C7 -11 11 -10.5 14 -8.5" className="ink" style={w(1)} strokeOpacity={0.6} />
      <path d="M-16 6C-18 9 -19.5 12 -18.5 14C-17 16.5 -13 16.5 -10 14.5M-18 25C-13 28.5 -3 28.5 4 23M-12 32.5C-9 34 -5 34 -3 32.5" className="ink" style={w(1.6)} />
      <path d="M4 41C4 49 2 55 -4 60M30 22C30 36 32 46 38 54M12 44C12 50 14 56 18 60" className="ink" style={w(1.8)} />
      <path d="M-4 60C-18 65 -42 68 -52 84C-56 92 -58 100 -58 110M38 54C52 60 66 64 78 76C86 86 88 96 90 110M-5 60C0 74 8 86 15 94C24 84 33 70 38 54M-14 63C-8 82 4 98 14 108M46 58C42 76 30 92 18 104" className="ink" style={w(1.7)} />
    </g>
  );
}

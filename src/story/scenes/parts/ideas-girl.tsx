// The photograph on the wall: someone with a backpack, seen from behind, on
// their way somewhere. Drawn in the photo's own space, 86 by 84.

import { weight } from "./ideas-pen";

function Street() {
  return (
    <>
      <path d="M56 1L85 1L85 60L66 56L62 40Z" className="tint-shade" fillOpacity={0.3} data-fade />
      <path d="M71 1L85 1L85 60L74 57Z" className="tint-shade" fillOpacity={0.3} data-fade />
      <path d="M1 46L30 50L30 62L1 66Z" className="tint-shade" fillOpacity={0.22} data-fade />
      <path className="ink" style={weight(0.6)} d="M56 1L62.5 44M71 1.5L74.5 56M79 1L80.5 58M60 10L85 5M61.5 24L85 21M63 37L85 38M75.5 56L85 60" />
      <path className="ink" style={weight(0.45)} d="M58 3L61 22M61 2L64 30M64 2L66.5 34M67 2L69.5 40M73 4L75.5 34M76 4L77.5 40M82 3L82.5 34M66 40L68.5 53M70 42L72 54M77 42L78 56M83 41L83 57" />
      <path className="ink" style={weight(0.5)} d="M1 66C10 64.5 20 62.5 29 61.5M61 57C70 59 78 61.5 85 64M4 83C13 74 21 67 29 62M84 82C76 75 70 69 65 65" />
      <path className="ink" style={weight(0.8)} d="M12 38L12.6 64M22.5 44L22.8 62.5M67.5 38L68 58" />
      <path className="ink" style={weight(0.5)} d="M12 38C9.5 37.5 8 38.5 7.5 40M3 48C6 45 9 45.5 11 48M14 50C17 47 20 47.5 22 50M24 51C26 49.5 28 49.5 30 51" />
    </>
  );
}

function Girl() {
  return (
    <>
      <path d="M38.5 27C34 29 30.5 30 29 34C27.5 39 26.5 46 26.8 52L27.5 66L31 72L33 84L63 84L63.5 71L66.5 64C67 56 65.5 44 63 36C61.5 31 57 29 52 27Z" className="tint-paper" data-fade />
      {/* Jeans, then the shirt over them. */}
      <path d="M34 73C43 76 53 76 62 72.5L63 84L33.5 84Z" className="tint-solid" fillOpacity={0.86} data-fade />
      <path className="ink" style={weight(0.8)} d="M34 73.5C43 76.5 53 76.5 62 72.8M34 73L33.5 84M62 72.5L63 84" />
      <path className="ink" style={weight(0.95)} d="M37 28.5C32.5 30 30 31.5 29 35C27.8 40 26.9 45 26.7 49.5M26.7 49.5C28.5 50.8 30.5 51.2 32.2 50.8M27.2 50.5C26.6 56 27 61 28.2 65.5C29 68.5 30.5 71 32.6 72.5M31.6 51.5C31.8 55 32.2 58 33 61" />
      <path className="ink" style={weight(0.95)} d="M54 28.5C58.8 30 61.8 31.8 62.8 35.5C64 40 65 44.5 65.3 49M65.3 49C63.5 50.5 61.8 51 60 50.8M65 50C66.3 55 66.3 60 65 64.5C64 68 62.8 70.5 61 72M60.6 51.5C61 55 60.8 58 60.2 61" />
      <path className="ink" style={weight(0.55)} d="M35.5 31C34.5 36 34 41 34 45M58 31.5C59 36 59.5 41 59.3 45M31 37C31.5 41 31.6 45 31.4 48M62 38C61.7 42 61.8 45 62 47.5" />
      {/* The backpack. */}
      <path d="M36.5 40C36.7 34.5 40.5 32.5 46.5 32.4C52.8 32.4 56.5 34.5 56.9 40L58.6 66C58.8 71.5 56 73.8 50 74.2L43.5 74.2C37.5 73.8 34.8 71.5 35 66Z" className="tint-paper" data-fade />
      <path d="M36.5 40C36.7 34.5 40.5 32.5 46.5 32.4C52.8 32.4 56.5 34.5 56.9 40L58.6 66C58.8 71.5 56 73.8 50 74.2L43.5 74.2C37.5 73.8 34.8 71.5 35 66Z" className="tint-solid" fillOpacity={0.44} data-fade />
      <path d="M51 33C55 34 56.7 36.5 56.9 40L58.6 66C58.8 71 56.5 73.5 52 74C54.5 62 54 46 51 33Z" className="tint-solid" fillOpacity={0.32} data-fade />
      <path className="ink" style={weight(1)} d="M36.5 40C36.7 34.5 40.5 32.5 46.5 32.4C52.8 32.4 56.5 34.5 56.9 40L58.6 66C58.8 71.5 56 73.8 50 74.2L43.5 74.2C37.5 73.8 34.8 71.5 35 66Z" />
      <path className="ink" style={weight(0.7)} d="M36.3 45.5C43 48 50.5 48 57.2 45.2M35.8 53.5C43 56 51 56 58 53M39 56C38.6 62 38.8 67 40 71M54.5 55.5C55 61 55 66 54 70.5M44 57.5L44 61M50 57.3L50.2 61" />
      <path className="ink" style={weight(1.2)} d="M39.5 35C38 32 37 30 36.8 28.2M53.8 35C55.2 32.5 56 30.5 56.2 28.5M43.5 32.5C43.7 29.5 49.5 29.5 49.7 32.5" />
      {/* Long hair, a little wind in it. */}
      <path d="M46.6 1.8C41.6 1.6 38 5 37.9 10.4C37.8 14.5 37.4 18 35.6 21.5C34.2 24.2 33.2 27 34 30.6C34.4 32.6 35.2 34.2 36 35.2C36.4 33.8 37.1 32.7 38 32C38.4 33.7 39.2 35 40.3 35.8C40.7 33.8 41.6 32.2 42.8 31C43.6 29.6 44.8 28.8 46.2 28.6C48.2 28.7 49.7 29.9 50.7 31.5C51.4 32.7 52 33.8 52.4 34.9C53.1 33.6 53.5 32.4 53.8 31.2C55.2 32.2 57 32.8 59 32.6C57.8 31 57.7 29.4 57.6 27.6C57.5 24 56.2 21.4 55.6 18C55.1 15 55.6 12.6 55.2 9.6C54.4 4.8 51.4 1.9 46.6 1.8Z" className="tint-solid" data-fade />
      <path className="ink ink-paper" style={weight(0.4)} strokeOpacity={0.55} d="M43 5.5C40.8 9.5 41 15 39.8 20.5C39 24 38 26.5 37.8 29.5M47.4 4.5C47 10 47.2 16 46 22M50.8 6.5C51.8 11 51.2 16.5 52.3 21C52.9 24 54.2 26 55 28.5" />
      <path className="ink" style={weight(0.55)} d="M35.3 22C33.8 25 32 27.2 30.2 28M57.4 25C58.3 27.5 60 29.2 62 29.6M37.9 7.5C37 8.5 36.6 9.8 36.5 11.5" />
    </>
  );
}

export function Photograph() {
  return (
    <>
      <Street />
      <Girl />
      <path className="ink" style={weight(0.7)} d="M0.5 0.5L85.8 0.2M85.6 0L86.2 84M86.5 84.2L0.3 84.5M0.5 85L0.2 0.3" />
    </>
  );
}

// The thinker on his rock, traced from the concept. The line runs along the
// rock's top edge, disappears behind him and leaves from his knee.

import { thinker } from "../../art/thinker";
import { Build, Drawing } from "../../ink";
import type { InkDrawing } from "../../types";
import { vars } from "./ideas-pen";

/** Everything he hides, as one shape: hair, back, seat, legs, shoe, knee, elbow, face. */
const SILHOUETTE =
  "M868 457C846 455 827 468 829 484C826 499 830 510 838 514C820 517 812 521 802 528C780 547 768 570 761 586C752 602 747 615 744 630C740 645 738 652 747 657C752 664 760 665 772 664L872 660L896 645C894 675 895 706 899 729L906 735L979 732C978 722 958 718 944 709L948 698C946 672 945 648 942 624C941 614 938 607 924 605L927 597C919 582 911 562 903 541L901 531L914 527L893 519L894 500L889 478C893 464 880 458 868 457Z";

/** Whether every point of a path lies in the shrub's corner of the drawing. */
const inShrub = ({ d }: { d: string }) => {
  const n = d.match(/-?[\d.]+/g)!.map(Number);
  return n.every((v, i) => (i % 2 ? v > 565 && v < 673 : v > 620 && v < 752)) && n.some((v, i) => i % 2 === 0 && v < 738);
};

const split = (drawing: InkDrawing, keep: (p: { d: string }) => boolean): InkDrawing => ({
  strokes: drawing.strokes.filter(keep),
  fills: drawing.fills.filter(keep),
});

const shrub = split(thinker, inShrub);
const figure = split(thinker, (p) => !inShrub(p));
const at = (share: number) => Math.round(figure.strokes.length * share);

export function Thinker() {
  return (
    <>
      <Build near={[560, 590]} span={40}>
        <path d={SILHOUETTE} className="tint-paper" data-fade />
      </Build>
      <Build near={[640, 675]} after={-40} span={240}>
        <g className="sway" style={vars({ "--t": "7s", "--a": "0.9deg", "--from": "62% 100%" })}>
          <Drawing data={shrub} />
        </g>
      </Build>
      <Build near={[640, 675]} after={-70} span={240}>
        <Drawing data={figure} to={at(0.36)} />
      </Build>
      <Build near={[640, 675]} after={20} span={240}>
        <Drawing data={figure} from={at(0.36)} to={at(0.68)} />
      </Build>
      <Build near={[700, 668]} after={60} span={240}>
        <Drawing data={figure} from={at(0.68)} />
      </Build>
    </>
  );
}

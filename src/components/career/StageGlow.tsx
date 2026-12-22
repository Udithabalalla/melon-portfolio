// The pool of light behind the stage, and the time of day it carries.
// `warmth` runs from 0 (blue hour, the first chapter) to 1 (first light, the
// last): a cool, verdigris-tinted air fades out as copper light fades in.
// `bloom` swells it once, at "The next piece is yours". Three stacked layers
// cross-fade on opacity alone, so it all runs on the compositor.

type Props = {
  warmth: number;
  bloom?: boolean;
  className?: string;
};

const layer = "story-glow absolute inset-0 transition-opacity duration-[1600ms] ease-expo motion-reduce:transition-none";

export function StageGlow({ warmth, bloom = false, className = "absolute inset-0" }: Props) {
  const w = Math.min(1, Math.max(0, warmth));
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <div className={`${layer} story-glow-dawn`} style={{ opacity: 1 - w }} />
      <div className={layer} style={{ opacity: w }} />
      <div className={`${layer} story-glow-bloom`} style={{ opacity: bloom ? 1 : 0 }} />
    </div>
  );
}

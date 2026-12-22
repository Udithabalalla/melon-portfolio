// The chapter ruler along the bottom edge: one segment per chapter, with
// play, previous and next as quiet text controls.

import type { Chapter } from "../../data/story";

type Props = {
  chapters: Chapter[];
  index: number;
  onSelect: (i: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onRestart: () => void;
  playing: boolean;
  onTogglePlay: () => void;
  /** Seconds each chapter stays up while playing. */
  dwell: number;
};

const pad = (n: number) => String(n).padStart(2, "0");

export function StoryNav({ chapters, index, onSelect, onPrev, onNext, onRestart, playing, onTogglePlay, dwell }: Props) {
  const last = chapters.length - 1;
  const nextLabel = index === 0 ? "Begin the story" : index < last ? chapters[index + 1].label : "Start again";

  return (
    <nav aria-label="Career story" className="flex flex-wrap items-end gap-x-5 gap-y-1 sm:flex-nowrap lg:gap-x-10">
      <button
        type="button"
        onClick={onTogglePlay}
        aria-pressed={playing}
        aria-label={playing ? "Pause the story" : "Play the story"}
        className="group hidden shrink-0 items-center gap-2 pb-[22px] text-[11px] font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-paper sm:inline-flex"
      >
        <span aria-hidden className="grid h-4 w-4 place-items-center rounded-full border border-current">
          {playing ? (
            <span className="flex gap-[2px]">
              <span className="h-[6px] w-[1.5px] bg-current" />
              <span className="h-[6px] w-[1.5px] bg-current" />
            </span>
          ) : (
            <span className="ml-[1px] h-0 w-0 border-y-[3.5px] border-l-[5px] border-y-transparent border-l-current" />
          )}
        </span>
        <span className="w-10 text-left">{playing ? "Pause" : "Play"}</span>
      </button>

      {/* The ruler */}
      <ol
        style={{ gridTemplateColumns: `repeat(${chapters.length}, minmax(0, 1fr))` }}
        className="order-first grid min-w-0 basis-full gap-1.5 sm:order-none sm:basis-auto sm:flex-1 sm:gap-2.5">
        {chapters.map((c, i) => {
          const active = i === index;
          const fill = i < index ? "scale-x-100" : active ? (playing ? "story-dwell-bar" : "scale-x-100") : "scale-x-0";
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-label={`Chapter ${i + 1}: ${c.label}, ${c.period}`}
                aria-current={active ? "step" : undefined}
                className="group block w-full pb-1 pt-3 text-left"
              >
                <span className="relative block h-px w-full bg-line transition-colors group-hover:bg-line-strong">
                  <span
                    key={active && playing ? `play-${index}` : "static"}
                    className={`absolute inset-0 origin-left transition-transform duration-700 ease-expo ${active ? "bg-accent" : "bg-paper"} ${fill}`}
                    style={active && playing ? { animationDuration: `${dwell}s` } : undefined}
                  />
                </span>
                <span
                  className={`mt-2.5 hidden items-baseline gap-2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.18em] transition-colors sm:flex ${
                    active ? "text-paper" : "text-muted group-hover:text-paper"
                  }`}
                >
                  <span className={`font-display text-[11px] tracking-normal ${active ? "text-accent" : ""}`}>{pad(i + 1)}</span>
                  {/* Names only where every one fits; the headline names the current one. */}
                  <span className="hidden truncate 2xl:inline">{c.label}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="ml-auto flex shrink-0 items-center gap-5 sm:ml-0 sm:pb-[18px]">
        <button
          type="button"
          onClick={onPrev}
          disabled={index === 0}
          aria-label="Previous chapter"
          className="text-lg text-muted transition-colors hover:text-paper disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:text-muted"
        >
          ←
        </button>
        <button
          type="button"
          onClick={index === last ? onRestart : onNext}
          aria-label={index === last ? "Start the story again" : `Next chapter: ${nextLabel}`}
          className="group inline-flex items-baseline gap-3 text-paper"
        >
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-muted sm:inline">
            {index === 0 || index === last ? "" : "Next"}
          </span>
          <span className="link-line font-display text-base tracking-tight sm:text-lg">{nextLabel}</span>
          <span aria-hidden className="text-lg transition-transform duration-500 ease-expo group-hover:translate-x-1.5">
            {index === last ? "↺" : "→"}
          </span>
        </button>
      </div>
    </nav>
  );
}

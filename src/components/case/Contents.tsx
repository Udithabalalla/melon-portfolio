// The contents of a case study: a rail beside the article on wide screens,
// with a dot on the line for every section, and a list to open on small ones.

import type { Block } from "./blocks";

type Props = {
  blocks: Block[];
  /** The block being read. */
  current: string;
  onGo: (id: string) => void;
};

function Entry({ block, current, onGo }: { block: Block; current: boolean; onGo: (id: string) => void }) {
  return (
    <a
      href={`#${block.id}`}
      aria-current={current ? "location" : undefined}
      onClick={(e) => {
        e.preventDefault();
        onGo(block.id);
      }}
    >
      {block.number && <span className="case-entry-number">{block.number}</span>}
      <span>{block.label}</span>
    </a>
  );
}

/** `reached` counts the sections the line has already been to. */
export function ContentsRail({ blocks, current, reached, onGo }: Props & { reached: number }) {
  return (
    <aside className="case-aside">
      <nav aria-label="Contents" data-line="rail" className="case-rail">
        <p className="case-label">Contents</p>
        <ol>
          {blocks.map((b, i) => (
            <li key={b.id}>
              <span aria-hidden data-line="stop" className={`case-stop ${i < reached ? "is-reached" : ""}`} />
              <Entry block={b} current={current === b.id} onGo={onGo} />
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}

export function ContentsList({ blocks, current, onGo }: Props) {
  return (
    <details className="case-contents">
      <summary>
        <span className="case-label">Contents</span>
        <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <path d="M8 2v12M2 8h12" />
        </svg>
      </summary>
      <ol>
        {blocks.map((b) => (
          <li key={b.id}>
            <Entry block={b} current={current === b.id} onGo={onGo} />
          </li>
        ))}
      </ol>
    </details>
  );
}

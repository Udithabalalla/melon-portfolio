// Between projects. The line ends at the next one.

import { Link } from "react-router-dom";
import type { Project } from "../../data/content";
import { Arrow } from "../../story/copy";
import { bindDash, pad } from "./blocks";
import { Motif } from "./Motif";
import { Sheet } from "./Sheet";

type Neighbour = { project: Project; number: number };

export function MoreWork({ previous, next }: { previous: Neighbour; next: Neighbour }) {
  return (
    <nav aria-label="More case studies" className="case-more case-edge">
      <Link to={`/work/${previous.project.slug}`} className="case-previous">
        <span className="case-label">
          <Arrow className="case-arrow-back" />
          Previous · {pad(previous.number)}
        </span>
        <span className="case-serif case-previous-title">{bindDash(previous.project.title)}</span>
      </Link>
      <Link to={`/work/${next.project.slug}`} className="case-next has-arrow">
        <span className="case-next-words">
          <span data-line="next" className="case-label">
            Next · {pad(next.number)}
          </span>
          <span className="case-serif case-next-title">{bindDash(next.project.title)}</span>
          <span className="case-open">
            Open case study <Arrow />
          </span>
        </span>
        <Sheet seed={next.number + 20} className="case-next-sheet">
          {next.project.coverImage ? <img src={next.project.coverImage} alt="" /> : <Motif slug={next.project.slug} />}
        </Sheet>
      </Link>
    </nav>
  );
}

import Link from "next/link";
import { notesMetadata } from "../metadata";
import SearchLab from "./SearchLab";
import "./lab.css";

export const metadata = notesMetadata(
  "AI Search Visualizer — BFS, DFS, UCS, Greedy and A* | Saroj Bhandari",
  "Step through ten AI search algorithms on a weighted graph. Compare queues, paths, heuristics and costs for CSIT Artificial Intelligence Unit 3.",
  "/notes/ai-search-visualizer",
);

export default function LabPage() {
  return (
    <>
      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link href="/notes">Notes</Link> /{" "}
        <Link href="/notes/artificial-intelligence">AI</Link> / Unit 3
      </nav>
      <p className="eyebrow">CSC266 / INTERACTIVE LAB</p>
      <h1>
        AI search <em>visualizer</em>
      </h1>
      <p className="detail-description">
        Can you reach G in the fewest moves? Can you get there for less? Start
        with BFS, then try DFS and A* on the same graph.
      </p>
      <p><Link href="/notes/dsa/visualizer">Explore the DSA visualizer →</Link></p>
      <SearchLab />
      <section className="notes-course-guide">
        <h2>Reading the graph</h2>
        <p>
          Each line works in both directions. The number on it is the cost of
          one move. Add the costs along a path to get <b>g</b>. The estimate{" "}
          <b>h</b> is a lower bound on the remaining cost to G. A* ranks paths
          by <b>f = g + h</b>.
        </p>
        <p>
          Uninformed methods use the graph without h. Informed methods use h to
          rank the frontier, the paths waiting to be explored. Local methods
          keep just one current position. Neighbours enter in alphabetical
          order, with earlier entries winning equal priorities. DFS puts new
          children first and skips nodes already waiting. Depth-limited runs
          avoid cycles on each path and can revisit nodes on other branches.
        </p>
        <h3>Three classroom experiments</h3>
        <ol>
          <li>
            On Weighted routes, pause BFS when G enters the queue. Add the costs
            on S → B → G. Run UCS and find the three-edge route that costs only
            6.
          </li>
          <li>
            Set DLS to 1, then 2. Why does the result change? Watch IDDFS repeat
            the earlier levels.
          </li>
          <li>
            Choose Hidden dead end. Watch hill climbing stop at C. Try simulated
            annealing with different trials. A worse move with increase Δ in h
            is accepted with probability exp(−Δ/T). Each trial starts at T = 5
            and cools by 9% per attempt.
          </li>
        </ol>
        <p>
          <Link href="/notes/artificial-intelligence/search-algorithms">
            Unit 3 lecture notes and slides
          </Link>{" "}
          ·{" "}
          <Link href="/writing/bfs-vs-uniform-cost-vs-a-star">
            Worked example with BFS, UCS and A*
          </Link>
        </p>
      </section>
    </>
  );
}

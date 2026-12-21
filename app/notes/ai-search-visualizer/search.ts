export const methods = [
  [
    "BFS",
    "Breadth-first search",
    "Queue",
    "Take the oldest pending node. This finds the fewest edges, even when a longer route costs less.",
  ],
  [
    "DFS",
    "Depth-first search",
    "Stack",
    "Follow one branch before trying siblings. The first goal can be deep or expensive.",
  ],
  [
    "UCS",
    "Uniform-cost search",
    "Lowest g",
    "Take the cheapest path so far. With positive costs, the first goal removed from the queue is optimal.",
  ],
  [
    "DLS",
    "Depth-limited search",
    "Stack",
    "Stop expanding at the depth limit. A cutoff means a deeper solution may still exist.",
  ],
  [
    "IDDFS",
    "Iterative deepening",
    "Stack",
    "Repeat depth-limited search from zero, increasing the limit until the shallowest goal is found.",
  ],
  [
    "Bi-BFS",
    "Bidirectional search",
    "Two queues",
    "Alternate full BFS layers from S and G. Join the paths at their first meeting to minimise edge count.",
  ],
  [
    "Greedy",
    "Greedy best-first search",
    "Lowest h",
    "Prefer the smallest remaining estimate. The price of getting there does not affect this choice.",
  ],
  [
    "A*",
    "A* search",
    "Lowest g + h",
    "Balance cost paid and estimated cost remaining. With these consistent estimates, the first goal removed is cheapest.",
  ],
  [
    "Hill",
    "Hill climbing",
    "Neighbours",
    "Move to the neighbour with the lowest estimate only if it improves on the current node. A local minimum can stop the search.",
  ],
  [
    "Anneal",
    "Simulated annealing",
    "Neighbours",
    "Sample a neighbour. Accept improvements and sometimes accept worse moves. As temperature falls, escaping a local minimum becomes less likely.",
  ],
] as const;

export type Method = (typeof methods)[number][0];
export const points = {
  S: [48, 150],
  A: [162, 48],
  B: [276, 150],
  C: [162, 252],
  D: [390, 48],
  E: [390, 252],
  G: [504, 150],
};
export type NodeId = keyof typeof points;
export const nodes = Object.keys(points) as NodeId[];
type Edge = [NodeId, NodeId, number];
const edges: Edge[] = [
  ["S", "A", 2],
  ["S", "B", 7],
  ["S", "C", 2],
  ["A", "D", 2],
  ["A", "B", 3],
  ["D", "B", 4],
  ["B", "G", 9],
  ["B", "C", 3],
  ["B", "E", 5],
  ["C", "E", 2],
  ["D", "G", 7],
  ["E", "G", 2],
];
export function graph(trap: boolean) {
  return {
    edges: trap
      ? edges.filter(([a, b]) => (a !== "C" && b !== "C") || a === "S")
      : edges,
    h: { S: trap ? 4 : 6, A: 5, B: 3, C: trap ? 2 : 4, D: 5, E: 2, G: 0 },
  };
}

type Path = NodeId[];
export type Frame = {
  path: Path;
  pending: Path[];
  visited: Path;
  message: string;
  found?: boolean;
  reverse?: Path[];
};
export function trace(method: Method, trap = false, limit = 2, seed = 7) {
  const { edges, h } = graph(trap);
  const weight = (a: NodeId, b: NodeId) =>
    edges.find(([x, y]) => (x === a && y === b) || (x === b && y === a))?.[2];
  const neighbours = (n: NodeId) => nodes.filter((x) => weight(n, x)).sort();
  const cost = (path: Path) =>
    path.reduce((sum, x, i) => (i ? sum + weight(path[i - 1], x)! : sum), 0);
  const end = (path: Path) => path[path.length - 1];
  const local = method === "Hill" || method === "Anneal";
  const both = method === "Bi-BFS";
  const frames: Frame[] = [
    {
      path: ["S"],
      visited: [],
      pending: local ? neighbours("S").map((n) => [n]) : [["S"]],
      reverse: both ? [["G"]] : undefined,
      message: both
        ? "Start one queue at S and another at G."
        : "Start at S. Can you predict the first route to G?",
    },
  ];
  const visited: Path = [];
  if (both) {
    const queues: Path[][] = [[["S"]], [["G"]]];
    const reached = [
      new Map<NodeId, Path>([["S", ["S"]]]),
      new Map<NodeId, Path>([["G", ["G"]]]),
    ];
    let side = 0;
    while (queues[0].length && queues[1].length) {
      const queue = queues[side];
      for (let left = queue.length; left > 0; left--) {
        const path = queue.shift()!;
        const n = end(path);
        visited.push(n);
        let joined: Path | undefined;
        for (const x of neighbours(n)) {
          if (reached[side].has(x)) continue;
          const next = [...path, x];
          reached[side].set(x, next);
          queue.push(next);
          const other = reached[1 - side].get(x);
          if (other) {
            const [forward, back] = side ? [other, next] : [next, other];
            joined = forward.concat(back.slice(0, -1).reverse());
            frames.push({
              path: joined,
              visited: [...visited],
              pending: [...queues[0]],
              reverse: [...queues[1]],
              found: true,
              message: `Meet at ${x}. Join the two branches to get a shortest route by edge count.`,
            });
            break;
          }
        }
        if (joined) return { frames, cost };
        frames.push({
          path,
          visited: [...visited],
          pending: [...queues[0]],
          reverse: [...queues[1]],
          message: `Expand ${n} from the ${side ? "goal" : "start"} side.`,
        });
      }
      side = 1 - side;
    }
  } else if (local) {
    // Seeded proposals keep replay and backward stepping reproducible.
    let state = seed;
    const random = () =>
      (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296;
    let path: Path = ["S"];
    for (let i = 0; i < 40; i++) {
      const n = end(path);
      const options = neighbours(n);
      const hill = method === "Hill";
      const x = hill
        ? options.sort((a, b) => h[a] - h[b])[0]
        : options[Math.floor(random() * options.length)];
      const delta = h[x] - h[n];
      const t = 5 * Math.pow(0.91, i);
      const probability = Math.min(1, Math.exp(-delta / t));
      const accepted = hill ? delta < 0 : random() < probability;
      if (accepted) path = [...path, x];
      visited.push(n);
      const found = end(path) === "G";
      let message = hill
        ? accepted
          ? `Move to ${x}. The estimate falls from ${h[n]} to ${h[x]}.`
          : `Stuck at ${n}. No neighbour improves h = ${h[n]}.`
        : `T = ${t.toFixed(2)} · ${n} → ${x} · ${Math.round(probability * 100)}% acceptance. ${accepted ? "Move accepted." : "Stay at " + n + "."}`;
      if (found) message += " Goal reached.";
      else if (i === 39) message += " Trial ended after 40 proposals.";
      frames.push({
        path,
        visited: [...visited],
        pending: found ? [] : neighbours(end(path)).map((y) => [y]),
        message,
        found,
      });
      if (found || (hill && !accepted)) break;
    }
  } else {
    const bounded = method === "DLS" || method === "IDDFS";
    const stack = bounded || method === "DFS";
    const score = (p: Path) =>
      method === "Greedy"
        ? h[end(p)]
        : cost(p) + (method === "A*" ? h[end(p)] : 0);
    const max = method === "IDDFS" ? nodes.length - 1 : limit;
    for (let depth = method === "IDDFS" ? 0 : max; depth <= max; depth++) {
      const pending: Path[] = [["S"]];
      const closed = new Set<NodeId>();
      while (pending.length) {
        const path = pending.shift()!;
        const n = end(path);
        visited.push(n);
        closed.add(n);
        const found = n === "G";
        const cutoff = bounded && path.length - 1 === depth;
        if (!found && !cutoff) {
          const fresh: Path[] = [];
          for (const x of neighbours(n)) {
            // Depth-limited runs must revisit a node reached by a shallower branch.
            if (bounded ? path.includes(x) : closed.has(x)) continue;
            const next = [...path, x];
            const old = pending.findIndex((p) => end(p) === x);
            if (old >= 0 && !bounded) {
              if (
                (method !== "UCS" && method !== "A*") ||
                cost(next) >= cost(pending[old])
              )
                continue;
              pending.splice(old, 1);
            }
            fresh.push(next);
          }
          if (stack) pending.unshift(...fresh);
          else pending.push(...fresh);
          if (!stack && method !== "BFS")
            pending.sort((a, b) => score(a) - score(b));
        }
        const prefix = bounded
          ? `Limit ${depth} · depth ${path.length - 1}. `
          : "";
        const message = found
          ? "Goal reached. Follow the highlighted route from S to G."
          : cutoff
            ? `Stop at ${n}.` +
              (pending.length
                ? ""
                : depth < max
                  ? " Restart one level deeper."
                  : " No goal within this limit.")
            : `Expand ${n}.` +
              (pending.length
                ? ` Next up is ${end(pending[0])}.`
                : " Frontier empty.");
        frames.push({
          path,
          visited: [...visited],
          pending: [...pending],
          found,
          message: prefix + message,
        });
        if (found) return { frames, cost };
      }
    }
  }
  return { frames, cost };
}

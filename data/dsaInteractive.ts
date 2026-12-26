export const visualizers = [
  { id: "stack", title: "Stack operations", group: "Data structures" },
  { id: "queue", title: "Queue operations", group: "Data structures" },
  { id: "linked", title: "Linked lists", group: "Data structures" },
  { id: "bst", title: "Binary search tree", group: "Data structures" },
  { id: "prim", title: "Prim’s algorithm", group: "Graph algorithms" },
  { id: "kruskal", title: "Kruskal’s algorithm", group: "Graph algorithms" },
  { id: "dijkstra", title: "Dijkstra’s algorithm", group: "Graph algorithms" },
] as const;
export type VisualizerId = typeof visualizers[number]["id"];
export type GraphAlgorithm = "prim" | "kruskal" | "dijkstra";
export type Edge = [number, number, number];
export const graphPositions: [number, number][] = [[48,150],[155,52],[155,250],[310,52],[310,250],[420,150]];
export const sampleEdges: Edge[] = [[0,1,4],[0,2,2],[1,2,1],[1,3,5],[2,4,9],[3,4,2],[3,5,3],[4,5,6]];
export type GraphFrame = {
  title: string; detail: string; current: number | null; selected: number[];
  visited: number[]; rejected: number[]; distances: number[]; cost: number;
};
export function graphFrames(algorithm: GraphAlgorithm, edges: Edge[], count: number, start: number): GraphFrame[] {
  const frames: GraphFrame[] = [];
  const selected: number[] = [], visited: number[] = [], rejected: number[] = [];
  const distances = Array<number>(count).fill(Infinity);
  let cost = 0;
  const save = (title: string, detail: string, current: number | null = null) =>
    frames.push({ title, detail, current, selected: [...selected], visited: [...visited], rejected: [...rejected], distances: [...distances], cost });
  const name = (i: number) => String.fromCharCode(65 + i);
  if (algorithm === "kruskal") {
    const parent = Array.from({ length: count }, (_, i) => i);
    function root(i: number): number { while (parent[i] !== i) i = parent[i]; return i; }
    save("Initialize", "Sort all edges by weight and start with separate components.");
    const order = edges.map((_, i) => i).sort((a, b) => edges[a][2] - edges[b][2] || a - b);
    for (const i of order) {
      if (selected.length === count - 1) break;
      const [a,b,w] = edges[i];
      save("Consider " + name(a) + "–" + name(b), "Check whether this edge connects two different components.", i);
      const ra = root(a), rb = root(b);
      if (ra === rb) { rejected.push(i); save("Skip cycle", "Both endpoints already belong to the same component.", i); }
      else { parent[ra] = rb; selected.push(i); cost += w; save("Add edge", "Join the components. Total weight is " + cost + ".", i); }
    }
    save(selected.length === count - 1 ? "Minimum spanning tree complete" : "Minimum spanning forest complete", "Selected " + selected.length + " edges with total weight " + cost + ".");
    return frames;
  }
  if (algorithm === "prim") {
    visited.push(start);
    save("Start at " + name(start), "Grow the tree from the starting vertex.");
    while (visited.length < count) {
      const candidates = edges.map(([a,b,w],i) => ({a,b,w,i})).filter(e => visited.includes(e.a) !== visited.includes(e.b)).sort((a,b) => a.w-b.w || a.i-b.i);
      if (!candidates.length) { save("No connecting edge", "The remaining vertices are disconnected from the starting vertex."); return frames; }
      const {a,b,w,i} = candidates[0];
      save("Consider " + name(a) + "–" + name(b), "This is the cheapest edge leaving the current tree.", i);
      selected.push(i); visited.push(visited.includes(a) ? b : a); cost += w;
      save("Add edge", "Add the new vertex and update the tree weight to " + cost + ".", i);
    }
    save("Minimum spanning tree complete", "All vertices are connected. Total weight is " + cost + ".");
    return frames;
  }
  distances[start] = 0;
  const predecessor = Array<number>(count).fill(-1);
  save("Initialize distances", "Set " + name(start) + " to 0 and all other distances to infinity.");
  while (visited.length < count) {
    const next = Array.from({length: count}, (_,i) => i).filter(i => !visited.includes(i) && Number.isFinite(distances[i])).sort((a,b) => distances[a]-distances[b] || a-b)[0];
    if (next === undefined) break;
    visited.push(next);
    save("Visit " + name(next), "Choose the unvisited vertex with the smallest known distance.");
    edges.forEach(([a,b,w],i) => {
      if (a !== next && b !== next) return;
      const neighbor = a === next ? b : a;
      if (visited.includes(neighbor)) return;
      const candidate = distances[next] + w;
      save("Check " + name(next) + "–" + name(neighbor), "Compare " + candidate + " with the current distance " + (Number.isFinite(distances[neighbor]) ? distances[neighbor] : "∞") + ".", i);
      if (candidate < distances[neighbor]) {
        distances[neighbor] = candidate; predecessor[neighbor] = i;
        selected.splice(0, selected.length, ...predecessor.filter(x => x >= 0));
        save("Update " + name(neighbor), "The shorter distance is " + candidate + ".", i);
      }
    });
  }
  save("Shortest paths complete", "Distances to all reachable vertices are now final.");
  return frames;
}

export type TreeNode = { value: number; left: TreeNode | null; right: TreeNode | null };
export function treeInsert(node: TreeNode | null, value: number): TreeNode {
  if (!node) return { value, left: null, right: null };
  if (value < node.value) return { ...node, left: treeInsert(node.left, value) };
  if (value > node.value) return { ...node, right: treeInsert(node.right, value) };
  return node;
}
export function treeFind(node: TreeNode | null, value: number): boolean {
  while (node) { if (node.value === value) return true; node = value < node.value ? node.left : node.right; }
  return false;
}
export function treeDelete(node: TreeNode | null, value: number): TreeNode | null {
  if (!node) return null;
  if (value < node.value) return { ...node, left: treeDelete(node.left, value) };
  if (value > node.value) return { ...node, right: treeDelete(node.right, value) };
  if (!node.left) return node.right;
  if (!node.right) return node.left;
  let successor = node.right;
  while (successor.left) successor = successor.left;
  return { value: successor.value, left: node.left, right: treeDelete(node.right, successor.value) };
}
export function sampleTree() { return [31,16,74,2,63,95].reduce<TreeNode | null>(treeInsert, null); }

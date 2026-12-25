// Standard weighted graph used in the GeeksforGeeks Kruskal example.
export const mstEdges: [number, number, number][] = [
  [0,1,4], [0,7,8], [1,2,8], [1,7,11], [2,3,7], [2,8,2],
  [2,5,4], [3,4,9], [3,5,14], [4,5,10], [5,6,2], [6,7,1], [6,8,6], [7,8,7],
];
export const mstPositions: [number, number][] = [
  [45,150], [135,48], [255,48], [375,48], [465,150],
  [375,252], [255,252], [135,252], [255,150],
];
export type MstFrame = {
  title: string; detail: string; chosen: number[]; skipped: number[]; current: number; cost: number;
};
export function kruskalFrames(): MstFrame[] {
  const parent = Array.from({ length: 9 }, (_, i) => i);
  const find = (n: number): number => parent[n] === n ? n : (parent[n] = find(parent[n]));
  const chosen: number[] = [], skipped: number[] = [];
  let cost = 0;
  const frames: MstFrame[] = [];
  const save = (title: string, detail: string, current = -1) =>
    frames.push({ title, detail, current, cost, chosen: [...chosen], skipped: [...skipped] });
  save("Sort the edges", "Order all 14 edges by weight. Start with nine separate components.");
  for (const i of mstEdges.map((_, i) => i).sort((a,b) => mstEdges[a][2] - mstEdges[b][2])) {
    const [a,b,w] = mstEdges[i];
    if (find(a) === find(b)) { skipped.push(i); continue; }
    parent[find(a)] = find(b);
    chosen.push(i);
    cost += w;
    const rejected = skipped.filter(e => !frames.at(-1)!.skipped.includes(e));
    const note = rejected.length ? " Skipped " + rejected.map(e => mstEdges[e][0] + "–" + mstEdges[e][1]).join(", ") + " because they form cycles." : "";
    save("Add " + a + "–" + b + " (weight " + w + ")", "The endpoints belong to different components. Merge them." + note, i);
    if (chosen.length === 8) break;
  }
  save("Minimum spanning tree complete", "Eight edges connect all nine vertices. The total weight is " + cost + ". Remaining edges are unnecessary.");
  return frames;
}

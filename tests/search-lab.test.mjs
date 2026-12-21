import test from "node:test";
import assert from "node:assert/strict";
import {
  graph,
  methods,
  trace,
} from "../app/notes/ai-search-visualizer/search.ts";

for (const trap of [false, true]) {
  test("Legal routes and consistent heuristic, trap=" + trap, () => {
    const { edges, h } = graph(trap);
    for (const [a, b, w] of edges) assert.ok(Math.abs(h[a] - h[b]) <= w);
    for (const [id] of methods) {
      const { frames, cost } = trace(id, trap);
      const result = frames.at(-1);
      if (id === "Hill" && trap) {
        assert.equal(result.found, false);
        assert.deepEqual(result.path, ["S", "C"]);
        continue;
      }
      assert.ok(result.found, id);
      assert.equal(result.path[0], "S");
      assert.equal(result.path.at(-1), "G");
      for (const { path } of frames) {
        for (let i = 1; i < path.length; i++) {
          assert.ok(
            edges.some(
              ([a, b]) =>
                (a === path[i - 1] && b === path[i]) ||
                (b === path[i - 1] && a === path[i]),
            ),
          );
        }
      }
      if (["BFS", "Bi-BFS", "IDDFS"].includes(id))
        assert.equal(result.path.length, 3);
      if (["UCS", "A*"].includes(id))
        assert.equal(cost(result.path), trap ? 11 : 6);
    }
  });
}
test("DLS respects the selected limit", () => {
  for (let limit = 0; limit <= 6; limit++) {
    const { frames } = trace("DLS", false, limit);
    assert.ok(frames.every((f) => f.path.length <= limit + 1));
    assert.equal(frames.at(-1).found, limit >= 2);
  }
});
test("Annealing trials can be replayed", () => {
  const trial = (seed) => trace("Anneal", false, 2, seed).frames;
  assert.deepEqual(trial(7), trial(7));
  assert.notDeepEqual(trial(7), trial(8));
});

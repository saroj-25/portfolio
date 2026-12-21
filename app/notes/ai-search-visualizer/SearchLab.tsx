"use client";

import { useState, useEffect } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  StepBack,
  Shuffle,
} from "lucide-react";
import {
  graph,
  methods,
  nodes,
  points,
  trace,
  type Method,
  type NodeId,
} from "./search";

export default function SearchLab() {
  const [method, setMethod] = useState<Method>("BFS");
  const [trap, setTrap] = useState(false);
  const [limit, setLimit] = useState(2);
  const [seed, setSeed] = useState(7);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const { edges, h } = graph(trap);
  const runs = methods.map(([id, name, rule, info]) => ({
    id,
    name,
    rule,
    info,
    ...trace(id, trap, limit, seed),
  }));
  const run = runs.find((r) => r.id === method)!;
  const last = run.frames.length - 1;
  const frame = run.frames[step];
  const { path, pending, visited, reverse, found } = frame;
  const current = path[path.length - 1];
  const showH = ["A*", "Greedy", "Hill", "Anneal"].includes(method);

  useEffect(() => {
    if (!playing || step === last) return;
    const timer = setTimeout(() => setStep(step + 1), 1200 / speed);
    return () => clearTimeout(timer);
  }, [playing, step, last, speed]);

  function seek(value = 0) {
    setPlaying(false);
    setStep(value);
  }
  function select(id: Method) {
    seek();
    setMethod(id);
  }
  function queue(paths: NodeId[][]) {
    return (
      <div className="sl-chips">
        {paths.length === 0 && "Empty"}
        {paths.map((route, i) => {
          const n = route[route.length - 1];
          const g = run.cost(route);
          return (
            <span key={i}>
              {n}
              {method === "A*"
                ? ` · ${g}+${h[n]}=${g + h[n]}`
                : method === "UCS"
                  ? " · " + g
                  : showH
                    ? " · " + h[n]
                    : ""}
            </span>
          );
        })}
      </div>
    );
  }
  return (
    <div className="sl">
      <div className="sl-board" id="visualizer">
        <div className="sl-picker">
          {["Uninformed", "Informed", "Local"].map((label, i) => (
            <div key={label}>
              <small>{label}</small>
              <div>
                {runs.slice([0, 6, 8][i], [6, 8, 10][i]).map((r) => (
                  <button
                    key={r.id}
                    title={r.name}
                    aria-pressed={method === r.id}
                    onClick={() => select(r.id)}
                  >
                    {r.id}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="sl-main">
          <div className="sl-stage">
            <div className="sl-top">
              <label>
                Graph{" "}
                <select
                  value={Number(trap)}
                  onChange={(e) => {
                    seek();
                    setTrap(e.target.value === "1");
                  }}
                >
                  <option value="0">Weighted routes</option>
                  <option value="1">Hidden dead end</option>
                </select>
              </label>
              {method === "DLS" && (
                <label>
                  Limit{" "}
                  <select
                    value={limit}
                    onChange={(e) => {
                      seek();
                      setLimit(+e.target.value);
                    }}
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
              )}
              {method === "Anneal" && (
                <button
                  onClick={() => {
                    seek();
                    setSeed(seed + 1);
                  }}
                >
                  <Shuffle size={15} /> New trial
                </button>
              )}
            </div>
            <svg
              viewBox="0 0 552 306"
              role="img"
              aria-label={
                `Weighted graph from S to G. Current path ${path.join(" to ")}. ` +
                edges
                  .map(([a, b, w]) => a + " to " + b + " costs " + w)
                  .join(". ")
              }
            >
              {edges.map(([a, b, w]) => {
                const [x, y] = points[a],
                  [u, v] = points[b];
                const active = path.some(
                  (n, i) =>
                    (n === a && path[i + 1] === b) ||
                    (n === b && path[i + 1] === a),
                );
                return (
                  <g key={a + b} className={active ? "sl-line" : ""}>
                    <line x1={x} y1={y} x2={u} y2={v} />
                    <circle
                      cx={(x + u) / 2}
                      cy={(y + v) / 2}
                      r="12"
                      fill="#f6f9ff"
                    />
                    <text x={(x + u) / 2} y={(y + v) / 2 + 5}>
                      {w}
                    </text>
                  </g>
                );
              })}
              {nodes.map((n) => {
                const [x, y] = points[n];
                const status =
                  found && path.includes(n)
                    ? "goal"
                    : n === current
                      ? "now"
                      : [...pending, ...(reverse || [])].some(
                            (p) => p[p.length - 1] === n,
                          )
                        ? "open"
                        : visited.includes(n)
                          ? "seen"
                          : "idle";
                return (
                  <g
                    key={n}
                    transform={`translate(${x} ${y})`}
                    className={"sl-node " + status}
                  >
                    {(n === "S" || n === "G") && (
                      <text y="-35">{n === "S" ? "Start" : "Goal"}</text>
                    )}
                    {(status === "now" || n === "G") && (
                      <circle
                        r="28"
                        fill="none"
                        stroke={n === "G" ? "#129578" : "#8aafff"}
                        strokeDasharray={n === "G" ? "4 4" : undefined}
                      />
                    )}
                    <circle className="disc" r="21" />
                    <text className="letter" y="7">
                      {n}
                    </text>
                    {showH && <text y="45">h={h[n]}</text>}
                  </g>
                );
              })}
            </svg>
            <div className="sl-key">
              <span>Current</span>
              <span>Pending</span>
              <span>Visited</span>
              <span>Solution</span>
            </div>
          </div>
          <div className="sl-inspect">
            <small>
              Step {step} / {last}
            </small>
            <h2>{run.name}</h2>
            <div aria-live="polite" className="sl-message">
              {frame.message}
            </div>
            <small>
              {reverse ? "From S" : run.rule}
              {showH && method !== "A*" && method !== "Greedy" && " · h"}
            </small>
            {queue(pending)}
            {reverse && (
              <>
                <small>From G</small>
                {queue(reverse)}
              </>
            )}
            <small>
              {found ? "Solution" : "Current path"} · cost {run.cost(path)}
            </small>
            <strong>{path.join(" → ")}</strong>
          </div>
        </div>
        <div className="sl-controls">
          <button title="Reset" aria-label="Reset" onClick={() => seek()}>
            <RotateCcw size={17} />
          </button>
          <button
            title="Previous step"
            aria-label="Previous step"
            disabled={!step}
            onClick={() => seek(step - 1)}
          >
            <StepBack size={17} />
          </button>
          <button
            className="sl-play"
            onClick={() => {
              if (step === last) setStep(0);
              setPlaying(step === last || !playing);
            }}
          >
            {playing && step < last ? (
              <>
                <Pause size={16} /> Pause
              </>
            ) : (
              <>
                <Play size={16} />
                {step === last ? "Replay" : "Play"}
              </>
            )}
          </button>
          <button
            title="Next step"
            aria-label="Next step"
            disabled={step === last}
            onClick={() => seek(step + 1)}
          >
            <StepForward size={17} />
          </button>
          <input
            aria-label="Search step"
            type="range"
            min={0}
            max={last}
            value={step}
            onChange={(e) => seek(+e.target.value)}
          />
          <select
            aria-label="Playback speed"
            value={speed}
            onChange={(e) => setSpeed(+e.target.value)}
          >
            {[0.5, 1, 2, 4].map((n) => (
              <option key={n} value={n}>
                {n}×
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="sl-note">
        <b>{run.name}. </b>
        {run.info}
        <div>
          <b>
            {method === "Anneal" ? "Proposal origins" : "Processing order"}{" "}
          </b>
          {visited.join(" → ") || "Press Play or move one step forward."}
        </div>
      </div>
      <details>
        <summary>Compare all ten results on this graph</summary>
        <table>
          <thead>
            <tr>
              <th>Method</th>
              <th>Route to G</th>
              <th>Steps</th>
              <th>Cost</th>
            </tr>
          </thead>
          <tbody>
            {runs.map((r) => {
              const end = r.frames[r.frames.length - 1];
              return (
                <tr key={r.id}>
                  <td>
                    <a href="#visualizer" onClick={() => select(r.id)}>
                      {r.id}
                      {r.id === "DLS" && " (" + limit + ")"}
                    </a>
                  </td>
                  <td>
                    {end.found ? end.path.join(" → ") : "No solution found"}
                  </td>
                  <td>{r.frames.length - 1}</td>
                  <td>{end.found ? r.cost(end.path) : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p>
          Choose a method to replay it. Steps count node removals for graph
          searches, expansions for bidirectional BFS, and attempted moves for
          local search. They do not measure running time.
        </p>
      </details>
      <h2>How each search strategy works</h2>
      {runs.map((r) => (
        <details key={r.id}>
          <summary>
            {r.name} ({r.id})
          </summary>
          <p>{r.info}</p>
          <a href="#visualizer" onClick={() => select(r.id)}>
            Try {r.name.toLowerCase()} ↑
          </a>
        </details>
      ))}
    </div>
  );
}

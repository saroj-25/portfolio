import { useId } from "react";

export default function Flowchart({ steps }: { steps: string[] }) {
  const [kind, start, test, yes, no, finish] = steps;
  const id = useId();
  const arrow = "url(#" + id + ")";
  const sequence = kind === "steps";
  const loop = kind === "loop";
  function node(x: number, y: number, label: string, end = false) {
    return (
      <g>
        <rect
          x={x - 83}
          y={y - 18}
          width="166"
          height="36"
          rx={end ? 18 : 6}
          stroke={end ? "#578975" : "#7493c1"}
          fill={end ? "#e3f5ec" : "#edf4ff"}
        />
        <text x={x} y={y + 5}>
          {label}
        </text>
      </g>
    );
  }
  const path = (d: string) => (
    <path
      d={d}
      fill="none"
      strokeWidth="1.6"
      stroke="#4d6786"
      markerEnd={arrow}
    />
  );
  return (
    <figure className="lesson-flow">
      <svg
        viewBox={"0 0 380 " + (sequence ? 332 : loop ? 400 : 320)}
        role="img"
        aria-label={
          sequence
            ? steps.slice(1).join(", then ")
            : loop
              ? start +
                ". While " +
                test.replace("?", "") +
                ", " +
                yes +
                ", " +
                no +
                ", then repeat. Otherwise " +
                finish
              : start +
                ". " +
                test +
                " Yes, " +
                yes +
                ". No, " +
                no +
                ". " +
                finish
        }
      >
        <defs>
          <marker
            id={id}
            markerWidth="7"
            markerHeight="7"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0 0L6 3L0 6Z" fill="#4d6786" />
          </marker>
        </defs>
        {sequence ? (
          steps.slice(1).map((label, i) => (
            <g key={i}>
              {node(190, 30 + i * 68, label, i === 0 || i === 4)}
              {i < 4 && path("M190 " + (48 + i * 68) + "v31")}
            </g>
          ))
        ) : (
          <>
            {node(190, 30, start, true)}
            {path("M190 48V81")}
            <path
              d="M190 82L271 120L190 158L109 120Z"
              stroke="#b48331"
              fill="#fff4d8"
            />
            <text x="190" y="125">
              {test}
            </text>
            {loop ? (
              <>
                {path("M190 158V197")}
                <text x="211" y="181">
                  Yes
                </text>
                {node(190, 216, yes)}
                {path("M190 234V261")}
                {node(190, 280, no)}
                {path("M107 280H42V120H108")}
                {path("M271 120H337V324H190V350")}
                <text x="305" y="110">
                  No
                </text>
                {node(190, 369, finish, true)}
              </>
            ) : (
              <>
                {path("M109 120H96V188")}
                {path("M271 120H284V188")}
                <text x="70" y="158">
                  Yes
                </text>
                <text x="308" y="158">
                  No
                </text>
                {node(96, 207, yes)}
                {node(284, 207, no)}
                <path
                  d="M96 225V246H284V225"
                  fill="none"
                  stroke="#4d6786"
                  strokeWidth="1.6"
                />
                {path("M190 246V269")}
                {node(190, 288, finish, true)}
              </>
            )}
          </>
        )}
      </svg>
    </figure>
  );
}

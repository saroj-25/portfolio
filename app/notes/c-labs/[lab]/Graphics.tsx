import drawings from "@/data/cLabGraphics.json";

const colors: Record<string, string> = {
  WHITE: "#ffffff", RED: "#ff5555", GREEN: "#55ff55", BLUE: "#5555ff",
  CYAN: "#55ffff", YELLOW: "#ffff55", MAGENTA: "#ff55ff", BROWN: "#aa5500",
  LIGHTGRAY: "#aaaaaa", DARKGRAY: "#555555",
};

export default function Graphics({ n, title }: { n: number; title: string }) {
  return <figure className="lab-graphic">
    <svg viewBox="0 0 640 480" role="img" aria-label={title}>
      {(drawings[n - 1] ?? []).map(({ kind, args: a, color }, i) => {
        const stroke = colors[color] ?? "#ffffff";
        if (kind === "line") return <line key={i} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} stroke={stroke} strokeWidth={2} />;
        if (kind === "circle") return <circle key={i} cx={a[0]} cy={a[1]} r={a[2]} stroke={stroke} strokeWidth={2} fill="none" />;
        if (kind === "ellipse" || kind === "fillellipse") return <ellipse key={i} cx={a[0]} cy={a[1]} rx={a[2]} ry={a[3]} stroke={stroke} strokeWidth={2} fill={kind === "fillellipse" ? stroke : "none"} />;
        if (kind === "rectangle" || kind === "bar") return <rect key={i} x={a[0]} y={a[1]} width={a[2] - a[0]} height={a[3] - a[1]} stroke={stroke} strokeWidth={2} fill={kind === "bar" ? stroke : "none"} />;
        return null;
      })}
    </svg>
    <figcaption>Expected drawing · SVG preview · Saroj Bhandari</figcaption>
  </figure>;
}

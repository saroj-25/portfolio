export default function Graphics({ n, title }: { n: number; title: string }) {
  return (
    <figure className="lab-graphic">
      <svg
        viewBox="0 0 640 480"
        role="img"
        aria-label={title}
        stroke="white"
        strokeWidth="2"
        fill="none"
      >
        {n === 1 && (
          <>
            <path d="M100 100H300 M100 150H300V250H100Z" />
            <circle cx="200" cy="350" r="50" />
          </>
        )}
        {n === 2 && (
          <>
            <path d="M150 200H350V350H150Z" fill="#aaa" />
            <path d="M150 200L250 100L350 200Z" fill="#a00" />
            <path d="M220 270H280V350H220Z" fill="#a50" />
            <circle cx="450" cy="80" r="30" fill="#ff5" stroke="#ff5" />
          </>
        )}
        {n === 3 &&
          ["#00a", "#0a0", "#0aa", "#a00", "#a0a", "#a50", "#aaa", "#555"].map(
            (c, i) => (
              <circle key={c} cx="320" cy="240" r={20 * (i + 1)} stroke={c} />
            ),
          )}
      </svg>
      <figcaption>
        Expected BGI drawing · SVG preview · Saroj Bhandari
      </figcaption>
    </figure>
  );
}

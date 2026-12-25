import Link from "next/link";
import MediaSize from "./MediaSize";

export default function SemesterGuide({ course }: { course: string }) {
  if (course !== "dbms" && course !== "multimedia") return null;
  return (
    <section className="notes-course-guide" id="syllabus">
      <h2>Find your syllabus topics</h2>
      {course === "multimedia" ? (
        <>
          <h3>TU BCA · 8th semester · CACS457</h3>
          <p>
            Study Units 1–4 for media types, then compression in Unit 5. Follow
            programming abstractions, design and multimedia applications in
            Units 6–8.
          </p>
          <h3>TU B.Sc. CSIT · 5th semester · CSC319</h3>
          <p>
            For Multimedia Computing, start with Units 1–5. Use the interface
            exercise below with{" "}
            <Link href="/notes/multimedia/multimedia-design">
              design and evaluation
            </Link>
            . For programming abstractions and applications, use these notes’
            Units 6 and 8.
          </p>
          <h3>FWU B.Sc. CSIT · HCI topic overlap</h3>
          <p>
            Far Western University’s Human-Computer Interaction elective
            (CSIT.425.4, section 6.4) covers hypertext, multimedia and the web.
            Use the interface exercise, design and applications notes for those
            topics.
          </p>
          <details className="note-practice">
            <summary>
              User interfaces · Design an accessible video player
            </summary>
            <p>
              Separate navigation from playback. Label each control, expose the
              current time and duration, and make play, pause, volume, captions
              and seeking available by keyboard. Pair sound alerts with visible
              feedback.
            </p>
            <p>
              Try muting the audio and hiding the mouse. Can a student locate a
              chapter, read the explanation and resume playback? Record where
              the task fails and revise the controls.
            </p>
          </details>
          <MediaSize />
        </>
      ) : (
        <>
          <h3>TU BCA · 4th semester · CACS255</h3>
          <p>
            The nine units follow the BCA lecture order. Start with design and
            relations, then normalize your schema before writing SQL.{" "}
            <Link href="/notes/dbms/querying-data">
              Units 5–6 include an extra SQL worksheet
            </Link>
            .
          </p>
          <h3>TU B.Sc. CSIT · 4th semester · CSC265</h3>
          <p>
            Use Units 1–3 for architecture, ER diagrams and relations. For
            relational algebra and SQL, compare{" "}
            <Link href="/notes/dbms/relational-model">Unit 3</Link> with Units
            5–6. Study dependencies in Unit 4, indexing in Unit 7 and recovery
            in Unit 9.
          </p>
          <h3>FWU B.Sc. CSIT · 4th semester · CSIT.223</h3>
          <p>
            Follow this topic map for Far Western University. The links use the
            lecture numbers.
          </p>
          <ul className="note-topics">
            <li>
              I–II · Introduction and ER modeling →{" "}
              <Link href="/notes/dbms/introduction">1</Link> and{" "}
              <Link href="/notes/dbms/architecture-and-er-model">2</Link>
            </li>
            <li>
              III–V · Algebra, calculus, SQL and constraints →{" "}
              <Link href="/notes/dbms/relational-model">3</Link>,{" "}
              <Link href="/notes/dbms/creating-tables">5</Link> and{" "}
              <Link href="/notes/dbms/querying-data">6</Link>
            </li>
            <li>
              VI · Relational design →{" "}
              <Link href="/notes/dbms/normalization">4</Link>
            </li>
            <li>
              VII–IX · Authorization, indexing and recovery →{" "}
              <Link href="/notes/dbms/query-processing-security">8</Link>,{" "}
              <Link href="/notes/dbms/procedures-triggers-indexes">7</Link> and{" "}
              <Link href="/notes/dbms/transactions-concurrency">9</Link>
            </li>
          </ul>
          <details className="note-practice">
            <summary>
              Relational calculus · Find sailors with a rating above 5
            </summary>
            <p>
              Relational calculus specifies which tuples satisfy a condition. In
              tuple calculus, write{" "}
              <code>{"{s | Sailors(s) ∧ s.rating > 5}"}</code>. The membership
              check restricts the result to existing sailors. Relational algebra
              expresses this as selection on Sailors.
            </p>
          </details>
        </>
      )}
      <a href="#guide">Official syllabus links ↓</a>
    </section>
  );
}

export function SqlLesson() {
  return (
    <section className="notes-course-guide" id="sql-lab">
      <h2>SQL lab · Count reservations</h2>
      <p>
        Use a fresh SQLite database with autocommit enabled. Run each step in sequence. Mina has two
        reservations and Ravi has none.
      </p>
      {[
        [
          "Create and populate the tables",
          `CREATE TABLE Sailors (
  sid INTEGER PRIMARY KEY,
  sname TEXT NOT NULL
);
CREATE TABLE Reserves (
  sid INTEGER REFERENCES Sailors(sid),
  bid INTEGER,
  PRIMARY KEY (sid, bid)
);
INSERT INTO Sailors VALUES (1, 'Mina'), (2, 'Ravi');
INSERT INTO Reserves VALUES (1, 10), (1, 20);`,
          "The composite key prevents duplicate pairs.",
        ],
        [
          "Filter and sort",
          `SELECT bid FROM Reserves
WHERE sid = 1 ORDER BY bid DESC;`,
          "20, then 10. WHERE limits rows before sorting.",
        ],
        [
          "Join and group",
          `SELECT s.sname, COUNT(r.bid) AS trips
FROM Sailors s
LEFT JOIN Reserves r ON s.sid = r.sid
GROUP BY s.sid, s.sname
ORDER BY trips DESC;`,
          "Mina 2, Ravi 0. An inner join would omit Ravi. A cross join would pair both sailors with both reservations.",
        ],
        [
          "Create a view with a nested query",
          `CREATE VIEW Unbooked AS
SELECT sname FROM Sailors s
WHERE NOT EXISTS (
  SELECT 1 FROM Reserves r WHERE r.sid = s.sid
);
SELECT * FROM Unbooked;`,
          "Ravi is the only sailor without a matching reservation.",
        ],
        [
          "Change rows and undo the changes",
          `BEGIN;
UPDATE Sailors SET sname = 'Riya' WHERE sid = 2;
DELETE FROM Reserves WHERE sid = 1;
SELECT * FROM Unbooked ORDER BY sname;
ROLLBACK;`,
          "The view returns Mina and Riya before rollback. After rollback it returns Ravi again.",
        ],
      ].map(([title, sql, answer]) => (
        <article key={title}>
          <h3>{title}</h3>
          <pre className="c-result" style={{ overflowX: "auto" }}>
            {sql}
          </pre>
          <details>
            <summary>Check your result</summary>
            <p>{answer}</p>
          </details>
        </article>
      ))}
    </section>
  );
}

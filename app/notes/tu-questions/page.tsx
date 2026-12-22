import Link from "next/link";
import { notesMetadata } from "../metadata";
export const metadata = notesMetadata(
  "TU BCA & CSIT Past Questions with Solutions | Saroj Bhandari",
  "Practice TU exam topics in DSA, C programming, Advanced Java, AI and DAA with worked answers, code and links to archived papers.",
  "/notes/tu-questions",
);
const papers = [
  [
    "BCA",
    "c-programming",
    "C programming",
    "2022",
    "https://bcatu.com/semesters/2/subjects/c-programming/questions/board-questions/2022",
    "How can a pointer change an integer in another location?",
    "The address operator locates the integer. Store that address in a pointer, then write through the pointer. Both expressions now read the same object.",
    'int x = 4;\nint *p = &x;\n*p = 9;\nprintf("%d", x);  // 9',
  ],
  [
    "BCA",
    "data-structures-and-algorithms",
    "DSA",
    "2022",
    "https://tupapers.com/course/bca/third-semester/data-structures-and-algorithms/data-structures-and-algorithms-2022/",
    "Implement a stack with a linked list. What happens on an empty pop?",
    "Use the head as the top. Pushing 4 then 7 builds 7 → 4. Pop returns 7 and leaves 4. Both operations touch only the head, so each takes constant time. Undo history is one use.",
    "push(x): head = Node(x, head)\npop():\n  if head is null: report underflow\n  old = head\n  head = old.next\n  save old.value and release old\n  return saved value",
  ],
  [
    "BCA",
    "data-structures-and-algorithms",
    "DSA",
    "2022",
    "https://tupapers.com/course/bca/third-semester/data-structures-and-algorithms/data-structures-and-algorithms-2022/",
    "How does binary search decide which half to discard?",
    "On sorted keys [1,3,5,7,9], search for 7. Start with indices 0 to 4. The middle value is 5, so move the lower bound to 3. The next midpoint is 3 and its key matches. Each miss halves the remaining interval, giving O(log n) worst-case time.",
    "while low ≤ high:\n  m = low + floor((high-low)/2)\n  if a[m] == x: return m\n  if a[m] < x: low = m+1\n  else: high = m-1\nreturn -1",
  ],
  [
    "BCA",
    "advanced-java",
    "Advanced Java",
    "2025",
    "https://hamronotes.com/bca/semester-6/advanced-java-programming/question-banks/advanced-java-programming-question-bank-2025",
    "How do JDBC result sets differ in navigation and sensitivity?",
    "A ResultSet exposes query rows through a cursor. TYPE_FORWARD_ONLY moves ahead. TYPE_SCROLL_INSENSITIVE allows backward movement but generally ignores later database changes. TYPE_SCROLL_SENSITIVE can reflect changes. Driver support varies. Advance from before the first row before reading.",
    "while (rs.next()) {\n    System.out.println(rs.getInt(1));\n}",
  ],
  [
    "BCA",
    "artificial-intelligence",
    "Artificial intelligence",
    "2023",
    "https://tupapers.com/course/bca/seventh-semester/artifical-intelligence/artifical-intelligence-2023/",
    "How can a single perceptron represent AND?",
    "The activation converts a weighted sum into a decision. Give both inputs weight 1 and use bias −1.5. Return 1 when the score is nonnegative. Only two active inputs meet the threshold.",
    "00 → −1.5 → 0\n01 → −0.5 → 0\n10 → −0.5 → 0\n11 →  0.5 → 1",
  ],
  [
    "CSIT",
    "c-programming",
    "C programming",
    "2079",
    "https://hamrocsit.com/semester/first/c-program/question-bank/2079/",
    "Compute an integer power without calling the math library.",
    "For a nonnegative exponent, start at 1 and multiply once for each unit of the exponent. For 3⁴ the accumulator visits 1, 3, 9, 27 and 81. Zero iterations gives 1. Use inputs whose result fits the integer type.",
    'int result = 1;\nfor (int i = 0; i < 4; ++i) result *= 3;\nprintf("%d", result);',
  ],
  [
    "CSIT",
    "data-structures-and-algorithms",
    "DSA",
    "2079",
    "https://hamrocsit.com/semester/third/dsa/question-bank/2079/",
    "How does recursion preserve work across nested calls?",
    "Each call has its own frame with parameters and a return location. For factorial of 3 the callers retain the pending multiplications until the base case returns. The last frame pushed is the first removed. Peak space grows linearly with the input.",
    "f(3) → 3 × f(2) → 3 × 2 × f(1)\nf(1) = 1 → f(2) = 2 → f(3) = 6",
  ],
  [
    "CSIT",
    "artificial-intelligence",
    "Artificial intelligence",
    "2079",
    "https://hamrocsit.com/semester/fourth/ai/question-bank/2079/",
    "How does a utility-based decision differ from a model-based reflex decision?",
    "A rational agent chooses actions to maximize expected performance given its information. A model-based reflex agent tracks hidden state and applies rules. A utility-based agent compares outcomes using preferences. A route planner can use a model and utility together.",
    "Route A: 0.8 × 10 + 0.2 × 0 = 8\nRoute B: guaranteed utility 7\nChoose A by expected utility.",
  ],
  [
    "CSIT",
    "design-and-analysis-of-algorithms",
    "DAA",
    "2079",
    "https://hamrocsit.com/semester/fifth/daa/question-bank/2079/",
    "Why does deterministic selection with groups of five run in linear worst-case time?",
    "Sort each small group and recursively select the median of the group medians. Partition around this pivot. At least half of the medians contribute three keys on each respective side, up to rounding. Recurse only into the partition containing the desired rank. Use a separate equal partition for ties.",
    "T(n) ≤ T(⌈n/5⌉) + T(7n/10 + O(1)) + cn\n1/5 + 7/10 = 0.9\nTotal work is bounded by a geometric sum for large n.\nThe partition scan also costs Ω(n), giving Θ(n).",
  ],
  [
    "CSIT",
    "advanced-java",
    "Advanced Java",
    "2079",
    "https://hamrocsit.com/semester/seventh/advanced-java/question-bank/2079/",
    "How do GridLayout and GridBagLayout arrange controls differently?",
    "GridLayout gives every cell equal size. Use it for a keypad. GridBagLayout uses constraints for each component, so a search field can span two columns while a button occupies one. Set gridwidth before adding the field.",
    "var panel = new JPanel(new GridBagLayout());\nvar c = new GridBagConstraints();\nc.gridwidth = 2;\npanel.add(new JTextField(16), c);",
  ],
];
export default function Questions() {
  return (
    <>
      <header className="detail-intro">
        <Link href="/notes">← Study notes</Link>
        <h1>TU past questions and solutions</h1>
        <p className="detail-description">
          Selected exam topics adapted by Saroj Bhandari. Try each question
          before opening the solution. Examples use fresh inputs. Years follow
          the linked independent archives. These are study answers, not official
          TU marking schemes.
        </p>
        <p>
          <a href="#BCA">BCA ↓</a> · <a href="#CSIT">B.Sc. CSIT ↓</a>
        </p>
        <nav className="note-topics">
          {papers.map(
            ([, slug, name], i) =>
              papers.findIndex((p) => p[1] === slug) === i && (
                <a key={slug} href={"#" + slug}>
                  {name} ↓{" "}
                </a>
              ),
          )}
        </nav>
      </header>
      {["BCA", "CSIT"].map((program) => (
        <section className="notes-course-guide" key={program} id={program}>
          <h2>TU {program}</h2>
          {papers.map(
            ([group, slug, name, year, url, q, answer, example], i) =>
              group === program && (
                <article
                  className="note-practice"
                  key={q}
                  id={
                    papers.findIndex((p) => p[1] === slug) === i
                      ? slug
                      : program + "-" + i
                  }
                >
                  <p className="eyebrow">
                    {group} · {name} · {year}
                  </p>
                  <h3>{q}</h3>
                  <details>
                    <summary>Show worked solution</summary>
                    <p>{answer}</p>
                    <pre
                      style={{
                        whiteSpace: "pre-wrap",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {example}
                    </pre>
                  </details>
                  <p>
                    <a href={url}>Archived paper ↗</a> ·{" "}
                    <Link href={"/notes/" + slug}>{name} notes →</Link>
                  </p>
                </article>
              ),
          )}
        </section>
      ))}
    </>
  );
}

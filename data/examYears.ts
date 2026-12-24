import complete from "./completeExamPapers.json";
import other from "./semesterPapers.json";
import additions from "./pastPapers.json";
import original from "./examQuestions.json";

export const subjects: Record<string, string> = {
  multimedia: "Multimedia",
  dbms: "Database Management Systems (DBMS)",
  "advanced-java": "Advanced Java",
  "c-programming": "C Programming",
  "data-structures-and-algorithms": "Data Structures and Algorithms (DSA)",
  "artificial-intelligence": "Artificial Intelligence (AI)",
  "design-and-analysis-of-algorithms":
    "Design and Analysis of Algorithms (DAA)",
};

export const extraSubjects = [...other, ...additions.rows].filter(
  (r) => !subjects[r.subject],
);
type Question = {
  subject: string;
  program: string;
  year: string;
  source: string;
  question: string;
  answer: string;
  example: string;
  image: string;
  alt: string;
  label?: string;
  group?: string;
};
const paperKey = (q: Pick<Question, "subject" | "program" | "year">) =>
  q.subject + "/" + q.year + "/" + q.program;
const completeByKey = new Map(complete.map((p) => [paperKey(p), p]));
export const questions: Question[] = [
  ...complete.flatMap((p) =>
    p.questions.map((q) => ({
      ...q,
      subject: p.subject,
      program: p.program,
      year: p.year,
      source: p.source,
    })),
  ),
  ...[...other, ...additions.rows]
    .map((r) => ({ ...r, image: "", alt: "" }))
    .filter((q) => !completeByKey.has(paperKey(q))),
  ...original.filter((q) => !completeByKey.has(paperKey(q))),
];
export const examYears = Array.from(new Set(questions.map(paperKey)), (key) => {
  const [course, year, program] = key.split("/");
  const rows = questions.filter((q) => paperKey(q) === key);
  const name =
    subjects[course] ?? extraSubjects.find((r) => r.subject === course)!.name;
  const collision = questions.some(
    (q) => q.subject === course && q.year === year && q.program !== program,
  );
  const legacy = original.some((q) => paperKey(q) === key);
  const slug =
    collision && !legacy
      ? (program.startsWith("FWU") ? "fwu-" : "tu-") + year
      : year;
  const date = year + (Number(year) >= 2070 ? " BS" : " AD");
  return {
    course,
    name,
    slug,
    legacy,
    year,
    rows,
    coverage: completeByKey.get(key),
    program,
    date,
    path: "/notes/" + course + "/old-questions/" + slug,
  };
}).sort((a, b) => Number(b.year) - Number(a.year));

// Original revision prompts, separate from the past paper adaptations.
export const practice: Record<
  string,
  Record<string, [string, string, string]>
> = {
  dbms: {
    "2023": [
      "Keys, constraints, relational algebra and locking",
      "Can a table have two candidate keys but one primary key?",
      "Yes. If student number and college email are both unique, non-null and minimal, either could identify a row. Choose one primary key and enforce uniqueness on the alternate key.",
    ],
    "2024": [
      "Metadata, grouping and SQL filters",
      "What happens to departments with one employee after HAVING COUNT(*) > 1?",
      "Each department forms one group. HAVING removes groups with only one row, so those departments disappear from the result.",
    ],
    "2079": [
      "Data independence, normal forms and transaction states",
      "Is changing a file index a physical or logical change?",
      "An index changes the access path. Programs can continue using the same tables, so this demonstrates physical data independence.",
    ],
    "2080": [
      "ER modeling, normalization and concurrency control",
      "Is a phone number always a simple, single-valued attribute?",
      "The design depends on the requirements. If a customer can register multiple phone numbers, store each in a related row instead of a comma-separated field.",
    ],
    "2081": [
      "Views, nulls, lock compatibility and database recovery",
      "Can a second reader acquire a shared lock while another reader holds a shared lock?",
      "Yes. A writer requesting an exclusive lock must wait for conflicting shared locks to be released.",
    ],
  },
  multimedia: {
    "2025": [
      "Animation, compression and media design",
      "Which is smaller under one-byte run counts, AAAABBBB or ABABABAB?",
      "Both have eight characters. The first encodes as two count-symbol pairs taking four bytes. The alternating sequence needs eight pairs or sixteen bytes.",
    ],
    "2080": [
      "JPEG, Huffman coding and image representation",
      "What does a 256 × 256 grayscale image need at eight bits per pixel?",
      "There are 65,536 pixels. Each occupies one byte, so the raw image takes 64 KiB.",
    ],
    "2081": [
      "Audio interfaces, conferencing and application development",
      "Why provide a transcript alongside a narrated tutorial?",
      "It allows silent study, makes spoken terms searchable and gives learners an alternative when they cannot hear the narration.",
    ],
  },
  "advanced-java": {
    2019: [
      "Swing event listeners",
      "A text field needs to respond to Enter and to losing focus. Which listeners do you register?",
      "Use an ActionListener for Enter and a FocusListener for focusLost. Put validation in a shared method so the two paths follow the same rules.",
    ],
    2021: [
      "JDBC, bean accessors, cookies and RMI",
      "A query returns no students. What happens if you call getString before next?",
      "The cursor has no current row. Guard reads with if (rs.next()) for a single result or while (rs.next()) for a sequence. For an empty result neither body runs.",
    ],
    2022: [
      "Student queries, bean properties, servlet cookies and RMI",
      "A price of Rs 5,000 has a 5% discount. How should the remote service differ from one subtracting Rs 50?",
      "Pass an explicit percentage or a fraction with a documented unit. Five percent means 5,000 × 0.05 = 250. Return Rs 4,750. Subtracting a fixed 50 would return Rs 4,950.",
    ],
    2023: [
      "JavaBeans, sessions, servlet lifecycle and RMI",
      "Two visitors request factorials simultaneously. Where should the running product live?",
      "Use a method-local variable for each request. An instance field could be shared across both calls, mixing the products. A session attribute would also outlive the calculation.",
    ],
    2024: [
      "Prepared statements, JSP directives and remote calls",
      "For inputs 3, 8 and 5, check the servlet sum using two methods.",
      "The maximum is 8. Pairing first and last gives four pairs of 9, or 36. The formula gives 8 × 9 / 2 = 36 as well.",
    ],
    2025: [
      "Swing events, JDBC cursors, persistence, JSP and RMI",
      "Which result set should a viewer use to go back one row while generally ignoring later database edits?",
      "Request TYPE_SCROLL_INSENSITIVE with CONCUR_READ_ONLY. Check driver support and call previous() only when the cursor can move to an earlier row.",
    ],
    2026: [
      "Keyboard events, graphics, JDBC, JSP and distributed services",
      "How would you draw a disk of radius 15 centered at (50, 40)?",
      "Subtract the radius from each coordinate to find the bounding box. Its diameter is 30. Inside paintComponent use g.fillOval(35, 25, 30, 30).",
    ],
    2079: [
      "GridLayout and GridBagLayout",
      "A form needs a label, a text field twice as wide and a button below both. Which layout fits?",
      "GridBagLayout allows the field to span two columns. Start the button on the next row and set gridwidth to three. GridLayout would force equal cells.",
    ],
    2080: [
      "Swing button actions and layout managers",
      "How would you make all three color buttons change one shared preview?",
      "Create the preview panel once outside the loop. In each listener call preview.setBackground(c). The button identifies the choice while the same panel displays each result.",
    ],
  },
  "artificial-intelligence": {
    2023: [
      "Perceptron weights and AND activation",
      "Change the bias from −1.5 to −0.5. What gate results?",
      "With unit weights the scores become −0.5, 0.5, 0.5 and 1.5. A threshold of zero gives 0, 1, 1, 1, which implements OR.",
    ],
    2025: [
      "Types of intelligent agents",
      "A vacuum remembers blocked rooms and chooses the cheapest route. Which agent features does it combine?",
      "Its stored map supports model-based behavior. Comparing routes by energy cost adds a utility criterion. A fixed reflex tied only to the current sensor reading cannot use that map.",
    ],
    2079: [
      "Utility and rational decisions",
      "At what probability does a reward of 10 with zero on failure tie a guaranteed reward of 7?",
      "Under linear utility, expected value is 10p. Solving 10p = 7 gives p = 0.7. Above 70% the uncertain option has greater expected utility.",
    ],
    2080: [
      "Sigmoid activation and perceptron learning",
      "Update weights (0, 1) for x = (2, 0), target 1, prediction 0 and learning rate 0.1.",
      "The correction is 0.1 × (1 − 0) × (2, 0) = (0.2, 0). Add it to obtain (0.2, 1). The inactive second feature makes no contribution.",
    ],
  },
  "c-programming": {
    2022: [
      "Pointer dereferencing",
      "If p points to x and q = p, what does *p read after *q = 12?",
      "Both pointers store the address of x. Writing through q changes x to 12, so reading through p returns 12. Copying a pointer does not copy the integer.",
    ],
    2024: [
      "Recursive Fibonacci series",
      "What is the fifteenth term when the series starts at zero?",
      "Count zero as term one. The last three values are F(12) = 144, F(13) = 233 and F(14) = 377. A loop with i < 15 ends at index 14.",
    ],
    2079: [
      "Integer powers using loops",
      "Trace a base of −2 and exponent 3. What if the exponent is zero?",
      "Starting at 1 gives −2, 4 and −8. For exponent zero no multiplication runs and the accumulator stays at 1.",
    ],
    2080: [
      "Matrix row maxima",
      "Trace a row containing −7, −11 and −4. Why avoid an initial maximum of zero?",
      "Start at −7, skip −11 and replace −7 with −4. Zero would produce a value that is absent from this row.",
    ],
  },
  "data-structures-and-algorithms": {
    2022: [
      "Linked stacks and binary search",
      "A list stores 8 → 6 → 4 with 8 at the top. Trace pop, push(3), pop.",
      "The first pop returns 8 and leaves 6 → 4. Push prepends 3. The second pop returns 3 and restores 6 → 4. No traversal is needed.",
    ],
    2023: [
      "Stack evaluation, hashing, tree traversals and Dijkstra’s algorithm",
      "In the weighted graph above, what would happen if the edge a–b cost 4 instead of 1?",
      "The route a–b–e–f now costs 4 + 1 + 2 = 7. The alternative a–d–f costs 5 + 5 = 10. The first route still wins, although its cost increases by 3.",
    ],
    2079: [
      "Recursive calls and stack frames",
      "How many active factorial calls exist at the deepest point for f(5)?",
      "With a base case of 1 the active arguments are 5, 4, 3, 2 and 1. That gives five frames. A base case only at zero adds a sixth.",
    ],
    2080: [
      "Hash collisions and open addressing",
      "Insert 2, 13 and 24 into eleven slots with h(k) = k mod 11.",
      "All three keys hash to 2. Linear probing uses 2, 3 and 4. Quadratic probing with offsets i² uses 2, 3 and 6. The third insertion exposes the difference.",
    ],
  },
  "design-and-analysis-of-algorithms": {
    2079: [
      "Median of medians and worst-case selection",
      "Why does the usual substitution proof change if the groups contain three keys?",
      "The standard upper bound then includes subproblems of about n/3 and 2n/3. Their fractions add to 1. The geometric shrinkage used for groups of five no longer follows from this bound.",
    ],
    2080: [
      "Subset sum and backtracking",
      "Why would pruning every partial sum above 8 fail if the input included −2?",
      "A partial sum of 10 can reach 8 by adding −2. The original pruning rule assumes all remaining values are nonnegative. With negatives, account for their possible contribution.",
    ],
    2081: [
      "Heap sort and complexity",
      "After building a max heap, where does 66 go on the first extraction?",
      "Swap the root with the final active element. The largest key, 66, is now fixed at index 7. Reduce the heap size to seven before restoring the heap property.",
    ],
  },
};

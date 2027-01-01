import exercises from "./cLabExercises.json";
import lab4Exercises from "./cLab4Exercises.json";
import extra from "./cLabExtra.json";
import traces from "./cLabTraces.json";
import descriptions from "./cLabDescriptions.json";

type Exercise = {
  category?: string;
  title: string;
  code: string;
  input?: string;
  setup?: string;
  output?: string;
  trace?: string[];
};
const chapters = [
  [
    "basics",
    "Program structure, operators and type casting",
    1,
    "Start with a program that prints a message. Compare the sizes of C types, then use arithmetic and explicit casts to convert temperatures and calculate averages.",
  ],
  [
    "decisions",
    "Decision control statements",
    2,
    "Use if, else, nested conditions, the conditional operator and switch to decide which path runs for a given input.",
  ],
  [
    "loops",
    "Loops and jump statements",
    2,
    "Practise for, while and do-while loops. Trace the counter through number problems, nested patterns and early exits with break and continue.",
  ],
  [
    "arrays-input-output",
    "Arrays and Input/Output Functions",
    3,
    "Solve five array programs and five input/output programs. Practise formatted I/O with scanf and printf, and unformatted I/O with character and line functions.",
  ],
  [
    "functions",
    "Functions and recursion",
    3,
    "Break a problem into reusable functions. Compare parameters, return values, pointer arguments, recursion and variable lifetimes.",
  ],
  [
    "pointers",
    "Pointers and dynamic memory",
    5,
    "Trace pointer values and the objects they reference. Walk an array, pass a callback and release dynamically allocated storage.",
  ],
  [
    "structures-unions",
    "Structures and unions",
    4,
    "Model books, employees and students with records. Use nested structures, pass an address to a function and explore shared union storage.",
  ],
  [
    "file-handling",
    "File handling",
    6,
    "Separate numbers into files, store records, copy text, count words and append notes. Use a fresh working directory so existing files stay safe.",
  ],
  [
    "graphics",
    "Graphics in C",
    6,
    "Create shapes, fill a house and draw a pattern with loops. These examples use a BGI graphics environment. Adjust the driver path for your installation.",
  ],
  [
    "student-records",
    "Student record management project",
    6,
    "Combine structures, functions and file handling in a menu-driven program. Add a record, list saved students and search by roll number. Start in an empty folder and use names without commas.",
  ],
  [
    "input-output",
    "Input and output",
    2,
    "Read characters, lines and numbers. Compare formatted output, field widths, escape sequences and the return values of standard I/O functions.",
  ],
] as const;
export const cLabPath = "/notes/c-labs";
// Each lab contains ten programs.
const orderedExercises: Exercise[][] = [
  [...exercises[0], ...extra["1"]],
  exercises[1].slice(0, 10),
  exercises[2].slice(0, 10),
  lab4Exercises,
  exercises[4].slice(0, 10),
  [...exercises[5], ...extra["6"]],
  [...exercises[6], ...extra["7"]],
  [
    ...exercises[7].slice(0, 2),
    { ...exercises[7][2], setup: "Create source.txt in the working directory before running this program." },
    { ...exercises[7][3], setup: "For the sample output, put Hello Nepal and from class on separate lines in sample.txt, with a newline after each line." },
    { ...exercises[7][4], setup: "Run in an empty working directory for the sample output." },
    ...extra["8"],
  ],
  extra["9"],
  [{ ...exercises[9][0], setup: "Run in an empty working directory for the sample output." }, ...extra["10"]],
  exercises[3].slice(0, 10),
];
export const cLabs = chapters.map(([slug, title, unit, summary], index) => ({
  number: index + 1,
  slug,
  title,
  unit,
  summary,
  path: cLabPath + "/" + slug,
  questions: orderedExercises[index].map((q, i) => ({
    ...q,
    ...descriptions[index][i],
    trace: traces[String(index + 1) as keyof typeof traces][i],
  })),
}));
export const programCount = cLabs.reduce(
  (sum, lab) => sum + lab.questions.length,
  0,
);

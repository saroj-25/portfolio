import rawEnhancements from "./cNoteEnhancements.json";

type Enhancement = { point: string; flow: string[]; topic: string };
const enhancements: Record<string, Enhancement> = rawEnhancements;

const base = "https://www.geeksforgeeks.org/";
export const cReferences: Record<string, { label: string; path: string }[]> = {
  "programming-languages": [
    { label: "C programming tutorial", path: "c/getting-started-with-c/" },
    { label: "Compilation process of C programs", path: "c/compiling-a-c-program-behind-the-scenes/" },
  ],
  "programming-techniques": [
    { label: "Algorithm design techniques", path: "dsa/algorithms-design-techniques/" },
    { label: "Types of recursion in C", path: "c/types-of-recursion-in-c/" },
  ],
  "basics-of-c": [
    { label: "Structure of a C program", path: "c/structure-of-c-program/" },
    { label: "Data types in C", path: "c/data-types-in-c/" },
    { label: "Tokens in C", path: "c/tokens-in-c/" },
  ],
  "operators-and-expressions": [{ label: "Operators in C", path: "c/operators-in-c/" }],
  "input-output": [{ label: "Basic input and output in C", path: "c/basic-input-and-output-in-c/" }],
  "control-structures": [
    { label: "Decision making in C", path: "c/decision-making-in-c/" },
    { label: "Loops in C", path: "c/c-loops/" },
  ],
  functions: [
    { label: "Functions in C", path: "c/c-functions/" },
    { label: "Types of recursion in C", path: "c/types-of-recursion-in-c/" },
  ],
  arrays: [
    { label: "Arrays in C", path: "c/c-arrays/" },
    { label: "Strings in C", path: "c/strings-in-c/" },
    { label: "Multidimensional arrays in C", path: "c/multidimensional-arrays-in-c/" },
  ],
  structures: [
    { label: "Structures in C", path: "c/structures-c/" },
    { label: "Unions in C", path: "c/c-unions/" },
  ],
  pointers: [
    { label: "Pointers in C", path: "c/c-pointers/" },
    { label: "Dynamic memory allocation in C", path: "c/dynamic-memory-allocation-in-c-using-malloc-calloc-free-and-realloc/" },
  ],
  "file-handling": [
    { label: "File handling in C", path: "c/basics-file-handling-c/" },
    { label: "Command-line arguments in C", path: "cpp/command-line-arguments-in-c-cpp/" },
  ],
  graphics: [{ label: "Introduction to computer graphics", path: "computer-graphics/introduction-to-computer-graphics/" }],
};

export function cNoteEnhancement(title: string) {
  return enhancements[title];
}

export function cNoteReferences(title: string) {
  const topic = enhancements[title]?.topic;
  return (topic ? cReferences[topic] || [] : []).map(ref => ({
    label: ref.label, url: base + ref.path,
  }));
}

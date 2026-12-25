export const cOutline = [
  [
    ["1.1", "Evolution of programming languages", "programming-languages"],
    ["1.2", "History, characteristics and applications of C", "basics-of-c"],
    ["1.3–1.4", "Program structure, compilation and execution", "programming-languages"],
    ["1.5", "Tokens, keywords, identifiers, constants and literals", "basics-of-c"],
    ["1.6–1.7", "Variables, scope, lifetime and data types", "basics-of-c"],
    ["1.8–1.9", "Type conversion, operators, precedence and associativity", "operators-and-expressions"],
  ],
  [
    ["2.1", "Formatted and character input/output", "input-output"],
    ["2.2–2.3", "If, if-else, nested if, else-if, switch and conditional operator", "control-structures"],
    ["2.4", "While, do-while, for and nested loops", "control-structures"],
    ["2.5", "Break, continue and goto", "control-structures"],
  ],
  [
    ["3.1", "Function declarations, calls, arguments and recursion", "functions"],
    ["3.2", "Arrays, matrix operations and arrays with functions", "arrays"],
    ["3.3", "Strings, input/output, string functions and arrays of strings", "arrays"],
  ],
  [
    ["4.1", "Structures, nested records, arrays and passing records to functions", "structures"],
    ["4.1", "Unions and comparison with structures", "structures"],
    ["4.2", "Enumerations and typedef", "structures"],
  ],
  [
    ["5.1", "Pointer declaration, initialization, dereferencing and arithmetic", "pointers"],
    ["5.1.3", "Pointers to arrays, strings, functions and structures", "pointers"],
    ["5.2–5.3", "malloc, calloc, realloc, free and dynamic structures", "pointers"],
    ["5.4", "Dangling pointers and memory leaks", "pointers"],
  ],
  [
    ["6.1", "Text and binary files, modes and standard I/O", "file-handling"],
    ["6.1.4", "Random access and error handling", "file-handling"],
    ["6.2", "Command-line arguments: argc and argv", "file-handling"],
    ["6.3", "Graphics modes, primitives, colours, fills, text and animation", "graphics"],
  ],
];

// First matching concept in each linked lesson, numbered from one.
export const cOutlineConcepts = [
  [1, 1, 2, 2, 4, 1],
  [1, 1, 4, 6],
  [1, 1, 8],
  [1, 4, 5],
  [1, 2, 5, 7],
  [1, 4, 5, 1],
];

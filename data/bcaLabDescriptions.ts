export const bcaLabDescriptions = [
  {
    title: "Integer and floating-point division",
    objective: "To implement a C program to compare integer and floating-point averages.",
    theory: "Integer division discards the fractional part. Dividing by 2.0 promotes the operands to floating point so the fraction is retained.",
  },
  {
    title: "Count passing marks using loops",
    objective: "To implement a C program to count passing marks while skipping invalid input.",
    theory: "A for loop reads marks. continue skips values outside the valid range, and break stops the loop when the sentinel value is entered.",
  },
  {
    title: "Total a marks matrix using a function",
    objective: "To implement a C program to calculate each student's total using a function and a two-dimensional array.",
    theory: "A two-dimensional array stores values in rows and columns. Each row can be passed to a function that adds its elements.",
  },
  {
    title: "Grade student structures using an enumeration",
    objective: "To implement a C program to classify student records using structures and an enum.",
    theory: "A structure groups related fields. An enum gives names to integer constants such as PASS and FAIL, which a function can return.",
  },
  {
    title: "Resize a dynamic array",
    objective: "To implement a C program to allocate and resize an array of student records.",
    theory: "calloc() allocates zero-initialized storage. realloc() can resize the block, and a temporary pointer protects the original allocation if resizing fails.",
  },
  {
    title: "Draw an animated circle from file input",
    objective: "To implement a C program to read coordinates from a file and generate an animated SVG.",
    theory: "Command-line arguments provide the input filename. File functions read the coordinates, and printf() writes SVG markup that a browser can display.",
  },
];

type LabIntroduction = {
  objectives: string[];
  theoryTopics: string[];
};

function introduction(objectives: string[], theoryTopics: string[]): LabIntroduction {
  return { objectives, theoryTopics };
}

export const cLabIntroductions = [
  introduction([
    "To implement a basic C program using main() and printf().",
    "To implement calculations using arithmetic operators.",
    "To implement comparisons using relational operators.",
    "To implement type conversion using explicit casting.",
    "To implement simple formula-based programs using suitable data types.",
  ], [
    "The structure of a C program and the role of main().",
    "Basic data types and the sizeof operator.",
    "Arithmetic and relational operators.",
    "Implicit and explicit type conversion.",
    "Integer and floating-point division.",
  ]),
  introduction([
    "To implement decisions using if and if-else statements.",
    "To implement multiple conditions using an else-if ladder.",
    "To implement divisibility tests using the remainder operator.",
    "To implement character classification using comparisons.",
    "To implement grade and bill calculations using conditional statements.",
  ], [
    "The syntax and working of if and if-else statements.",
    "Nested if statements and else-if ladders.",
    "Relational and logical operators in conditions.",
    "The conditional operator and switch statement.",
    "Selecting suitable conditions for range-based problems.",
  ]),
  introduction([
    "To implement repeated operations using for and while loops.",
    "To implement a do-while loop and identify when its condition is checked.",
    "To implement number problems using counters and accumulators.",
    "To implement digit operations using division and remainder.",
    "To implement loop termination using break and continue where appropriate.",
  ], [
    "The syntax and working of for, while and do-while loops.",
    "Loop initialization, condition and update.",
    "Counters and accumulators in number problems.",
    "Nested loops and their applications.",
    "The break and continue statements.",
  ]),
  introduction([
    "To implement array input and access using indices.",
    "To implement operations to find the sum, average, minimum and maximum of an array.",
    "To implement reverse traversal, sorting and matrix transpose.",
    "To implement formatted input and output using scanf() and printf().",
    "To implement character and line input and output using standard functions.",
  ], [
    "One-dimensional and two-dimensional arrays and their indices.",
    "Array traversal, sorting and matrix operations.",
    "Formatted I/O using scanf() and printf().",
    "Format specifiers and field precision.",
    "Character and line I/O using getchar(), putchar(), fgets() and puts().",
  ]),
  introduction([
    "To implement reusable functions with appropriate return types.",
    "To implement functions with and without parameters.",
    "To implement functions with and without return values.",
    "To implement numerical operations by calling helper functions.",
    "To implement programs that pass values between main() and other functions.",
  ], [
    "Function declarations, definitions and calls.",
    "Parameters, arguments and return values.",
    "The four categories of functions based on arguments and return values.",
    "Local and global variables and their scope.",
    "Recursion and the role of a base case.",
  ]),
  introduction([
    "To implement variable access and modification using pointers.",
    "To implement array traversal using pointer arithmetic.",
    "To implement functions that modify variables through pointer parameters.",
    "To implement function calls using function pointers.",
    "To implement dynamic memory allocation and release.",
  ], [
    "Pointer declaration, the address-of operator and dereferencing.",
    "Pointers and arrays, including pointer arithmetic.",
    "Passing pointers to functions.",
    "Function pointers and their uses.",
    "Dynamic memory allocation using malloc(), calloc(), realloc() and free().",
  ]),
  introduction([
    "To implement records using structures.",
    "To implement nested structures for related data.",
    "To implement arrays of structures for multiple records.",
    "To implement record updates using structure pointers.",
    "To implement unions and enumerations for suitable data representations.",
  ], [
    "Structure declaration and member access.",
    "Nested structures and arrays of structures.",
    "Passing structures and structure pointers to functions.",
    "Union members and shared storage.",
    "Enumerations and typedef.",
  ]),
  introduction([
    "To implement text file creation and reading.",
    "To implement file writing and appending without losing existing content.",
    "To implement character-by-character file copying.",
    "To implement file processing for records and text counts.",
    "To implement binary file operations and position-based access.",
  ], [
    "File pointers and fopen() and fclose().",
    "File opening modes and their effects.",
    "Formatted and character-based file input and output.",
    "Binary files using fread() and fwrite().",
    "File positioning using fseek(), ftell() and rewind().",
  ]),
  introduction([
    "To implement basic shapes using graphics functions.",
    "To implement drawings using screen coordinates.",
    "To implement filled shapes using colours and fill styles.",
    "To implement repeated graphical patterns using loops.",
    "To implement simple diagrams and charts using lines and shapes.",
  ], [
    "Graphics initialization and closing the graphics window.",
    "Screen coordinates and drawing primitives.",
    "Line, rectangle, circle and ellipse functions.",
    "Colours and fill styles in BGI graphics.",
    "Using loops to draw patterns and charts.",
  ]),
  introduction([
    "To implement a menu-driven student record system.",
    "To implement student records using structures and arrays.",
    "To implement searching and updating records by roll number.",
    "To implement deletion and statistical calculations on records.",
    "To implement saving and loading records using files.",
  ], [
    "Requirements and menu design for a student record system.",
    "Representing student records using structures.",
    "Adding, displaying, searching, updating and deleting records.",
    "Calculating the highest and average marks.",
    "Saving and loading records using text files.",
  ]),
  introduction([
    "To implement formatted output for different data types.",
    "To implement field width and precision in formatted output.",
    "To implement input using multiple scanf() conversions.",
    "To implement input limits using field widths and scansets.",
    "To implement assignment suppression when reading input.",
  ], [
    "Formatted input and output using scanf() and printf().",
    "Format specifiers for integers, floating-point values, characters and strings.",
    "Field width, precision and alignment.",
    "Escape sequences in C strings.",
    "Scansets and assignment suppression in scanf().",
  ]),
];

export const bcaChapterIntroductions = [
  introduction([
    "To implement arithmetic expressions in C.",
    "To implement integer division and observe its result.",
    "To implement floating-point division.",
    "To implement explicit type conversion.",
    "To implement formatted output using printf().",
  ], [
    "The structure of a C program.",
    "Integer and floating-point data types.",
    "Arithmetic operators and precedence.",
    "Implicit and explicit type conversion.",
    "Integer division and floating-point division.",
  ]),
  introduction([
    "To implement input using scanf().",
    "To implement a loop to read marks.",
    "To implement range checks using conditions.",
    "To implement continue to skip invalid marks.",
    "To implement break to stop input at a sentinel value.",
  ], [
    "Formatted input and output.",
    "If-else statements and logical operators.",
    "For, while and do-while loops.",
    "The break and continue statements.",
    "Input validation and sentinel values.",
  ]),
  introduction([
    "To implement a function with parameters.",
    "To implement a function that returns a total.",
    "To implement a two-dimensional array of marks.",
    "To implement traversal of matrix rows.",
    "To implement output that pairs names with totals.",
  ], [
    "Function declarations, definitions and calls.",
    "Arguments, parameters and return values.",
    "One-dimensional and two-dimensional arrays.",
    "Passing an array to a function.",
    "Strings and character arrays.",
  ]),
  introduction([
    "To implement a student structure.",
    "To implement an array of student records.",
    "To implement named result values using enum.",
    "To implement a grading function.",
    "To implement member access and formatted output.",
  ], [
    "Structure declaration and member access.",
    "Arrays of structures.",
    "Enumerations and named constants.",
    "Passing structures to functions.",
    "The differences between structures and unions.",
  ]),
  introduction([
    "To implement memory allocation using calloc().",
    "To implement access to dynamically allocated records.",
    "To implement resizing using realloc().",
    "To implement allocation failure handling.",
    "To implement memory release using free().",
  ], [
    "Pointers and dynamic memory.",
    "Malloc and calloc allocation.",
    "Resizing memory using realloc().",
    "Handling allocation failure safely.",
    "Memory leaks and free().",
  ]),
  introduction([
    "To implement command-line argument handling.",
    "To implement file opening and closing.",
    "To implement coordinate input from a text file.",
    "To implement SVG output using printf().",
    "To implement an animated circle using the input coordinates.",
  ], [
    "Command-line arguments in main().",
    "File pointers and file opening modes.",
    "Reading formatted data from a file.",
    "Redirecting standard output to a file.",
    "Generating SVG graphics from C.",
  ]),
];

export const bcaUnits = [
  {
    number: 1,
    hours: 5,
    title: "C language and programming basics",
    topics: [
      "programming-languages",
      "basics-of-c",
      "operators-and-expressions",
    ],
    summary:
      "Follow a source file through compilation and linking. Identify tokens, variable scope and lifetime, then predict how data types, casts and precedence affect expressions.",
    lab: "Calculate a mean with integer and floating-point operands. Compile with warnings enabled and compare the two results.",
    examples: [
      [
        "When does a cast change the result?",
        "Division uses the types of its operands. In the first line the fractional part disappears before conversion. In the second, the cast changes the division itself.",
        'double a = (double)(7 / 2);\ndouble b = (double)7 / 2;\nprintf("%.1f %.1f\\n", a, b);\n// 3.0 3.5',
      ],
      [
        "Scope and lifetime",
        "Scope determines where a name is visible. Lifetime describes how long the object exists. The local name calls is visible only inside tick, but the static object keeps its value between calls.",
        "int tick(void) {\n    static int calls = 0;\n    return ++calls;\n}\n// Successive calls return 1, 2, 3 ...",
      ],
    ],
    file: "/notes/c-programming/bca-102-unit-1.pdf",
    pages: 94,
  },
  {
    number: 2,
    hours: 11,
    title: "Input, output and control structures",
    topics: ["input-output", "control-structures"],
    summary:
      "Read numbers and characters, select branches with if or switch, and trace nested loops. Compare break, continue and goto by tracking where execution resumes.",
    lab: "Read up to five marks. Skip invalid marks, stop on −1 and report how many marks passed.",
    examples: [
      [
        "Read a line within the buffer",
        "Use fgets for a line of text. It leaves space for a terminating null character. Older slides mention gets, which was removed from C11. Keyboard functions such as getch depend on the compiler.",
        'char name[40];\nif (fgets(name, sizeof name, stdin)) {\n    printf("Hello, %s", name);\n}',
      ],
      [
        "Stop or skip?",
        "break leaves the innermost loop. continue skips the remaining work in the current iteration. A failed conversion ends this loop before a stale mark can be processed.",
        'int passed = 0, mark;\nfor (int i = 0; i < 5; ++i) {\n    if (scanf("%d", &mark) != 1 || mark == -1) break;\n    if (mark < 0 || mark > 100) continue;\n    if (mark >= 40) ++passed;\n}\nprintf("%d\\n", passed);',
      ],
    ],
    file: "/notes/c-programming/bca-102-unit-2.pdf",
    pages: 46,
  },
  {
    number: 3,
    hours: 11,
    title: "Functions, arrays and strings",
    topics: ["functions", "arrays"],
    summary:
      "Write prototypes, pass arguments and trace recursion. Process vectors and matrices, pass arrays to functions and store multiple strings. Use the optional programming techniques lesson for modular design.",
    lab: "Write a function that totals each row of a marks matrix. Print the matching student name beside each total.",
    examples: [
      [
        "Recursion and argument passing",
        "Each recursive call receives its own value of n. For sum(3), the calls descend to zero, then return 0, 1, 3 and 6. C passes values. To modify a caller’s object, pass its address.",
        "unsigned sum(unsigned n) {\n    if (n == 0) return 0;\n    return n + sum(n - 1);\n}",
      ],
      [
        "Match each name to a matrix row",
        "Each name has room for seven characters and a null terminator. strlen counts bytes before that terminator. For the two rows below, the totals are 15 and 14.",
        'char names[2][8] = {"Asha", "Ram"};\nint marks[2][2] = {{7, 8}, {9, 5}};\nfor (int i = 0; i < 2; ++i) {\n    int total = marks[i][0] + marks[i][1];\n    printf("%s %d\\n", names[i], total);\n}',
      ],
      [
        "Compare and combine strings",
        "Use string.h for strlen, strcmp, strcpy and strcat. The destination needs room for the full result and the final null byte. Functions named strrev, strupr and strlwr are compiler extensions. For portable case conversion use ctype.h.",
        'char tag[16];\nstrcpy(tag, "BCA");\nstrcat(tag, "-102");\nif (strcmp(tag, "BCA-102") == 0)\n    puts("Match");',
      ],
    ],
    file: "/notes/c-programming/bca-102-unit-3.pdf",
    pages: 68,
  },
  {
    number: 4,
    hours: 5,
    title: "Structures, unions and enumerations",
    topics: ["structures"],
    summary:
      "Group related fields in a struct, work with nested records and pass records to functions. Compare shared union storage with separate struct fields. Use enum and typedef to name states and types.",
    lab: "Create two student records. Write a function that accepts a record and returns its result as an enum.",
    examples: [
      [
        "Name a set of choices",
        "An enum gives names to integer constants. typedef gives the type a convenient name. Here the compiler assigns PENDING, PASS and FAIL the values 0, 1 and 2.",
        "typedef enum { PENDING, PASS, FAIL } Result;\n\ntypedef struct {\n    int roll;\n    int mark;\n} Student;\n\nResult grade(Student s) {\n    return s.mark >= 40 ? PASS : FAIL;\n}",
      ],
      [
        "Keep track of a union’s active field",
        "A union shares storage among its members. Keep a separate tag so a function knows which member was last written. A structure stores the tag and the union together.",
        'struct Score {\n    enum { POINTS, LETTER } kind;\n    union { int points; char letter; } value;\n};\nstruct Score s = {POINTS, {.points = 82}};\nif (s.kind == POINTS)\n    printf("%d\\n", s.value.points);',
      ],
    ],
    file: "/notes/c-programming/bca-102-unit-4.pdf",
    pages: 28,
  },
  {
    number: 5,
    hours: 5,
    title: "Pointers and memory management",
    topics: ["pointers"],
    summary:
      "Trace addresses, dereference pointers and use pointer arithmetic within arrays. Allocate structures with malloc or calloc, resize with realloc and release memory with free.",
    lab: "Allocate two student records, grow the array to three records and test the cleanup path when resizing fails.",
    examples: [
      [
        "Allocate a record array",
        "calloc reserves storage for two records and sets its bytes to zero. Check the result before using it. Each increment of a Student pointer advances by one entire record.",
        "typedef struct { int roll; } Student;\nStudent *rows = calloc(2, sizeof *rows);\nif (!rows) return 1;\nrows[0].roll = 101;\n(rows + 1)->roll = 102;",
      ],
      [
        "Resize without losing the old allocation",
        "Continue from the previous example. If realloc fails for a nonzero size, the original block remains valid. On success, use the returned pointer and discard any old aliases. Losing the last pointer leaks memory. Using a pointer after free accesses an expired object.",
        "Student *tmp = realloc(rows, 3 * sizeof *rows);\nif (!tmp) {\n    free(rows);\n    return 1;\n}\nrows = tmp;\nrows[2].roll = 103;\nfree(rows);\nrows = NULL;",
      ],
    ],
    file: "/notes/c-programming/bca-102-unit-5.pdf",
    pages: 31,
  },
  {
    number: 6,
    hours: 11,
    title: "Files, command-line arguments and graphics",
    topics: ["file-handling", "graphics"],
    summary:
      "Read and write text and binary data, check errors and reposition a file cursor. Pass filenames to main. Draw shapes, apply colour and animate a moving object.",
    lab: "Pass a filename on the command line, read coordinates from the file and animate a shape between two positions.",
    examples: [
      [
        "Open the file named on the command line",
        "Run ./show marks.txt. argc counts the program name and its arguments. Check it before accessing argv[1]. Keep the result of fgetc in an int so EOF remains distinguishable from data.",
        '#include <stdio.h>\nint main(int argc, char **argv) {\n    if (argc != 2) return 1;\n    FILE *fp = fopen(argv[1], "r");\n    if (!fp) { perror(argv[1]); return 1; }\n    int ch;\n    while ((ch = fgetc(fp)) != EOF) putchar(ch);\n    int bad = ferror(fp);\n    return fclose(fp) != 0 || bad;\n}',
      ],
      [
        "Read a binary record",
        "Use rb or wb for binary data. fread and fwrite return the number of complete items transferred. fseek moves the cursor, ftell reports its position and rewind returns to the start. This example reads the second fixed-size record from a file with the same local integer format.",
        "// fp is an open binary file. Caller closes it.\nint second(FILE *fp, int *record) {\n    if (fseek(fp, (long)sizeof *record, SEEK_SET))\n        return 0;\n    return fread(record, sizeof *record, 1, fp) == 1;\n}",
      ],
      [
        "Build a moving scene",
        "In graphics.h environments, use points and lines to construct polygons. Try rectangles, circles, ellipses and arcs. Change the outline, fill and text style separately. This BGI-style example assumes an initialized graphics window.",
        'for (int x = 30; x <= 300; x += 5) {\n    cleardevice();\n    setcolor(WHITE);\n    setfillstyle(SOLID_FILL, BLUE);\n    fillellipse(x, 80, 20, 20);\n    outtextxy(20, 120, "Moving ball");\n    delay(40);\n}',
      ],
    ],
    file: "/notes/c-programming/bca-102-unit-6.pdf",
    pages: 24,
  },
];
export const practiceCode: Record<
  string,
  { code: string; input?: string; output: string }
> = {
  "programming-languages": {
    code: '#include <stdio.h>\n\nint twice(int x);  // Declaration only\n\nint main(void) {\n    printf("%d\\n", twice(4));\n    return 0;\n}\n\n// Uncomment to fix the link error\n// int twice(int x) { return 2 * x; }',
    output: "Linker error for twice. After the fix, 8.",
  },
  "programming-techniques": {
    code: "#include <stdio.h>\n\nint read_mark(void) {\n    int mark;\n    return scanf(\"%d\", &mark) == 1 ? mark : -1;\n}\n\nchar grade(int mark) {\n    return mark >= 40 ? 'P' : 'F';\n}\n\nint main(void) {\n    int mark = read_mark();\n    if (mark < 0 || mark > 100) return 1;\n    printf(\"Grade = %c\\n\", grade(mark));\n    return 0;\n}",
    output: "Grade = P",
    input: "40",
  },
  "basics-of-c": {
    code: '#include <stdio.h>\n\nint main(void) {\n    double average = 7 / 2;\n    printf("%.1f\\n", average);\n    printf("%.1f\\n", 7.0 / 2);\n    return 0;\n}',
    output: "3.0\n3.5",
  },
  "operators-and-expressions": {
    code: '#include <stdio.h>\n\nint main(void) {\n    printf("%d\\n", 2 + 3 * 4);\n    printf("%d\\n", (2 + 3) * 4);\n    return 0;\n}',
    output: "14\n20",
  },
  "input-output": {
    code: '#include <stdio.h>\n\nint main(void) {\n    int age;\n    int count = scanf("%d", &age);\n    printf("Items read = %d\\n", count);\n    if (count == 1) printf("Age = %d\\n", age);\n    return 0;\n}',
    output: "Items read = 0",
    input: "hello",
  },
  "control-structures": {
    code: '#include <stdio.h>\n\nint main(void) {\n    int count = 0;\n    while (count > 0) {\n        puts("while");\n        --count;\n    }\n    do {\n        puts("do-while");\n        --count;\n    } while (count > 0);\n    printf("count = %d\\n", count);\n    return 0;\n}',
    output: "do-while\ncount = -1",
  },
  arrays: {
    code: '#include <stdio.h>\n\nint main(void) {\n    int arr[5] = {5, 4, 3, 2, 1};\n    int sum = 0;\n    for (int i = 0; i < 5; ++i) {\n        sum += arr[i];\n    }\n    printf("%d\\n", sum);\n    return 0;\n}',
    output: "15",
  },
  functions: {
    code: '#include <stdio.h>\n\nint square(int n) {\n    return n * n;\n}\n\nint main(void) {\n    int x = 4;\n    int result = square(x);\n    printf("x = %d, square = %d\\n", x, result);\n    return 0;\n}',
    output: "x = 4, square = 16",
  },
  pointers: {
    code: '#include <stdio.h>\n\nint main(void) {\n    int x = 4;\n    int *p = &x;\n    *p += 3;\n    printf("x = %d, *p = %d\\n", x, *p);\n    return 0;\n}',
    output: "x = 7, *p = 7",
  },
  structures: {
    code: '#include <stdio.h>\n\nint main(void) {\n    struct Student { int marks; };\n    struct Student students[] = {{70}, {81}, {95}};\n    printf("%d\\n", students[2].marks);\n    return 0;\n}',
    output: "95",
  },
  "file-handling": {
    code: '#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen("marks.txt", "a");\n    if (!fp) {\n        perror("marks.txt");\n        return 1;\n    }\n    int written = fprintf(fp, "95\\n");\n    if (fclose(fp) != 0 || written < 0) return 1;\n    puts("Mark saved");\n    return 0;\n}',
    output: "Mark saved",
  },
  graphics: {
    code: '#include <stdio.h>\n\nint main(void) {\n    int x = 30, y = 40;\n    x += 10;\n    y -= 5;\n    printf("(%d, %d)\\n", x, y);\n    return 0;\n}',
    output: "(40, 35)",
  },
};

export const labs = [
  {
    code: '#include <stdio.h>\n\nint main(void) {\n    int a = 7, b = 4;\n    printf("Integer mean = %d\\n", (a + b) / 2);\n    printf("Real mean = %.1f\\n", (a + b) / 2.0);\n    return 0;\n}',
    output: "Integer mean = 5\nReal mean = 5.5",
  },
  {
    code: '#include <stdio.h>\n\nint main(void) {\n    int passed = 0, mark;\n    for (int i = 0; i < 5; ++i) {\n        if (scanf("%d", &mark) != 1 || mark == -1) break;\n        if (mark < 0 || mark > 100) continue;\n        if (mark >= 40) ++passed;\n    }\n    printf("Passed = %d\\n", passed);\n    return 0;\n}',
    output: "Passed = 2",
    input: "55 105 40 -1 60",
  },
  {
    code: '#include <stdio.h>\n\nint total(const int row[2]) {\n    return row[0] + row[1];\n}\n\nint main(void) {\n    char names[2][8] = {"Asha", "Ram"};\n    int marks[2][2] = {{7, 8}, {9, 5}};\n    for (int i = 0; i < 2; ++i) {\n        printf("%s %d\\n", names[i], total(marks[i]));\n    }\n    return 0;\n}',
    output: "Asha 15\nRam 14",
  },
  {
    code: '#include <stdio.h>\n\ntypedef enum { FAIL, PASS } Result;\ntypedef struct { int roll, mark; } Student;\n\nResult grade(Student s) {\n    return s.mark >= 40 ? PASS : FAIL;\n}\n\nint main(void) {\n    Student class[2] = {{1, 39}, {2, 40}};\n    for (int i = 0; i < 2; ++i) {\n        printf("%d %s\\n", class[i].roll,\n               grade(class[i]) == PASS ? "Pass" : "Fail");\n    }\n    return 0;\n}',
    output: "1 Fail\n2 Pass",
  },
  {
    code: '#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { int roll; } Student;\n\nint main(void) {\n    Student *rows = calloc(2, sizeof *rows);\n    if (!rows) return 1;\n    rows[0].roll = 101;\n    rows[1].roll = 102;\n\n    // Change 0 to 1 to simulate allocation failure.\n    int simulate_failure = 0;\n    Student *tmp = simulate_failure ? NULL :\n        realloc(rows, 3 * sizeof *rows);\n    if (!tmp) {\n        free(rows);\n        puts("Resize failed");\n        return 1;\n    }\n    rows = tmp;\n    rows[2].roll = 103;\n    printf("Third roll = %d\\n", rows[2].roll);\n    free(rows);\n    return 0;\n}',
    output: "Third roll = 103",
  },
  {
    code: "#include <stdio.h>\n\nint main(int argc, char **argv) {\n    if (argc != 2) return 1;\n    FILE *fp = fopen(argv[1], \"r\");\n    if (!fp) return 1;\n    int start, end;\n    int count = fscanf(fp, \"%d %d\", &start, &end);\n    fclose(fp);\n    if (count != 2) return 1;\n\n    puts(\"<svg xmlns='http://www.w3.org/2000/svg' \"\n         \"viewBox='0 0 320 100'>\");\n    puts(\"<circle cy='50' r='12' fill='royalblue'>\");\n    printf(\"<animate attributeName='cx' from='%d' \"\n           \"to='%d' dur='2s' fill='freeze'/>\\n\",\n           start, end);\n    puts(\"</circle></svg>\");\n    return 0;\n}",
    output:
      "Open ball.svg in a browser. The blue circle moves from x = 30 to x = 280 in two seconds.",
  },
];

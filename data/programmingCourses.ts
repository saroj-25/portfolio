export const courses = [
  {
    slug: "c-programming",
    name: "C Programming",
    title: "C Programming Notes — TU BCA 1st Semester (BCA-102)",
    description:
      "Study all six units of the 2025 TU BCA-102 syllabus with lecture PDFs, C code examples, practice questions and lab exercises.",
    guide:
      "The 2025 TU BCA syllabus allocates 48 theory hours and 48 practical hours. Compile the practice programs with a C11 compiler. For older graphics.h examples, use a compatible graphics library. CSIT students can use the topic links for shared material.",
    refs: [
      [
        "TU BCA 2025 · BCA-102 syllabus, pages 14–19",
        "https://portal.tu.edu.np/downloads/2025_12_02_14_12_19.pdf#page=14",
      ],
      [
        "GeeksforGeeks · C tutorial",
        "https://www.geeksforgeeks.org/c/getting-started-with-c/",
      ],
      ["Programiz · Learn C", "https://www.programiz.com/c-programming"],
      [
        "TU CSIT · C Programming",
        "https://cdcsit.edu.np/wp-content/uploads/2023/05/B.Sc_.-CSIT-Syllabus-Grading_2079.pdf#page=11",
      ],
      [
        "FWU · C Programming",
        "https://cdc.fwu.edu.np/assets/uploads/curriculum/syllabus-1665988864-gsms.pdf#page=27",
      ],
      [
        "TU · BCA syllabi by batch",
        "https://fohss.tu.edu.np/downloads?category=352",
      ],
    ],
    units: [
      {
        slug: "programming-languages",
        title: "Programming languages",
        summary:
          "A compiler translates source files into object code. A linker combines those objects with the libraries a program needs. This distinction helps locate a build failure.",
        question:
          "A function is declared and called, but its definition is missing from the build. Which stage typically reports the error?",
        answer:
          "The linker cannot resolve the function name. Compile its definition and include the object file in the link step.",
        pages: 32,
        file: "/notes/c-programming/unit-1-programming-languages.pdf",
      },
      {
        slug: "programming-techniques",
        title: "Programming techniques",
        summary:
          "Top-down design splits a large task into smaller responsibilities. Bottom-up design starts with reusable operations and combines them into a program.",
        question:
          "How would you split a marksheet program so that the grading rules can change independently?",
        answer:
          "Read marks, calculate grades and display results in separate functions. Test the grading function with marks just above and below each threshold.",
        pages: 14,
        file: "/notes/c-programming/unit-2-programming-techniques.pdf",
      },
      {
        slug: "basics-of-c",
        title: "Basics of C",
        summary:
          "A variable has a type, a name and a lifetime. Choosing a numeric type determines whether a calculation keeps a fractional part.",
        question: "Why does double average = 7 / 2 give 3.0?",
        answer:
          "Both operands are integers, so division discards the fraction before assignment. Use 7.0 / 2 for 3.5.",
        pages: 31,
        file: "/notes/c-programming/unit-3-basics-of-c.pdf",
      },
      {
        slug: "operators-and-expressions",
        title: "Operators and expressions",
        summary:
          "Precedence groups operators in an expression. Parentheses can change those groups and make the intended calculation clear.",
        question:
          "Compare 2 + 3 * 4 with (2 + 3) * 4. Which operation happens first in each expression?",
        answer:
          "Multiplication binds more tightly, giving 14. Parentheses group the addition in the second expression, giving 20.",
        pages: 37,
        file: "/notes/c-programming/unit-4-operators-and-expressions.pdf",
      },
      {
        slug: "input-output",
        title: "Input and output",
        summary:
          "printf formats values for display. scanf needs a destination of the correct type and returns the number of successful assignments. Check that result before using the input.",
        question: 'What happens if scanf("%d", &age) reads the word hello?',
        answer:
          "The conversion fails and returns zero. Do not use age as a new value. Read and handle the invalid input before trying again.",
        pages: 16,
        file: "/notes/c-programming/unit-5-input-output.pdf",
      },
      {
        slug: "control-structures",
        title: "Control structures",
        summary:
          "Use if and switch to choose a branch. A while loop tests before entering the body. A do-while loop tests after its first pass.",
        question:
          "A loop starts with count equal to zero and repeats while count is positive. How often does each version run if the body decrements count?",
        answer:
          "The while body never runs. The do-while body runs once, changes count to −1 and then stops.",
        pages: 33,
        file: "/notes/c-programming/unit-6-control-structures.pdf",
      },
      {
        slug: "arrays",
        title: "Arrays in C",
        summary:
          "An array stores elements of the same type in consecutive positions. With five elements, the valid indices are 0 through 4. A running total remembers the sum of the elements already visited.",
        question:
          "What does the program print? Why must the condition use i < 5?",
        answer:
          "The totals are 5, 9, 12, 14 and 15. Index 5 is outside this array. Reading it would give undefined behaviour.",
        pages: 42,
        file: "/notes/c-programming/unit-7-arrays.pdf",
      },
      {
        slug: "functions",
        title: "User-defined functions",
        summary:
          "A prototype describes the function name, return type and parameters. C passes argument values into local parameters, so changing a parameter does not change the caller’s variable.",
        question:
          "If square receives 4 and returns 16, what happens to the original variable?",
        answer:
          "It still contains 4 unless the caller stores the result back into it. A return value and an assignment are separate operations.",
        pages: 28,
        file: "/notes/c-programming/unit-8-functions.pdf",
      },
      {
        slug: "pointers",
        title: "Pointers in C",
        summary:
          "The address operator & obtains an object’s address. Applying * to a valid pointer accesses the object at that address. Multiple pointers can refer to one variable.",
        question:
          "Given int x = 4 and int *p = &x, what changes after *p += 3?",
        answer:
          "The statement writes to x through p. The value of x becomes 7 and p still points at x.",
        pages: 31,
        file: "/notes/c-programming/unit-9-pointers.pdf",
      },
      {
        slug: "structures",
        title: "Structures in C",
        summary:
          "A structure groups related fields of different types into one record. An array of structures can hold many records with the same layout.",
        question:
          "How would you access the marks field of the third record in a students array?",
        answer:
          "Use students[2].marks. The array index selects one record and the dot selects its field.",
        pages: 28,
        file: "/notes/c-programming/unit-10-structures.pdf",
      },
      {
        slug: "file-handling",
        title: "Data file handling",
        summary:
          "A file stream connects the program to stored data. Check the result of fopen, process only successful reads and close the stream when finished.",
        question:
          "Which mode should you choose to add a new result to the end of an existing text file?",
        answer:
          'Use append mode "a". Opening an existing file with "w" would truncate it. Check for a null stream before writing.',
        pages: 18,
        file: "/notes/c-programming/unit-11-file-handling.pdf",
      },
      {
        slug: "graphics",
        title: "Introduction to graphics",
        summary:
          "Graphics libraries provide drawing functions for lines, circles and other shapes. In a screen coordinate system with the origin at the top left, y increases downwards. Check library support before compiling older graphics examples.",
        question:
          "How do you move a point at (30, 40) ten pixels right and five pixels up?",
        answer:
          "Increase x by 10 and decrease y by 5. The new position is (40, 35).",
        pages: 8,
        file: "/notes/c-programming/unit-12-graphics.pdf",
      },
    ],
  },
  {
    slug: "advanced-java",
    name: "Advanced Java",
    title: "Advanced Java Notes for BCA 6th Semester (CACS354)",
    description:
      "Study Swing, JDBC, JavaBeans, servlets, JSP and RMI with five unit PDFs, a BCA course outline and classroom questions.",
    guide:
      "These units follow the supplied BCA sixth-semester CACS354 outline. Check whether your lab uses javax.servlet or jakarta.servlet before importing examples. The package names depend on the server version.",
    refs: [
      ["Oracle · Java tutorials", "https://docs.oracle.com/javase/tutorial/"],
      ["Oracle · JDBC", "https://docs.oracle.com/javase/tutorial/jdbc/"],
      ["Oracle · RMI", "https://docs.oracle.com/javase/tutorial/rmi/"],
      [
        "GeeksforGeeks · JDBC connections",
        "https://www.geeksforgeeks.org/java/establishing-jdbc-connection-in-java/",
      ],
      [
        "TU · BCA syllabi by batch",
        "https://fohss.tu.edu.np/downloads?category=352",
      ],
    ],
    units: [
      {
        slug: "gui-programming",
        title: "GUI programming with Swing",
        summary:
          "A Swing interface combines containers, layout managers and components. Event listeners respond to actions such as a button click. Keep long tasks off the event dispatch thread so the window can repaint.",
        question:
          "A Save button freezes the whole window during a database operation. What should change?",
        answer:
          "Use a background worker for database access. Update the status label on the event dispatch thread when the work completes.",
        pages: 51,
        file: "/notes/advanced-java/unit-1-gui-programming.pdf",
      },
      {
        slug: "jdbc",
        title: "Database programming with JDBC",
        summary:
          "A JDBC connection creates statements that send SQL to a database. Bind values to a PreparedStatement, execute the query and move the ResultSet cursor before reading a row.",
        question:
          "A query returns exactly one row. Can you read the first column immediately after executeQuery()?",
        answer:
          "Call next() first. The cursor begins before the first row. Check its boolean result and use try-with-resources to close JDBC resources.",
        pages: 28,
        file: "/notes/advanced-java/unit-2-jdbc.pdf",
      },
      {
        slug: "javabeans",
        title: "JavaBeans",
        summary:
          "JavaBeans expose properties through naming conventions that introspection tools can discover. A bound property sends change events to registered listeners when its value changes.",
        question:
          "Which methods let a tool discover a readable and writable String property called name?",
        answer:
          "Use public String getName() and public void setName(String name). The paired methods expose the property even if the backing field is private.",
        pages: 23,
        file: "/notes/advanced-java/unit-3-javabeans.pdf",
      },
      {
        slug: "servlets-jsp",
        title: "Servlets and JSP",
        summary:
          "A servlet handles HTTP requests and can pass data to a JSP for display. Request attributes last for one request, whereas session attributes can be reused across requests from the same session.",
        question:
          "A servlet sets a request attribute for a results page. Should it forward or redirect to keep that attribute available?",
        answer:
          "Forward to the JSP using the same request. A redirect makes the browser start a new request, which does not inherit the old request attributes.",
        pages: 38,
        file: "/notes/advanced-java/unit-4-servlets-jsp.pdf",
      },
      {
        slug: "rmi",
        title: "Remote Method Invocation (RMI)",
        summary:
          "In Java RMI the client looks up a remote object in a registry and calls it through a remote interface. A stub handles the transfer of arguments and results between processes.",
        question:
          "Why can a remote method call fail even when the method itself is correct?",
        answer:
          "The network or the remote process can fail. A client should handle RemoteException and consider whether repeating the operation could duplicate a change.",
        pages: 25,
        file: "/notes/advanced-java/unit-5-rmi.pdf",
      },
    ],
  },
  {
    slug: "data-structures-and-algorithms",
    name: "Data Structures and Algorithms",
    title: "DSA Notes for BCA, TU CSIT and FWU CSIT",
    description:
      "Study data structures and algorithms with 11 unit PDFs covering stacks, queues, lists, recursion, trees, sorting, searching and graphs.",
    guide:
      "For TU CSIT third semester (CSC211) and Far Western University (FWU) CSIT second semester (CSIT.121), match topics to your syllabus. Use Units 2–5 for linear structures, 7 and 10 for trees and graphs, and 8–9 for sorting and searching.",
    refs: [
      [
        "GeeksforGeeks · DSA tutorial",
        "https://www.geeksforgeeks.org/dsa/introduction-to-dsa/",
      ],
      ["Virginia Tech · OpenDSA", "https://opendsa-server.cs.vt.edu/home/"],
      [
        "TU CSIT · Data structures",
        "https://cdcsit.edu.np/wp-content/uploads/2023/05/B.Sc_.-CSIT-Syllabus-Grading_2079.pdf#page=31",
      ],
      [
        "FWU CSIT · Data structures",
        "https://cdc.fwu.edu.np/assets/uploads/curriculum/syllabus-1665988864-gsms.pdf#page=35",
      ],
      [
        "TU · BCA syllabi by batch",
        "https://fohss.tu.edu.np/downloads?category=352",
      ],
    ],
    units: [
      {
        slug: "introduction",
        title: "Data structures and abstract data types",
        summary:
          "An abstract data type specifies operations and their behaviour. A data structure implements those operations using a particular memory layout.",
        question:
          "Can an array and a linked list both implement the same stack?",
        answer:
          "Yes. Both can put and remove elements at one end. Their storage and resizing costs differ, but the last-in, first-out rule stays the same.",
        pages: 21,
        file: "/notes/data-structures-and-algorithms/unit-1-introduction.pdf",
      },
      {
        slug: "stacks",
        title: "Stacks and expression evaluation",
        summary:
          "A stack removes the most recently pushed item first. In postfix evaluation, push operands and use an operator to combine the top two values.",
        question:
          "Evaluate the postfix expression 8 3 − 2 ×. Which value is removed first at subtraction?",
        answer:
          "Pop 3 as the right operand and 8 as the left. Push 5, then multiply it by 2 to obtain 10.",
        pages: 31,
        file: "/notes/data-structures-and-algorithms/unit-2-stacks.pdf",
      },
      {
        slug: "queues",
        title: "Linear and circular queues",
        summary:
          "A queue serves the earliest arrival first. A circular queue reuses array positions by wrapping indices back to zero.",
        question:
          "A five-slot queue has its next insertion at index 4. Where does the insertion index move after a successful enqueue?",
        answer:
          "It moves to (4 + 1) mod 5 = 0. A separate count can distinguish a full queue from an empty one.",
        pages: 29,
        file: "/notes/data-structures-and-algorithms/unit-3-queues.pdf",
      },
      {
        slug: "lists",
        title: "Lists and array implementations",
        summary:
          "An ordered list assigns each element a position. In an array implementation, inserting near the front requires shifting later elements to make room.",
        question:
          "Insert 7 at index 1 in [2, 4, 6, 8]. How many existing elements move?",
        answer:
          "Move 8, 6 and 4 one slot right, starting at the end. The result is [2, 7, 4, 6, 8].",
        pages: 24,
        file: "/notes/data-structures-and-algorithms/unit-4-lists.pdf",
      },
      {
        slug: "linked-lists",
        title: "Linked lists",
        summary:
          "Each node in a singly linked list stores a value and a link to its successor. Changing links can insert an element without shifting the rest of the list.",
        question:
          "How do you insert X between A and B without losing the rest of the chain?",
        answer:
          "First set X.next to A.next, preserving B. Then point A.next to X. The chain now runs A → X → B.",
        pages: 66,
        file: "/notes/data-structures-and-algorithms/unit-5-linked-lists.pdf",
      },
      {
        slug: "recursion",
        title: "Recursion",
        summary:
          "A recursive function solves a smaller instance of the same problem. A base case gives a direct result, and each call must move closer to that case.",
        question:
          "Trace factorial(4) with factorial(0) = 1. How many calls are made including the base case?",
        answer:
          "There are five calls, for 4, 3, 2, 1 and 0. Returning through the calls produces 1, 1, 2, 6 and 24.",
        pages: 21,
        file: "/notes/data-structures-and-algorithms/unit-6-recursion.pdf",
      },
      {
        slug: "trees",
        title: "Trees and binary search trees",
        summary:
          "A binary search tree keeps smaller keys on the left and larger keys on the right for distinct values. Inorder traversal visits the left subtree, root and right subtree.",
        question:
          "Insert 8, 3, 10, 1 and 6 in that order. What is the inorder traversal?",
        answer:
          "The left subtree gives 1, 3, 6. Visit 8 next, followed by 10. The complete sequence is sorted.",
        pages: 96,
        file: "/notes/data-structures-and-algorithms/unit-7-trees.pdf",
      },
      {
        slug: "sorting",
        title: "Sorting algorithms",
        summary:
          "Insertion sort extends a sorted prefix one element at a time. Selection sort finds the smallest remaining element and places it at the next open position.",
        question:
          "Compare the first pass of insertion and selection sort on [5, 3, 1, 4].",
        answer:
          "Insertion moves 3 before 5, producing [3, 5, 1, 4]. Selection swaps 1 with 5, producing [1, 3, 5, 4].",
        pages: 64,
        file: "/notes/data-structures-and-algorithms/unit-8-sorting.pdf",
      },
      {
        slug: "searching",
        title: "Linear and binary search",
        summary:
          "Linear search checks elements in sequence. Binary search uses sorted order to discard part of the remaining interval after each comparison.",
        question:
          "Find 12 in [2, 5, 8, 12, 16] using a lower middle index and inclusive bounds. Which values are compared?",
        answer:
          "The first middle value is 8. Keep indices 3 and 4. The next middle value is 12, so the search ends after two comparisons.",
        pages: 41,
        file: "/notes/data-structures-and-algorithms/unit-9-searching.pdf",
      },
      {
        slug: "graphs",
        title: "Graphs and traversal",
        summary:
          "A graph represents vertices and their connections. Breadth-first search uses a queue to explore layers. Depth-first search follows a branch before returning to a choice point.",
        question:
          "A connects to B and C. B connects to D. Starting from A and choosing alphabetically, how do BFS and DFS differ?",
        answer:
          "BFS visits A, B, C, D. DFS visits A, B, D, C because it explores the branch through B before returning to C.",
        pages: 54,
        file: "/notes/data-structures-and-algorithms/unit-10-graphs.pdf",
      },
      {
        slug: "algorithms",
        title: "Algorithm design techniques",
        summary:
          "Divide and conquer splits a problem into smaller instances, solves them and combines their results. Independent subproblems may run in parallel when resources allow.",
        question:
          "Which parts of merge sort can be done independently, and when must the results come together?",
        answer:
          "The two halves can be sorted independently. The merge step needs both sorted halves to produce the final ordered sequence.",
        pages: 16,
        file: "/notes/data-structures-and-algorithms/unit-11-algorithms.pdf",
      },
    ],
  },
];

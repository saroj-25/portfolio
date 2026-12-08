export const DAA_NOTES_PATH = "/notes/design-and-analysis-of-algorithms";
export const daaNotes = [
  {
    "slug": "foundations",
    "unit": 1,
    "title": "Foundations of Algorithm Analysis",
    "pages": 11,
    "size": "1.06 MB",
    "file": "/notes/daa/unit-1-foundations.pdf",
    "description": "Learn the foundations of DAA: algorithm properties, complexity, asymptotic notation, and recurrence relations.",
    "topics": [
      "Algorithm properties and RAM model",
      "Time and space complexity",
      "Big-O, Big-Omega, and Big-Theta",
      "Recurrences and aggregate analysis"
    ],
    "sections": [
      {
        "title": "Measure growth, not just running time",
        "text": "Algorithm analysis relates resource use to input size. State the computation model and distinguish best, worst, and average cases. Asymptotic bounds describe growth rates; they are not measurements in seconds."
      },
      {
        "title": "Reason about recursive algorithms",
        "text": "Write a recurrence from the work performed at each call and the sizes of its subproblems. Use substitution, recursion trees, or the Master theorem when its conditions apply."
      }
    ],
    "exercise": "Compare a linear loop with two nested loops. State the input size, count the dominant operations, and justify the bounds."
  },
  {
    "slug": "iterative-algorithms",
    "unit": 2,
    "title": "Iterative Algorithms",
    "pages": 7,
    "size": "1.04 MB",
    "file": "/notes/daa/unit-2-iterative-algorithms.pdf",
    "description": "Study iterative algorithms for GCD, Fibonacci, searching, and sorting with time and space analysis.",
    "topics": [
      "Euclidean GCD",
      "Fibonacci numbers",
      "Sequential search",
      "Bubble, selection, and insertion sort"
    ],
    "sections": [
      {
        "title": "Trace the loop",
        "text": "Identify the loop invariant, stopping condition, and progress toward termination. Trace small inputs before counting operations; a loop that repeatedly reduces its input need not run a linear number of times."
      },
      {
        "title": "Analyse time and memory separately",
        "text": "Euclid’s remainder algorithm uses logarithmically many iterations in the smaller positive operand. With fixed-size integers its auxiliary storage is constant. Iterative Fibonacci also uses constant auxiliary storage when only the last two values are retained."
      }
    ],
    "exercise": "Trace Euclid’s algorithm for 24 and 9, then analyse insertion sort on an already sorted array."
  },
  {
    "slug": "divide-and-conquer",
    "unit": 3,
    "title": "Divide and Conquer Algorithms",
    "pages": 18,
    "size": "1.84 MB",
    "file": "/notes/daa/unit-3-divide-and-conquer.pdf",
    "description": "Explore divide and conquer, binary search, merge sort, quicksort, heap sort, and selection algorithms.",
    "topics": [
      "Binary search and min-max",
      "Merge sort and quicksort",
      "Heap sort",
      "Order statistics"
    ],
    "sections": [
      {
        "title": "Divide, solve, combine",
        "text": "Divide and conquer splits a problem into smaller instances, solves them, and combines the results. A base case stops recursion. The cost of splitting and combining is part of the recurrence, not an optional detail."
      },
      {
        "title": "Compare sorting strategies",
        "text": "Merge sort splits and merges, while quicksort partitions around a pivot. Their time and memory behaviour differ. Heap sort and order statistics are also covered in this unit; compare each algorithm on its own assumptions rather than treating all as the same strategy."
      }
    ],
    "exercise": "Write and solve the recurrence for merge sort. Explain how a poor sequence of pivots affects quicksort."
  },
  {
    "slug": "greedy-algorithms",
    "unit": 4,
    "title": "Greedy Algorithms",
    "pages": 16,
    "size": "1.97 MB",
    "file": "/notes/daa/unit-4-greedy-algorithms.pdf",
    "description": "Learn greedy design through knapsack, scheduling, spanning trees, shortest paths, and Huffman coding.",
    "topics": [
      "Greedy choice and optimal substructure",
      "Fractional knapsack",
      "Job sequencing",
      "Prim and Kruskal minimum spanning trees",
      "Dijkstra shortest paths",
      "Huffman coding"
    ],
    "sections": [
      {
        "title": "Prove the local choice is safe",
        "text": "A greedy algorithm commits to a locally attractive choice. Correctness needs an argument that this choice can lead to an optimal solution. Exchange arguments and cut properties are useful ways to justify particular greedy methods."
      },
      {
        "title": "Check the problem’s constraints",
        "text": "Fractional knapsack allows items to be split, unlike 0–1 knapsack. Dijkstra’s standard algorithm assumes nonnegative edge weights. Minimum spanning trees minimise total tree weight, not distances from a selected source."
      }
    ],
    "exercise": "Give an example where choosing by value-to-weight ratio solves fractional knapsack but fails for 0–1 knapsack."
  },
  {
    "slug": "dynamic-programming",
    "unit": 5,
    "title": "Dynamic Programming",
    "pages": 21,
    "size": "1.20 MB",
    "file": "/notes/daa/unit-5-dynamic-programming.pdf",
    "description": "Study dynamic programming with matrix chains, edit distance, knapsack, and shortest-path examples.",
    "topics": [
      "Overlapping subproblems and optimal substructure",
      "Memoization and tabulation",
      "Matrix-chain multiplication",
      "Edit distance and 0–1 knapsack",
      "Floyd–Warshall and travelling salesman"
    ],
    "sections": [
      {
        "title": "Define the state before writing code",
        "text": "A dynamic programming state records the information needed to describe a subproblem. Write the recurrence, base cases, and dependencies before deciding the order in which to evaluate states."
      },
      {
        "title": "Reuse solved subproblems",
        "text": "Top-down memoization and bottom-up tabulation both avoid repeatedly solving the same states. Compare the number of states, transitions per state, and storage requirements. A good recurrence must preserve the constraints of the original problem."
      }
    ],
    "exercise": "Define a state and recurrence for 0–1 knapsack. Explain why reusing an item would change the problem."
  },
  {
    "slug": "backtracking",
    "unit": 6,
    "title": "Backtracking",
    "pages": 12,
    "size": "1.01 MB",
    "file": "/notes/daa/unit-6-backtracking.pdf",
    "description": "Learn backtracking through subset sum, knapsack, and N-Queens with systematic search and pruning.",
    "topics": [
      "Recursive search and pruning",
      "Subset sum",
      "0–1 knapsack",
      "N-Queens"
    ],
    "sections": [
      {
        "title": "Build and undo partial solutions",
        "text": "Backtracking extends a candidate one decision at a time. If a partial assignment violates a constraint or cannot yield a valid completion, the algorithm returns to an earlier decision and explores an alternative."
      },
      {
        "title": "Prune without losing valid solutions",
        "text": "A pruning rule must be justified by the problem’s constraints. Backtracking can still explore exponentially many candidates in the worst case, even when pruning is effective on particular inputs."
      }
    ],
    "exercise": "Trace the first few branches of 4-Queens. Explain how row, column, and diagonal constraints prune the search."
  },
  {
    "slug": "number-theoretic-algorithms",
    "unit": 7,
    "title": "Number-Theoretic Algorithms",
    "pages": 9,
    "size": "0.68 MB",
    "file": "/notes/daa/unit-7-number-theoretic-algorithms.pdf",
    "description": "Study number-theoretic algorithms, GCD, modular equations, and primality, with supplementary worked examples.",
    "topics": [
      "Divisibility and prime numbers",
      "Euclid and extended Euclid",
      "Modular linear equations",
      "Chinese remainder theorem",
      "Primality testing"
    ],
    "sections": [
      {
        "title": "Use GCD to solve congruences",
        "text": "Extended Euclid finds coefficients x and y such that ax + by = gcd(a,b). For ax congruent to b modulo n, a solution exists exactly when gcd(a,n) divides b. A modular inverse of a modulo n exists when the GCD is 1."
      },
      {
        "title": "State the number-theory assumptions",
        "text": "The standard Chinese remainder construction assumes pairwise coprime moduli. Primality tests have specific guarantees and assumptions; distinguish a probable-prime result from a proof of primality."
      }
    ],
    "exercise": "Use extended Euclid to find the inverse of 7 modulo 26. Check the answer by multiplication modulo 26."
  },
  {
    "slug": "np-completeness",
    "unit": 8,
    "title": "NP-Completeness",
    "pages": 9,
    "size": "0.58 MB",
    "file": "/notes/daa/unit-8-np-completeness.pdf",
    "description": "Understand P, NP, reductions, NP-completeness, and approximation algorithms for DAA revision.",
    "topics": [
      "P and NP",
      "NP-hard and NP-complete",
      "Polynomial-time reductions",
      "SAT, vertex cover, and subset sum",
      "Approximation algorithms"
    ],
    "sections": [
      {
        "title": "Separate solving from verification",
        "text": "P contains decision problems solvable in polynomial time. NP contains decision problems with certificates verifiable in polynomial time. P is contained in NP, but whether P equals NP remains unresolved; NP does not mean non-polynomial."
      },
      {
        "title": "Use reductions in the correct direction",
        "text": "To establish NP-completeness, show membership in NP and reduce a known NP-complete problem to the candidate problem in polynomial time. Approximation algorithms address optimisation problems by trading exact optimality for a provable quality guarantee."
      }
    ],
    "exercise": "Explain why verifying a proposed vertex cover is efficient. Outline the two obligations in an NP-completeness proof."
  }
];

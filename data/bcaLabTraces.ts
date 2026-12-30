// Traces correspond to the six BCA-102 chapter lab examples.
export const bcaLabTraces = [
  ["Set a = 7 and b = 4.", "Add to get 11.", "Integer division 11 / 2 gives 5.", "Floating-point division 11 / 2.0 gives 5.5."],
  ["Read 55 and count one pass.", "Read 105 and skip it because it is outside 0–100.", "Read 40 and count a second pass.", "Read -1 and stop the loop. Print Passed = 2."],
  ["Store names Asha and Ram with rows {7, 8} and {9, 5}.", "Call total on the first row to get 15.", "Print Asha 15.", "Call total on the second row to get 14 and print Ram 14."],
  ["Store records with marks 39 and 40.", "Call grade on the first record. Return FAIL.", "Call grade on the second record. Return PASS.", "Print 1 Fail and 2 Pass."],
  ["Allocate two zero-initialized Student records.", "Store rolls 101 and 102.", "With simulate_failure = 0, try resizing to three records.", "If resizing succeeds, store 103 in the third record.", "Print the third roll and free the allocation."],
  ["Compile the program and pass coords.txt as its argument.", "Read start = 30 and end = 280 from the file.", "Write SVG markup for a circle and its animation.", "Redirect output to ball.svg and open it in a browser.", "The circle moves from x = 30 to x = 280 over two seconds."],
];

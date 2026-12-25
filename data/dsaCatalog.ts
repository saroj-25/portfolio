export const dsaTracks = {
  "tu-csit": { university: "tu", program: "csit", label: "TU BSc CSIT", chapters: [
    "Introduction to Data Structures", "Stacks", "Queues", "Recursion", "Lists and Linked Lists", "Sorting", "Searching and Hashing", "Trees and Graphs",
  ] },
  "tu-bca": { university: "tu", program: "bca", label: "TU BCA", chapters: [
    "Introduction to Data Structures", "Stacks", "Queues", "Lists", "Linked Lists", "Recursion", "Trees", "Sorting", "Searching", "Graphs", "Algorithms",
  ] },
  "fwu-csit": { university: "fwu", program: "csit", label: "Far Western BSc CSIT", chapters: [
    "Introduction to Data Structures", "Algorithm Analysis", "Arrays and Sorting", "Lists and Linked Lists", "Stacks", "Queues and Recursion", "Trees", "Graphs", "Searching",
  ] },
} as const;
export type DsaTrack = keyof typeof dsaTracks;
export const trackPath = (track: DsaTrack) => "/notes/dsa/" + dsaTracks[track].university + "/" + dsaTracks[track].program;
export const trackKeys = Object.keys(dsaTracks) as DsaTrack[];
export function findTrack(university: string, program: string) {
  return trackKeys.find((k) => dsaTracks[k].university === university && dsaTracks[k].program === program);
}

const traceMap: Record<DsaTrack, string[][]> = {
  "tu-csit": [
    ["array"], ["stack","postfix","prefix","infix"], ["queue","circular"], ["recursion","fibonacci","hanoi"],
    ["list-array","linked"], ["selection","insertion","exchange","bubble","merge","quick","shell","heap","radix"],
    ["linear","binary","hash"], ["bst","inorder","preorder","postorder","avl","huffman","dfs","bfs","kruskal","prim","dijkstra","floyd","closure"],
  ],
  "tu-bca": [
    ["array"], ["stack","postfix","prefix","infix"], ["queue","circular"], ["list-array"], ["linked"], ["recursion","fibonacci","hanoi"],
    ["bst","inorder","preorder","postorder","avl","huffman"], ["selection","insertion","exchange","bubble","merge","quick","shell","heap","radix"],
    ["linear","binary","hash"], ["dfs","bfs","kruskal","prim","dijkstra","floyd","closure"], ["merge","quick","recursion"],
  ],
  "fwu-csit": [
    ["array"], ["merge","quick","recursion"], ["array","bubble","selection","insertion","exchange","merge","quick"],
    ["list-array","linked"], ["stack","postfix","prefix","infix"], ["queue","circular","recursion","fibonacci","hanoi"],
    ["bst","inorder","preorder","postorder","avl","huffman"], ["dfs","bfs","kruskal","prim","dijkstra","floyd","closure"],
    ["linear","binary","hash"],
  ],
};
export function chapterTraces(track: DsaTrack, unit: number) {
  return traceMap[track][unit - 1] || [];
}
export function universityPath(university: string) { return "/notes/dsa/" + university; }
export function chapterPath(track: DsaTrack, unit: number) { return trackPath(track) + "/unit-" + unit; }

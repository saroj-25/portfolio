"use client";
import { type VisualizerId } from "@/data/dsaInteractive";
import { LinearVisualizer, TreeVisualizer } from "./StructureVisualizer";
import GraphVisualizer from "./GraphVisualizer";

const descriptions: Record<VisualizerId,string> = {
  stack: "A stack is a linear data structure that follows Last In, First Out (LIFO). We add and remove values from the top of the stack.",
  queue: "A queue is a linear data structure that follows First In, First Out (FIFO). We add values at the rear and remove them from the front.",
  linked: "A linked list stores values in nodes connected by links. Choose a list type to explore how the links and pointers change.",
  bst: "A binary search tree stores smaller values in the left subtree and larger values in the right subtree. Compare values to find the correct branch.",
  prim: "Prim’s algorithm builds a minimum spanning tree by repeatedly choosing the cheapest edge that connects the tree to a new vertex.",
  kruskal: "Kruskal’s algorithm builds a minimum spanning tree by sorting edges by weight and adding edges that do not create a cycle.",
  dijkstra: "Dijkstra’s algorithm finds the shortest distances from a source vertex in a graph with nonnegative edge weights.",
};
export default function InteractiveVisualizer({ id }: { id: VisualizerId }) {
  const content = id==="stack" || id==="queue" || id==="linked"
    ? <LinearVisualizer key={id} kind={id}/>
    : id==="bst" ? <TreeVisualizer/> : <GraphVisualizer key={id} algorithm={id}/>;
  return <section aria-label="Interactive visualizer"><p>{descriptions[id]}</p>{content}</section>;
}

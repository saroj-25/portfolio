import { publication, works } from "./redesign";

export type DetailPage = {
  path: string;
  title: string;
  description: string;
  category: string;
  role?: string;
  technology?: string;
  sections: { title: string; paragraphs: string[] }[];
  links: { label: string; href: string }[];
};
const chatbot = works.find(work => work.visual === "chatbot")!;
const guru = works.find(work => work.visual === "education")!;

export const detailPages: Record<string, DetailPage> = {
  searchExample: {
    path: "/writing/bfs-vs-uniform-cost-vs-a-star",
    title: "BFS vs Uniform Cost Search vs A* with a Worked Example",
    category: "AI / Search algorithms",
    description: "Trace BFS, uniform cost search and A* on the same weighted graph. Compare the paths, costs and expansion order for CSIT AI Unit 3.",
    sections: [
      { title: "Which route would you take?", paragraphs: [
        "Imagine travelling from S to G. The direct bus costs 9. You can also travel from S to A for 2 and from A to G for 3. A third option takes you from S to B for 1 and from B to G for 8. Treat these as directed edges. The cheapest route costs 5, but the fewest stops cost 9.",
        "For each search, add neighbours in alphabetical order and test for the goal when removing a node from the frontier. Keep the cheapest known path to each node in the cost-based searches."
      ] },
      { title: "Breadth-first search finds the fewest edges", paragraphs: [
        "BFS uses a queue. After S, the queue contains A, B and G. The direct route has already discovered G at depth one, so visiting A and B does not replace it. BFS removes S, A, B, G and returns S → G for 9. If every edge had the same positive cost, the fewest edges would also give the cheapest path."
      ] },
      { title: "Uniform cost search follows the lowest cost so far", paragraphs: [
        "After S, the frontier holds B at 1, A at 2 and G at 9. Going through B also costs 9. Removing A reveals a cheaper path to G at 2 + 3 = 5. The removal order is S, B, A, G. Stopping when G first appeared would have missed the saving."
      ] },
      { title: "A* uses an estimate of the remaining cost", paragraphs: [
        "Use h(S) = 4, h(A) = 2, h(B) = 7 and h(G) = 0. Each estimate is at most the actual remaining fare. A* orders the frontier by f = g + h, where g is the cost already paid.",
        "After S, the scores are A = 4, B = 8 and G = 9. Removing A improves G to 5, ahead of B. A* removes S, A, G and returns S → A → G for 5. Try setting every estimate to zero. The scores now depend only on g, just like uniform cost search."
      ] },
    ],
    links: [
      { label: "AI Unit 3 — Problem solving by searching", href: "/notes/artificial-intelligence/search-algorithms" },
      { label: "DAA Unit 4 — Dijkstra and greedy algorithms", href: "/notes/design-and-analysis-of-algorithms/greedy-algorithms" },
      { label: "Research on teaching algorithms in Romanized Nepali and English", href: "/research/rag-nepali-algorithm-learning" },
    ],
  },
  knapsackExample: {
    path: "/writing/greedy-vs-dynamic-programming-knapsack",
    title: "Greedy vs Dynamic Programming in the Knapsack Problem",
    description: "Solve fractional and 0–1 knapsack with the same three items. See why greedy gives 160 and dynamic programming gives 220 for the 0–1 problem.",
    category: "DAA / CSIT 5th semester",
    sections: [
      { title: "Pack a bag with capacity 50", paragraphs: [
        "Item A weighs 10 and is worth 60. B weighs 20 and is worth 100. C weighs 30 and is worth 120. Dividing value by weight gives 6, 5 and 4 respectively. Would you always take A first?"
      ] },
      { title: "Fractional knapsack reaches 240", paragraphs: [
        "When you can split items and value scales with weight, take A and B. You have used 30 units of capacity and gained 160. Fill the remaining 20 with two thirds of C, worth 80. The total is 240.",
        "Why does this work? Swapping one unit of a lower-value material for one unit of a higher-value material increases the total without changing the weight. That exchange depends on being able to split items."
      ] },
      { title: "Why the same choice fails for 0–1 knapsack", paragraphs: [
        "If items must stay whole, taking A and B leaves too little space for C. The greedy result is 160. Even pairing A with C gives only 180. Skipping A lets you take B and C together for 220 at exactly 50 units of weight."
      ] },
      { title: "Compute the final dynamic programming entry", paragraphs: [
        "Let V(i, w) be the best value using the first i items with capacity w. With no items, V(0, w) = 0. For each item, compare skipping it with taking it if it fits. Both choices use the previous row so each item can appear at most once.",
        "For C at capacity 50, skipping gives V(2, 50) = 160. Taking gives 120 + V(2, 20) = 120 + 100 = 220. The larger value wins. For practice, reduce the capacity to 40 and repeat the last step. A and C now win with 180."
      ] },
    ],
    links: [
      { label: "DAA Unit 4 — Greedy algorithms", href: "/notes/design-and-analysis-of-algorithms/greedy-algorithms" },
      { label: "DAA Unit 5 — Dynamic programming", href: "/notes/design-and-analysis-of-algorithms/dynamic-programming" },
      { label: "DAA Unit 6 — Backtracking", href: "/notes/design-and-analysis-of-algorithms/backtracking" },
    ],
  },
  chatbot: {
    path: "/projects/aadim-chatbot",
    title: "Aadim Chatbot — RAG for College Information",
    description: "Saroj Bhandari’s RAG chatbot project for Aadim National College: Python, LangChain and FAISS for questions about admissions, courses and policies.",
    category: "Project / Conversational AI",
    role: chatbot.role,
    technology: chatbot.technology ?? undefined,
    sections: [
      { title: "The problem", paragraphs: ["Students and visitors need information about admissions, courses, faculty and college policies. Aadim Chatbot brings those topics into a conversational interface backed by college documentation."] },
      { title: "My contribution", paragraphs: ["My role was AI development. The project uses Python, LangChain, FAISS, natural language processing and a large language model to connect student questions with relevant college information."] },
      { title: "How the system fits together", paragraphs: ["The knowledge base draws on college documentation, course catalogs, admission guidelines and faculty information. Vector embeddings and FAISS support document similarity search. A Python backend uses LangChain to orchestrate retrieval and LLM inference.", "Retrieval provides relevant material for the generation step. This is a different task from asking a language model to answer college-specific questions solely from its training knowledge."] },
      { title: "Scope and evidence", paragraphs: ["The documented scope covers admissions, courses, faculty and college policies. The college website is linked below as the project destination.", "No public benchmark, response-time measurement or source-code release is listed for this project. The results from my separate algorithm-learning research should not be treated as evaluation results for Aadim Chatbot."] },
    ],
    links: [
      { label: "Visit Aadim National College", href: chatbot.url! },
      { label: "Read the college RAG design note", href: "/writing/rag-college-chatbot-design" },
      { label: "Related RAG research", href: "/research/rag-nepali-algorithm-learning" },
    ],
  },
  guru: {
    path: "/projects/kritim-guru",
    title: "Kritim Guru — Entrance Preparation for Students in Nepal",
    description: "Explore Saroj Bhandari’s software development work on Kritim Guru, an MCQ entrance preparation platform for +2 students in Nepal.",
    category: "Project / Education technology",
    role: guru.role,
    technology: guru.technology ?? undefined,
    sections: [
      { title: "Who it serves", paragraphs: ["Kritim Guru / Preping Guru is an MCQ-based entrance preparation platform for +2 students in Nepal. It brings entrance preparation into a digital product available on web, Android and desktop."] },
      { title: "My contribution", paragraphs: ["My contribution is software development through Kritim Mind Technologies. The documented technology stack includes Flutter, React and REST APIs.", "My wider role as CEO of Kritim Mind Technologies involves leading work across software, education technology, AI and digital solutions. This page focuses specifically on the entrance preparation product."] },
      { title: "Product and implementation", paragraphs: ["The product centers on multiple-choice entrance preparation. Flutter, React and REST APIs are the technologies recorded in my portfolio; the public product is linked below for a closer look.", "Supporting web, Android and desktop makes platform consistency an important design consideration. A useful review looks at whether questions, answer choices and navigation remain understandable on a small phone as well as a larger screen."] },
      { title: "What this case study establishes", paragraphs: ["This overview records the audience, platform availability, technology stack and my software development role. It does not claim user counts, exam outcomes or performance improvements without supporting measurements."] },
    ],
    links: [
      { label: "Visit Kritim Guru", href: guru.url! },
      { label: "Kritim Mind Technologies", href: "https://kritimmind.com" },
      { label: "My teaching and training", href: "/#teaching" },
    ],
  },
  research: {
    path: "/research/rag-nepali-algorithm-learning",
    title: "RAG for Algorithm Learning in Romanized Nepali and English",
    description: "Saroj Bhandari’s co-authored research on retrieval-augmented algorithm learning, with reported P@5 of 0.79 and student satisfaction of 4.31/5.",
    category: "Research / NLP and education",
    role: "Researcher & co-author",
    technology: "BM25 · FAISS · HNSW · Hybrid retrieval · Re-ranking · GPT-4 · Llama 3",
    sections: [
      { title: "The research question", paragraphs: ["This research investigates retrieval-augmented generation for algorithm learning with English and Romanized Nepali code-mixed queries. It connects information retrieval, Nepali NLP and AI for education."] },
      { title: "Publication", paragraphs: [publication.title, `${publication.authors} — ${publication.venue}, ${publication.year}, ${publication.pages}. DOI: ${publication.doi}.`] },
      { title: "Technical scope", paragraphs: ["The project’s documented technology scope includes BM25, FAISS, HNSW, hybrid retrieval, re-ranking, GPT-4 and Llama 3. The paper is the authoritative source for the experimental configuration and comparisons."] },
      { title: "Reported results", paragraphs: ["The project evaluation reported Precision at 5 (P@5) of 0.79 and student satisfaction of 4.31 out of 5.", "These figures describe the reported evaluation. They are not a guarantee of answer accuracy for every question, nor evidence that the same performance transfers to other datasets, languages or applications. Consult the paper for its methodology and evaluation context."] },
      { title: "Related applied work", paragraphs: ["Aadim Chatbot is a separate college-information project using RAG. Both projects involve retrieval and educational information, but their audiences, questions and evaluation evidence should remain distinct."] },
    ],
    links: [
      { label: "Read the paper / DOI", href: publication.url },
      { label: "Aadim Chatbot case study", href: "/projects/aadim-chatbot" },
      { label: "Google Scholar", href: "https://scholar.google.com/citations?user=OGF4reEAAAAJ&hl=en" },
    ],
  },
  writing: {
    path: "/writing/rag-college-chatbot-design",
    title: "Designing a RAG Chatbot for College Questions",
    description: "A practical design note on college-information RAG: source documents, retrieval, unanswered questions and evaluation, alongside the Aadim Chatbot project.",
    category: "Technical note / Retrieval-augmented generation",
    sections: [
      { title: "Start with the information, not the model", paragraphs: ["A college chatbot has a narrow responsibility: help someone find reliable information about the institution. A fluent answer is not enough if it describes an old admission rule or the wrong course. Retrieval-augmented generation supplies external context to a language model, but the quality of that context still needs attention.", "Aadim Chatbot uses Python, LangChain and FAISS for college-information questions. This note describes design and evaluation considerations for that kind of system. It is not a report of unrecorded production incidents or benchmarks."] },
      { title: "Keep the source attached to the answer", paragraphs: ["For a new implementation, retain the source document, section heading and update date alongside each passage. Admissions guidance and faculty information can change. Keeping provenance makes a retrieved passage easier to check and replace.", "When splitting a document, preserve the context that gives a statement meaning. A fee amount without its course name or academic year can be misleading even when the retrieval system finds it correctly."] },
      { title: "Inspect retrieval before judging the final answer", paragraphs: ["A useful debugging sequence is to inspect the query, the retrieved passages and then the generated answer. If the right policy never reached the model, changing the wording of a generation prompt does not repair that retrieval failure.", "FAISS supports similarity search over vectors. Evaluate whether the retrieved passages actually answer the question; similarity alone is not evidence that a passage contains the required fact. When exact program names or abbreviations matter, compare retrieval approaches on representative questions rather than assuming one method will always win."] },
      { title: "Make missing information an expected outcome", paragraphs: ["Consider the illustrative question: “What is the application deadline for the next intake?” If the available documents only describe a previous intake, an answer should not silently reuse that date. A safer response explains that the current deadline is not established by the available source and directs the reader to the admissions office.", "This example is a proposed evaluation case, not a recorded Aadim Chatbot conversation. Similar tests can cover unsupported questions, conflicting documents and ambiguous course names."] },
      { title: "Evaluate retrieval and answers separately", paragraphs: ["Prepare a review set containing a question, an authoritative reference, the expected supporting passage and whether the system should answer or decline. Include paraphrases and questions that cannot be answered from the available material.", "Review retrieved evidence separately from answer correctness and source attribution. Track latency independently as well. A system can retrieve a relevant document and still generate an unsupported detail, or produce a plausible answer without finding the intended source."] },
      { title: "Keep the evidence specific to the project", paragraphs: ["My separate algorithm-learning research reports P@5 of 0.79 and student satisfaction of 4.31/5 for its evaluation. Those results do not establish the performance of a college admissions chatbot. Each application needs evidence matched to its own documents, audience and questions.", "For a college-information project, a useful next step is a small, reviewed question set with traceable source passages. That gives changes to retrieval and generation something concrete to be tested against."] },
    ],
    links: [
      { label: "Aadim Chatbot case study", href: "/projects/aadim-chatbot" },
      { label: "Algorithm-learning research and results", href: "/research/rag-nepali-algorithm-learning" },
      { label: "LangChain retrieval documentation", href: "https://docs.langchain.com/oss/python/deepagents/retrieval" },
      { label: "FAISS documentation", href: "https://faiss.ai/" },
    ],
  },
};

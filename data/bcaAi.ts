export const BCA_AI_PATH = "/notes/artificial-intelligence/bca";
export const BCA_AI_SYLLABUS = "https://portal.tu.edu.np/downloads/BCA_Syllabus-compressed_compre_2024_01_30_18_33_22.pdf#page=128";

export const bcaAi = [
  {
    slug: "introduction", title: "Introduction to Artificial Intelligence",
    answer: "AI builds systems that perceive, reason, learn or act to achieve goals. An intelligent agent selects actions using observations and a performance measure.",
    sections: [
      ["AI perspectives", "Thinking and acting humanly concern human behaviour. Thinking and acting rationally concern valid reasoning and actions that best achieve a goal. Narrow AI handles specific tasks, while general intelligence remains a research goal."],
      ["Foundations and applications", "Logic, mathematics, psychology and computer science contribute methods for reasoning and learning. Examples include translation, recommendation and medical decision support."],
      ["Agents and PEAS", "Describe an agent using its performance measure, environment, actuators and sensors. A vacuum agent senses dirt and moves or cleans. Reflex agents use current rules, model-based agents maintain state, and goal or utility agents compare possible outcomes."],
      ["Environments", "An environment may be observable or partly observable, deterministic or stochastic, static or dynamic, and single-agent or multi-agent. Learning agents improve from experience."],
    ],
    question: "Describe a robot vacuum using PEAS.", hint: "Name its success measure, room environment, movement and cleaning actuators, and dirt or obstacle sensors.",
  },
  {
    slug: "problem-solving", title: "Problem Solving Methods",
    answer: "Search explores states and actions to find a path from an initial state to a goal. A heuristic estimates remaining cost and can guide exploration.",
    sections: [
      ["State-space formulation", "Define the initial state, legal actions, transition model, goal test and path cost. A water-jug state records the amount in each jug. Constraint problems such as N-queens, cryptarithmetic and graph colouring require assignments that satisfy rules."],
      ["Uninformed search", "Breadth-first search uses a queue and finds a shortest path in number of edges when costs are equal. Depth-first search follows a branch before backtracking. Depth-limited, iterative deepening and bidirectional search change how the search space is explored."],
      ["Informed and local search", "Greedy best-first search ranks nodes by estimated remaining cost h(n). A* ranks by g(n) + h(n). An admissible heuristic never overestimates the remaining cost. Hill climbing improves a current state, while simulated annealing can sometimes accept a worse move."],
      ["Games", "Minimax evaluates choices assuming an opponent chooses well. Alpha-beta pruning avoids branches that cannot change the minimax result. Tic-tac-toe is a small example. Chance nodes are needed for stochastic games."],
      ["Evaluate a search", "Compare completeness, optimality, time and memory. Trace BFS and A* on the same graph and record the expansion order and path cost."],
    ],
    question: "Why can greedy search choose a more expensive path than A*?", hint: "Greedy uses h(n) alone. A* also accounts for the cost already paid, g(n).",
  },
  {
    slug: "knowledge-representation", title: "Knowledge Representation and Reasoning",
    answer: "Knowledge representation encodes facts and relationships so a system can infer conclusions. Rules, semantic networks, frames and logic offer different ways to express knowledge.",
    sections: [
      ["Representation choices", "A rule expresses an implication, a semantic network links concepts, and a frame groups attributes of an object. Choose a representation by considering what must be expressed and how it will be queried."],
      ["Propositional logic", "Statements have truth values and combine through logical connectives. Convert formulas to conjunctive normal form for resolution. Resolution derives a new clause by eliminating complementary literals."],
      ["Predicate logic", "Predicates describe objects and relations. Quantifiers express existence or universality. Unification finds substitutions that make expressions match. Forward chaining starts from facts, while backward chaining starts from a goal."],
      ["Uncertainty", "Bayes’ rule updates a prior probability using evidence. Bayesian networks represent conditional dependencies. Distinguish a probability of evidence given a hypothesis from the probability of the hypothesis given evidence."],
    ],
    question: "How does backward chaining differ from forward chaining?", hint: "Start from a requested conclusion and seek supporting facts, or start from known facts and apply rules.",
  },
  {
    slug: "learning", title: "Learning in AI",
    answer: "Machine learning improves performance from data or experience. Supervised learning uses labels, while unsupervised learning looks for patterns without target labels.",
    sections: [
      ["Learning methods", "Rote learning stores results for reuse. Learning by analogy transfers relationships from a known case. Inductive learning generalises from examples, and explanation-based learning uses domain knowledge to explain a case."],
      ["Supervised and unsupervised learning", "A classifier learns from labelled examples, while clustering groups similar observations. Separate training data from evaluation data to test generalisation."],
      ["Evolutionary learning", "A genetic algorithm represents candidate solutions as a population. Evaluate fitness, select candidates, recombine them and introduce mutations. Repeat until a stopping condition is met."],
    ],
    question: "Is grouping unlabelled students by study habits supervised learning?", hint: "Without known target labels, grouping is an unsupervised task such as clustering.",
  },
  {
    slug: "neural-networks-nlp", title: "Neural Networks and Natural Language Processing",
    answer: "A neural network combines weighted inputs through layers of units. NLP methods analyse or generate human language using representations of words, structure and meaning.",
    sections: [
      ["Neural units", "A unit computes a weighted sum plus a bias and applies an activation. Feed-forward networks pass signals toward outputs. Feedback connections can carry information across iterations."],
      ["Training and network types", "Backpropagation computes gradients of a loss with respect to parameters. An optimiser uses them to update weights. Hopfield networks use recurrent connections for associative behaviour, while Boltzmann machines use stochastic units."],
      ["Logic gates", "A threshold unit can represent AND by firing only when both binary inputs are one. A single linear threshold unit cannot represent XOR."],
      ["Language processing", "Syntax examines grammatical structure, semantics examines meaning and pragmatics uses context. Understanding maps text to meaning, while generation produces language from a representation."],
    ],
    question: "Why does a single perceptron struggle with XOR?", hint: "The positive and negative examples cannot be separated by one straight line in the two-input plane.",
  },
  {
    slug: "expert-systems-vision", title: "Expert Systems and Machine Vision",
    answer: "An expert system applies domain rules to facts. Machine vision extracts information from images for tasks such as inspection and measurement.",
    sections: [
      ["Expert system architecture", "A knowledge base stores domain facts and rules. An inference engine applies rules to working facts. An interface accepts input and presents conclusions, while an explanation facility can show the reasoning."],
      ["Development", "Define a narrow problem, acquire knowledge from experts, encode rules and test against representative cases. Review disagreements and update the rules as the domain changes."],
      ["Machine vision pipeline", "Capture an image, preprocess it, extract features and interpret the result. For an inspection system, lighting and camera calibration affect whether measurements are reliable."],
    ],
    question: "How could a vision system detect a missing component?", hint: "Capture a consistent image, locate the expected component region, compare features and flag a missing match.",
  },
].map((unit, i) => ({
  ...unit, unit: i + 1,
  path: BCA_AI_PATH + "/unit-" + (i + 1),
  sections: unit.sections.map(([title, text]) => ({ title, text })),
}));

export const bcaAiExamples = [
  { title: "Example · Delivery robot", text: "A delivery robot uses cameras and distance sensors to observe a corridor. Its motors are actuators. Successful deliveries, travel time and collisions can measure its performance." },
  { title: "Example · A* search", text: "Suppose node A has g = 4 and h = 6, while B has g = 7 and h = 2. A* compares f(A) = 10 and f(B) = 9, so it expands B first." },
  { title: "Example · Rule inference", text: "Given the facts Student(Asha) and the rule Student(x) → Learner(x), unification binds x to Asha. Forward chaining derives Learner(Asha)." },
  { title: "Example · Classification", text: "A model trained on emails labelled spam or not spam performs supervised learning. Testing on unseen emails helps estimate how well it generalises." },
  { title: "Example · Neural activation", text: "For inputs 1 and 0, weights 0.7 and 0.4 and bias −0.5, the weighted sum is 0.2. A step activation with threshold zero outputs 1." },
  { title: "Example · Inspection", text: "A camera captures an assembly. A vision pipeline locates a connector and checks its shape. A rule-based expert system can use the result to flag the assembly for review." },
];

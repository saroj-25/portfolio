export const AI_NOTES_PATH = "/notes/artificial-intelligence";
export const aiNotes = [
  {
    slug: "introduction", unit: 1, title: "Introduction to Artificial Intelligence", pages: 15, size: "0.27 MB",
    file: "/notes/ai/unit-1-introduction.pdf",
    description: "Explore what artificial intelligence means, its four perspectives, history, foundations, and practical applications.",
    topics: ["Intelligence and AI", "Thinking and acting humanly", "Thinking and acting rationally", "History of AI", "Foundations and applications"],
    sections: [
      { title: "What is artificial intelligence?", text: "Artificial intelligence studies how to build systems that perform tasks requiring capabilities such as reasoning, learning, perception, and decision-making. Start by distinguishing a system’s observable behaviour from the process it uses to reach a decision." },
      { title: "Four ways to think about AI", text: "The unit introduces thinking humanly, acting humanly, thinking rationally, and acting rationally. These perspectives ask different questions: does a system resemble human thought, imitate human behaviour, follow logical principles, or choose actions that achieve its goals?" },
      { title: "Foundations and applications", text: "AI draws on mathematics, computer science, philosophy, psychology, neuroscience, economics, linguistics, and control theory. Connect these foundations to applications such as language processing, recommendation, and automated decision-making." },
    ],
    exercise: "Choose an AI application you use. Explain which of the four perspectives best describes it, and identify one limitation of that perspective.",
  },
  {
    slug: "intelligent-agents", unit: 2, title: "Intelligent Agents", pages: 45, size: "1.08 MB",
    file: "/notes/ai/unit-2-intelligent-agents.pdf",
    description: "Study intelligent agents, PEAS descriptions, agent architectures, and the environments in which agents operate.",
    topics: ["Agent structure and properties", "PEAS and PAGE", "Reflex and model-based agents", "Goal, utility, and learning agents", "Environment types"],
    sections: [
      { title: "Agents and their environments", text: "An agent receives information about its environment and acts on it. Understanding an agent requires identifying what it can observe, which actions it can take, and how its success is evaluated. Intelligent agents are a broader concept than modern conversational AI tools." },
      { title: "Describe a task with PEAS", text: "PEAS stands for Performance measure, Environment, Actuators, and Sensors. For a robot vacuum, these might include cleanliness and energy use, rooms and obstacles, movement and suction, and distance or dirt sensors. A clear task description comes before choosing an architecture." },
      { title: "Choose an agent architecture", text: "Simple reflex agents respond to current percepts. Model-based agents maintain internal state; goal-based agents consider desired outcomes; utility-based agents compare the desirability of outcomes. Learning agents improve their behaviour using experience. Environment properties, such as partial observability and uncertainty, influence which design is appropriate." },
    ],
    exercise: "Write a PEAS description for an automated taxi. Classify its environment and explain why a simple reflex design would be insufficient.",
  },
  {
    slug: "search-algorithms", unit: 3, title: "Problem Solving by Searching", pages: 143, size: "3.56 MB",
    file: "/notes/ai/unit-3-search-algorithms.pdf",
    description: "Learn state-space search, BFS, DFS, uniform-cost search, heuristics, A*, adversarial search, and constraint satisfaction.",
    topics: ["Problem formulation and state spaces", "BFS, DFS, and uniform-cost search", "Depth-limited and iterative deepening search", "Greedy search and A*", "Hill climbing and simulated annealing", "Minimax and alpha-beta pruning", "Constraint satisfaction"],
    sections: [
      { title: "Formulate the search problem", text: "Represent a problem using an initial state, available actions, a transition model, a goal test, and a path-cost measure. This turns a practical task into a state space that a search algorithm can explore. Different representations can make the same task much easier or harder to solve." },
      { title: "Compare uninformed and informed search", text: "Uninformed strategies explore without a problem-specific estimate of distance to the goal. Breadth-first search expands shallow nodes first, depth-first search follows a branch, and uniform-cost search prioritises accumulated path cost. Informed search adds a heuristic: greedy best-first search uses the estimate alone, while A* combines path cost with estimated remaining cost." },
      { title: "Evaluate algorithms and their assumptions", text: "Compare completeness, optimality, time complexity, and space complexity. Claims about an algorithm depend on assumptions such as branching factor, edge costs, and heuristic properties. The notes also cover local search, game-playing with minimax and alpha-beta pruning, and problems expressed as variables with constraints." },
    ],
    exercise: "Trace BFS, uniform-cost search, and A* on the same small weighted graph. Record expansion order and solution cost, and state the heuristic used for A*.",
  },
  {
    slug: "knowledge-representation", unit: 4, title: "Knowledge Representation", pages: 162, size: "4.21 MB",
    file: "/notes/ai/unit-4-knowledge-representation.pdf",
    description: "Explore semantic networks, frames, propositional and predicate logic, inference, and reasoning under uncertainty.",
    topics: ["Knowledge representation systems", "Semantic networks, frames, and rules", "Propositional logic", "First-order predicate logic", "Resolution and unification", "Forward and backward chaining", "Probability, Bayes’ rule, and Bayesian networks"],
    sections: [
      { title: "Represent knowledge explicitly", text: "Knowledge representation makes information available for reasoning. Semantic networks describe relationships, frames organise attributes, and production rules express condition–action or condition–conclusion patterns. Choosing a representation involves balancing expressiveness and the cost of inference." },
      { title: "Logic and inference", text: "Propositional logic represents statements and their logical connections. First-order predicate logic adds objects, relations, variables, and quantifiers. The unit covers how conclusions can be derived through techniques such as resolution, unification, forward chaining, and backward chaining." },
      { title: "Reason with uncertainty", text: "Real-world evidence is often incomplete or uncertain. Probability provides a way to express uncertainty, and Bayes’ rule relates prior beliefs to posterior beliefs after evidence is observed. Bayesian networks represent conditional dependencies between variables so that probabilistic reasoning can be organised." },
    ],
    exercise: "Represent a small set of facts using propositional logic and then predicate logic. Explain what the second representation can express that the first cannot.",
  },
{
  "slug": "machine-learning",
  "unit": 5,
  "title": "Machine Learning",
  "pages": 63,
  "size": "1.40 MB",
  "file": "/notes/ai/unit-5-machine-learning.pdf",
  "description": "Study supervised, unsupervised, and reinforcement learning, Naive Bayes, genetic algorithms, and artificial neural networks.",
  "topics": [
    "Types of machine learning",
    "Naive Bayes classification",
    "Genetic algorithms: selection, crossover, and mutation",
    "Artificial neural networks and activation functions",
    "Hebbian and perceptron learning",
    "Backpropagation"
  ],
  "sections": [
    {
      "title": "How machines learn",
      "text": "Machine learning improves performance on a task through data or experience. Supervised learning uses labelled examples, unsupervised learning looks for structure without target labels, and reinforcement learning uses rewards from interaction. Choosing a learning approach depends on the feedback available and the task being solved."
    },
    {
      "title": "Statistical and evolutionary approaches",
      "text": "Naive Bayes applies Bayes’ rule with a conditional-independence assumption about features given the class. Genetic algorithms search over candidate solutions using a fitness function and operators such as selection, crossover, and mutation. These methods illustrate different ways to use evidence and search to solve problems."
    },
    {
      "title": "Learning with neural networks",
      "text": "An artificial neuron combines weighted inputs with a bias and applies an activation function. Networks can be feed-forward or recurrent, and may have one or multiple layers. The slides introduce Hebbian learning, perceptron learning, and backpropagation, which computes gradients used to adjust a network’s parameters."
    }
  ],
  "exercise": "Compare supervised, unsupervised, and reinforcement learning using one example of each. Then draw a neuron and explain the roles of weights, bias, and activation."
},
{
  "slug": "applications-of-ai",
  "unit": 6,
  "title": "Applications of Artificial Intelligence",
  "pages": 39,
  "size": "0.41 MB",
  "file": "/notes/ai/unit-6-applications-of-ai.pdf",
  "description": "Explore expert systems, natural language processing, machine translation, and machine vision through AI application notes.",
  "topics": [
    "Expert systems and their components",
    "Knowledge base and inference engine",
    "Natural language understanding and generation",
    "Lexical, syntactic, semantic, and pragmatic analysis",
    "Machine translation",
    "Machine vision systems and applications"
  ],
  "sections": [
    {
      "title": "Expert systems",
      "text": "An expert system uses domain knowledge and an inference process to support decisions in a specialised area. Its components include a knowledge base, an inference engine, working memory, and a user interface. Separating stored knowledge from reasoning makes it easier to understand how conclusions are reached."
    },
    {
      "title": "Natural language processing",
      "text": "Natural language processing works with human language. The unit introduces understanding and generation, then examines lexical, syntactic, semantic, and pragmatic analysis. These levels address words, sentence structure, meaning, and context. Machine translation is one application that draws on several of these capabilities."
    },
    {
      "title": "Machine vision",
      "text": "Machine vision turns images into information that a system can use. A typical system captures images, processes them, extracts relevant features, and interprets the results for a task. The slides discuss system components and applications, connecting visual input to automated analysis."
    }
  ],
  "exercise": "Choose an inspection or student-support application. Explain whether expert-system reasoning, NLP, or machine vision would help, what inputs it would need, and one likely limitation."
},
];

const csit = [
  "TU Institute of Science and Technology · BSc CSIT curriculum",
  "https://portal.tu.edu.np/downloads/B.Sc_.-CSIT-Syllabus-Grading_2_2023_08_18_09_52_27.pdf",
];
const bit = [
  "TU Degree Campus · BIT course structure",
  "https://degreecampus.tu.edu.np/courses/962",
];
const engineering = [
  "TU Institute of Engineering · Computer Engineering curriculum",
  "https://ioe.tu.edu.np/pages/computer-engineering-curriculum-structure-2635",
];
const bca = [
  "TU Faculty of Humanities and Social Sciences · BCA curriculum 2025",
  "https://portal.tu.edu.np/downloads/2025_12_02_14_12_19.pdf",
];
const fwu = [
  "Far Western University · BSc CSIT curriculum",
  "https://cdc.fwu.edu.np/assets/uploads/curriculum/syllabus-1665988864-gsms.pdf",
];
export const guides = [
  {
    slug: "bsc-csit-vs-computer-engineering-vs-bit-nepal",
    title:
      "BSc CSIT vs Computer Engineering vs BIT in Nepal: Which should you choose?",
    answer:
      "Choose Computer Engineering if you want to study electronics alongside programming. Shortlist BSc CSIT if algorithms and computation interest you. Look closely at BIT if you want to combine software, databases and networks with organizational work.",
    ne: "सर्किट र प्रोग्रामिङ दुवै मन पर्छ भने कम्प्युटर इन्जिनियरिङ हेर्नुहोस्। एल्गोरिदम र कम्प्युटिङमा रुचि छ भने सीएसआईटी र सूचना प्रणाली तथा नेटवर्कमा रुचि छ भने बीआईटीको पाठ्यक्रम तुलना गर्नुहोस्।",
    sections: [
      [
        "Start with one project",
        "Imagine a bus that tells students when it will reach campus. You could build the device that reports its position, write a route algorithm or operate the service students use. Each part needs programming. The part you would happily spend a Saturday debugging is a better clue than the job title on a brochure.",
      ],
      [
        "Computer Engineering: how does the device work?",
        "At TU’s Institute of Engineering, the first part of year one pairs computer programming with electrical and electronics fundamentals. For the bus project, imagine a tracking device that restarts when the engine turns on. Would you enjoy measuring the supply voltage, testing connections and reading the device documentation? Ask the campus to show you a working electronics lab and a recent student prototype.",
      ],
      [
        "BSc CSIT: how do we calculate a useful route?",
        "In TU’s 2079 curriculum, data structures in semester 3 lead into AI in semester 4 and algorithm design in semester 5. Draw four stops and assign travel times to the roads. A route with fewer roads can take longer. If you want to explain why a search method chooses a particular route and prove when it works, try the search visualizer below.",
      ],
      [
        "BIT: how will the service run every day?",
        "TU Degree Campus lists databases, operating systems and management in semester 3, then web technology and networking in semester 4. For the bus service, design a table for stops and a rule for stale GPS data. Decide what the app should show when the last update was twenty minutes ago. BIT also includes algorithms, so expect technical work throughout.",
      ],
      [
        "Before you pay a deposit",
        "Ask each college for a written fee breakdown covering tuition, examinations, transport and lab costs. Visit during a normal teaching week. Ask two senior students to show a project and explain the feedback they received. For admission requirements, check the current intake notice for that specific university and program.",
      ],
    ],
    sources: [csit, engineering, bit],
    links: [
      ["Try a route search", "/notes/ai-search-visualizer"],
      ["Explore TU CSIT", "/notes/tu-bsccsit-syllabus"],
    ],
  },
  {
    slug: "bca-vs-bsc-csit-nepal",
    title: "BCA vs BSc CSIT in Nepal: Which fits a future software developer?",
    answer:
      "Both paths can prepare you to build software. TU’s 2025 BCA puts web technology, databases and data structures together in semester 3. TU’s 2079 BSc CSIT gives more space early on to physics, mathematics and computing foundations.",
    ne: "दुवै विषयबाट सफ्टवेयर विकास सिक्न सकिन्छ। कुन सेमेस्टरमा के पढाइ हुन्छ र कस्तो परियोजना बनाउन पाइन्छ भन्ने कुरा हेरेर निर्णय गर्नुहोस्।",
    sections: [
      [
        "Compare a normal week in semester 3",
        "In BCA, imagine designing a book catalogue as a web assignment, then using your DBMS lab to prevent duplicate loans. In CSIT, the same catalogue can become a data structures exercise. Compare a linear search with binary search and count the comparisons. Both students can build the same application, but their assignments may ask different questions.",
      ],
      [
        "Does BCA include mathematics?",
        "Yes. TU’s 2025 plan includes Mathematics I and II, Discrete Structure, Probability and Statistics, and Numerical Methods. If algebra feels rusty, practise functions and sets before classes begin. Write a small program that calculates an average, then explain what changes when one extreme value is added.",
      ],
      [
        "Why the old papers look different",
        "An older BCA DBMS exam may say semester 4. The 2025 course table lists BCA 202 in semester 3. Match topics to the syllabus for your batch before preparing from an older paper. The exam library keeps the earlier semester labels so you can still locate the paper.",
      ],
      [
        "A weekend test before choosing",
        "On Saturday, write a C program that stores five marks and prints the largest. On Sunday, design a page to enter the marks and decide how to reject an invalid value. Which part led you to ask more questions? Use that answer when comparing lab schedules and project supervision at the colleges you can attend.",
      ],
    ],
    sources: [bca, csit],
    links: [
      ["Check the BCA 2025 syllabus", "/notes/tu-bca-syllabus"],
      ["Try C labs", "/notes/c-labs"],
      ["Compare semester 3 CSIT", "/notes/semester/tu-csit-3"],
    ],
  },
  {
    slug: "tu-vs-fwu-bsc-csit-syllabus",
    title: "TU vs FWU BSc CSIT: When do you study DSA, DBMS, AI and DAA?",
    answer:
      "In the course plans compared here, FWU introduces DSA in semester 2 and TU in semester 3. Both put DBMS in semester 4 and algorithm design in semester 5. TU places AI in semester 4 and FWU in semester 5.",
    ne: "सुदूरपश्चिम विश्वविद्यालयमा डीएसए दोस्रो सेमेस्टरमा र त्रिभुवन विश्वविद्यालयमा तेस्रोमा छ। एआईका लागि त्रिविको चौथो र सुदूरपश्चिमको पाँचौँ सेमेस्टर हेर्नुहोस्।",
    sections: [
      [
        "Match the code before borrowing notes",
        "This comparison uses FWU’s 2074 and TU’s 2079 documents. In the FWU plan, CSIT.121 covers data structures. In the TU plan look for CSC211. Start with stacks, queues and trees, then compare the unit lists before relying on another university’s lab sheet.",
      ],
      [
        "A practical bridge from DSA to AI",
        "Draw a graph of classrooms connected by corridors. Put the starting room in a queue. Remove the first room, mark its unseen neighbours and add them to the back. Record their distances. You have just used a queue from DSA to perform breadth-first search in AI.",
      ],
      [
        "What should you revise in semester 5?",
        "FWU students can connect CSIT.311 and CSIT.312 by measuring how many nodes a search explores. TU students revising CSC325 can compare two algorithms for a problem they met in CSC266. Try assigning different travel times to the same corridors, then compare breadth-first and uniform-cost search.",
      ],
      [
        "How to use old questions across universities",
        "Start with one paper for your university. Mark each question by unit. Borrow a second paper only for matching topics. If marks or exam formats differ, use the second paper for practice and the first one to plan your time.",
      ],
    ],
    sources: [fwu, csit],
    links: [
      ["FWU semester 5", "/notes/semester/fwu-csit-5"],
      ["TU semester 5", "/notes/semester/tu-csit-5"],
      ["Search past papers", "/notes/tu-questions"],
    ],
  },
  {
    slug: "tu-vs-fwu-csit-which-to-choose",
    title: "TU or FWU BSc CSIT: how to choose a university",
    answer: "Compare the course sequence with your interests, then check the colleges you can realistically attend. Ask about travel, total fees, lab access and project supervision before deciding.",
    ne: "आफ्नो रुचिअनुसार विषय र सेमेस्टर तुलना गर्नुहोस्। कलेजको शुल्क, यात्रा, प्रयोगशाला र परियोजनाको अवसर बुझेर निर्णय गर्नुहोस्।",
    sections: [
      ["When do you start algorithms?", "The TU 2079 plan lists Data Structure and Algorithms in semester 3. FWU’s 2074 plan lists it in semester 2. Both plans place database systems in semester 4 and algorithm design in semester 5. Compare the unit outlines before sharing notes across programs."],
      ["If you want to build AI applications", "TU lists Artificial Intelligence in semester 4 and FWU lists it in semester 5. Try a small route search project after learning queues and graphs. Check which electives and project supervision your college offers."],
      ["Check the practical details", "Ask each college for its current fee schedule, class timetable, lab hours and admission notice. Estimate travel and living costs for a full year. Elective availability and teaching arrangements can vary by campus."],
    ],
    sources: [csit, fwu],
    links: [
      ["Compare subjects", "/notes/guides#compare"],
      ["TU syllabus", "/notes/tu-bsccsit-syllabus"],
      ["FWU syllabus", "/notes/fwu-bsccsit-syllabus"],
    ],
  },
];

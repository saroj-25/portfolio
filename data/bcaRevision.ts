// Original study questions. These are not presented as past examination papers.
export const bcaRevision: Record<string, { question: string; answer: string }[]> = {
  "principles-of-management": [
    { question: "How do planning and controlling work together?", answer: "Planning sets a target and the steps to reach it. Controlling compares actual results with that target and identifies corrective action." },
    { question: "A team has two urgent tasks and one available developer. How should a manager decide?", answer: "Compare deadlines, dependencies and the cost of delay. Assign the task that protects the most important milestone, then communicate the revised schedule." },
    { question: "What is the difference between authority and responsibility?", answer: "Authority is the right to make decisions or give instructions. Responsibility is the obligation to complete an assigned task." },
    { question: "Why is delegation useful?", answer: "Delegation gives another person responsibility and enough authority to act. The manager remains accountable for the outcome." },
  ],
  "professional-communication-and-ethics": [
    { question: "What makes a technical email clear?", answer: "State the purpose first, provide the necessary evidence and specify the action and deadline. Use a subject that identifies the issue." },
    { question: "How should a student cite an idea from another author?", answer: "Explain the idea in your own words, cite the source in the text and include its full reference. Mark exact quotations clearly." },
    { question: "What should a bug report include?", answer: "Include the environment, reproduction steps, expected result and actual result. Remove passwords and personal information from attachments." },
    { question: "What should you do when you discover a conflict of interest?", answer: "Disclose the conflict to the appropriate person and follow the organization’s review process before making the decision." },
  ],
  "hardware-workshop": [
    { question: "How does RAM differ from persistent storage?", answer: "RAM holds working data while the computer runs. Persistent storage retains saved files when power is off." },
    { question: "A computer has no network access. What should you check first?", answer: "Check the cable or Wi-Fi connection, then the assigned IP address and gateway. Test the local gateway before investigating external services." },
    { question: "Why should power be disconnected before replacing internal components?", answer: "Disconnecting power reduces the risk of electrical damage and injury. Follow the device’s service instructions and use appropriate static precautions." },
    { question: "What is preventive maintenance?", answer: "It is scheduled care that reduces avoidable faults, such as checking ventilation, cleaning dust safely and verifying backups." },
  ],
  "discrete-structure": [
    { question: "Find the union and intersection of {1, 2} and {2, 3}.", answer: "The union is {1, 2, 3}. The intersection is {2}, the element present in both sets." },
    { question: "When is an implication P → Q false?", answer: "It is false only when P is true and Q is false. In all other truth-value combinations it is true." },
    { question: "What is an equivalence relation?", answer: "It is a relation that is reflexive, symmetric and transitive. Equality of integers is an example." },
    { question: "How many edges does a tree with n vertices have?", answer: "A finite tree with n vertices has n−1 edges. Removing a leaf and its edge gives a smaller tree, which explains the count by induction." },
  ],
  "ux-ui-design": [
    { question: "How do UX and UI differ?", answer: "UX concerns the overall experience of completing a task. UI concerns the controls, layout and visual elements through which the user interacts." },
    { question: "What is a wireframe?", answer: "A wireframe is a low-detail layout showing the position and hierarchy of content and controls. It helps test structure early." },
    { question: "How can you test a syllabus search interface?", answer: "Ask a participant to find a specific semester syllabus. Observe completion, errors and hesitation, then revise confusing labels." },
    { question: "Why should a form have visible labels?", answer: "Labels explain the expected input and help assistive technology identify fields. Clear error messages help users correct mistakes." },
  ],
};

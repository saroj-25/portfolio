export const bcaProjectTopics = {
  "mini-project": {
    semester: 4, name: "Mini Project", course: "Project I", code: "CACS256",
    description: "TU BCA 4th semester mini project ideas and topics with objectives, features, technology suggestions, Project I syllabus and defense guidance.",
    intro: "These TU BCA 4th semester project ideas are small applications suitable for a first team project. Choose one problem, build a working prototype and document the features you can demonstrate.",
    ideas: [
      ["College Attendance System", "Track daily attendance without maintaining separate paper registers.", "Java Swing and MySQL", "Student records, daily attendance, monthly summaries", "Start with one class and export a monthly report."],
      ["Library Book Tracker", "Help a library track borrowed books and overdue returns.", "Python Flask and SQLite", "Book catalogue, issue and return, overdue list", "Use one library branch and a simple librarian login."],
      ["Personal Expense Tracker", "Help students understand where their daily spending goes.", "Java Swing and SQLite", "Expense entry, categories, monthly totals", "Keep data on one computer and show a category chart."],
      ["Student Quiz Application", "Give teachers a way to run short practice quizzes.", "HTML, CSS, JavaScript and PHP", "Question bank, timed quiz, score summary", "Support multiple-choice questions for one subject."],
      ["Hostel Room Allocation", "Reduce duplicate room assignments in a small hostel.", "Python Flask and SQLite", "Room records, resident allocation, vacancy list", "Handle one building and basic allocation rules."],
    ],
  },
  "minor-project": {
    semester: 6, name: "Minor Project", course: "Project II", code: "CAPJ356",
    description: "TU BCA 6th semester minor project ideas and topics with modules, technology stacks, Project II syllabus and proposal, mid and final defense guidance.",
    intro: "These TU BCA 6th semester minor project topics allow a team to practice application development, database design and testing. Agree on a manageable scope and divide the modules before preparing the proposal.",
    ideas: [
      ["College Management Portal", "Bring class schedules, attendance and notices into one portal.", "Java Spring Boot and MySQL", "Role-based login, attendance, notices, reports", "Pilot with one department and test access for students and staff."],
      ["Clinic Appointment System", "Reduce booking conflicts at a small clinic.", "Python Django and PostgreSQL", "Doctor schedules, booking, cancellation, appointment history", "Limit the pilot to one clinic and avoid storing sensitive clinical details."],
      ["Online Inventory Management", "Help a shop monitor stock levels and sales.", "PHP Laravel and MySQL", "Product catalogue, stock movements, sales, low-stock alerts", "Support one shop and test stock changes after each sale."],
      ["Campus Lost and Found", "Help students locate items reported on campus.", "JavaScript, Express and MongoDB", "Item posting, search, claim requests, moderation", "Restrict listings to one campus and review claims manually."],
      ["Local Service Booking", "Coordinate appointments for a small service business.", "Python Django and PostgreSQL", "Service catalogue, time slots, booking status, admin dashboard", "Support one business and omit online payments in the first version."],
    ],
  },
  "major-project": {
    semester: 8, name: "Major Project", course: "Project III", code: "CACS452",
    description: "TU BCA 8th semester major project ideas and final-year project topics with problem statements, modules, technology stacks, Project III syllabus and defense guidance.",
    intro: "These TU BCA 8th semester major project ideas suit a larger final-year project. Check your batch curriculum and previous seniors’ titles, then define an evaluation plan and a realistic set of modules for supervisor approval.",
    ideas: [
      ["Nepali Document Search System", "Help students find relevant passages in a collection of Nepali documents.", "Python, FastAPI and PostgreSQL", "Document ingestion, text search, ranking, evaluation dashboard", "Evaluate retrieval on a permitted document collection and a set of test queries."],
      ["Campus Resource Booking Platform", "Prevent overlapping reservations for classrooms and equipment.", "Java Spring Boot and PostgreSQL", "Resource catalogue, booking rules, approvals, usage reports", "Test simultaneous booking requests and approval conflicts."],
      ["Plant Disease Classification Assistant", "Explore how image classification can help identify visible plant symptoms.", "Python, PyTorch and FastAPI", "Image upload, model inference, result display, evaluation", "Use a public labelled dataset and report limitations on new images."],
      ["Municipal Service Request Tracker", "Help residents track non-emergency service requests.", "Django, PostgreSQL and JavaScript", "Request submission, staff assignment, status tracking, analytics", "Prototype one municipality and use sample data for testing."],
      ["Learning Progress Analytics System", "Help teachers identify topics where students need more practice.", "Python Django and PostgreSQL", "Quiz records, topic summaries, progress charts, teacher reports", "Evaluate with synthetic or consented records and document privacy controls."],
    ],
  },
} as const;

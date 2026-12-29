const SUBJECTS = [
  { id: "dbms", name: "DBMS", fullName: "Database Management Systems", icon: "🗄️" },
  { id: "oop", name: "OOP C++", fullName: "Object Oriented Programming (C++)", icon: "💻" },
  { id: "ai", name: "AI", fullName: "Artificial Intelligence", icon: "🤖" },
  { id: "mad", name: "Mobile App Dev", fullName: "Mobile Application Development", icon: "📱" },
  { id: "infosec", name: "Info Security", fullName: "Information Security", icon: "🔐" },
  { id: "linear-algebra", name: "Linear Algebra", fullName: "Linear Algebra", icon: "📐" }
];

const WEEK_DATA = {
  dbms: {
    1: []
  },
  oop: {
    1: [
      { title: "OOP1", file: "week1/OOP1.pdf" },
      { title: "OOP2", file: "week1/OOP2.pptx" },
      { title: "OOP3", file: "week1/OOP3.pptx" },
      { title: "OOP7", file: "week1/OOP7.pdf" },
      { title: "OOP8 - Array Fundamentals", file: "week1/OOP8 - Array Fundamentals.pdf" },
      { title: "OOP9- Inheritance", file: "week1/OOP9- Inheritance.pdf" }
    ]
  },
  ai: {
    1: [
      { title: "AI_WEEK 1", file: "week1/AI_WEEK 1.pptx" },
      { title: "AI_Week_2 (1)", file: "week1/AI_Week_2 (1).pptx" },
      { title: "AI_Week_3", file: "week1/AI_Week_3.pptx" },
      { title: "AI_Week_4", file: "week1/AI_Week_4.pptx" },
      { title: "AI_Week_5 (1)", file: "week1/AI_Week_5 (1).pptx" },
      { title: "AI_Week_6", file: "week1/AI_Week_6.pptx" }
    ]
  },
  mad: {
    1: []
  },
  infosec: {
    1: []
  },
  "linear-algebra": {
    1: []
  }
};

const RESOURCES = {
  questionBank: {
    title: "Question Bank",
    icon: "📝",
    files: [
      { title: "AI Question Bank", file: "ai_qb.pdf" },
      { title: "DBMS Question Bank", file: "dbms_qb.pdf" },
      { title: "Information Security Question Bank", file: "infosec_qb.pdf" },
      { title: "Mobile App Question Bank", file: "mad_qb.pdf" }
    ]
  },
  mcqsBank: {
    title: "MCQs Bank",
    icon: "✅",
    files: [
      { title: "AI MCQs Bank", file: "ai_mcqs.pdf" },
      { title: "DBMS MCQs Answer Key", file: "dbms_mcqs.pdf" },
      { title: "Information Security MCQs", file: "infosec_mcqs.pdf" },
      { title: "Mobile App MCQs Answer Key", file: "mad_mcqs.pdf" }
    ]
  },
  dateSheet: {
    title: "Date Sheet",
    icon: "📅",
    files: [
      { title: "Midterm Date Sheet", file: "midterm_datesheet.jpeg" }
    ]
  }
};
import { cLabs } from "./cLabs";
import dsa from "./dsa.json";
import { chapterPath } from "./dsaCatalog";
import java from "./javaLessons.json";

export const labSubjects = [
  {
    slug: "c-programming",
    name: "C Programming",
    description: "BCA-102 programs, sample outputs and graphics exercises.",
    items: cLabs.map((lab) => ({
      title: "Lab " + lab.number + " · " + lab.title,
      href: lab.path,
    })),
  },
  {
    slug: "data-structures-and-algorithms",
    name: "Data Structures and Algorithms",
    description: "Step-by-step DSA labs with C, Java and Python examples.",
    items: dsa.filter((topic) => topic.lab).sort((a, b) => a.lab - b.lab).map((topic) => {
      return {
        title: "Lab " + topic.lab + " · " + topic.title,
        href: chapterPath("tu-bca", [0,2,3,5,6,8,9,10,10][topic.lab]) + "#traces",
      };
    }),
  },
  {
    slug: "advanced-java",
    name: "Advanced Java",
    description: "Practical assignments for Swing, JDBC, JavaBeans, web applications and RMI.",
    items: (Object.keys(java) as (keyof typeof java)[]).map((slug, i) => ({
      title: "Lab " + (i + 1) + " · " + ({
        "gui-programming": "GUI programming",
        jdbc: "JDBC",
        javabeans: "JavaBeans",
        "servlets-jsp": "Servlets and JSP",
        rmi: "RMI",
      }[slug] || slug),
      href: "/notes/advanced-java/" + slug + "#lab-assignment",
    })),
  },
  {
    slug: "dbms",
    name: "Database Management Systems",
    description: "SQL practice with tables, joins, views and transactions.",
    items: [{ title: "SQL lab · Count reservations", href: "/notes/dbms/querying-data#sql-lab" }],
  },
];

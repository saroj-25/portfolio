import { bcaUnits } from "./bcaC";
import dsa from "./dsa.json";
import java from "./javaLessons.json";

export const labSubjects = [
  {
    slug: "c-programming",
    name: "C Programming",
    description: "BCA-102 programs, sample outputs and graphics exercises.",
    items: bcaUnits.map((u) => ({
      title: "Chapter " + u.number + " · " + u.title,
      href: "/notes/bca-102/unit-" + u.number + "/lab",
    })),
  },
  {
    slug: "data-structures-and-algorithms",
    name: "Data Structures and Algorithms",
    description: "Step-by-step DSA labs with C, Java and Python examples.",
    items: dsa.filter((topic) => topic.lab).sort((a, b) => a.lab - b.lab).map((topic) => {
      const position = dsa.filter((t) => t.unit === topic.unit).indexOf(topic) + 1;
      return {
        title: "Lab " + topic.lab + " · " + topic.title,
        href: "/notes/data-structures-and-algorithms/" + topic.unit + "#concept-" + position,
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

export const javaTopics: Record<string, {
  title: string; description: string; heading: string; entries: [string,string][];
}> = {
  "gui-programming": {
    title: "Swing GUI Programming Notes | TU BCA 6th Semester",
    description: "TU BCA 6th semester Advanced Java GUI notes on Swing components, container types, layout managers and event handling with Java examples.",
    heading: "Types of Swing components and layout managers",
    entries: [
      ["Swing components", "JLabel displays text, JButton triggers an action, and JTextField accepts a single line of text. Add them to a container such as JPanel."],
      ["Layout manager types", "FlowLayout places components in a row, BorderLayout uses five regions, and GridLayout arranges components in equal-sized cells."],
      ["Event handling", "An ActionListener receives a button action. Update Swing components on the event dispatch thread."],
    ],
  },
  jdbc: {
    title: "JDBC Notes and Driver Types | TU BCA 6th Semester",
    description: "Study TU BCA sixth-semester Advanced Java JDBC driver types, connection steps, Statement vs PreparedStatement, ResultSet and transactions.",
    heading: "Types of JDBC drivers and statements",
    entries: [
      ["Four JDBC driver types", "Type 1 bridges JDBC to ODBC, Type 2 uses native database libraries, Type 3 communicates through middleware, and Type 4 speaks the database protocol directly. Type 4 drivers are common in modern applications."],
      ["JDBC statement types", "Statement executes SQL text, PreparedStatement binds parameters to a SQL statement, and CallableStatement invokes stored procedures."],
      ["Connection steps", "Obtain a Connection, create a statement, execute it, read the ResultSet using next(), and close resources with try-with-resources."],
    ],
  },
  javabeans: {
    title: "JavaBeans Notes and Property Types | TU BCA 6th Semester",
    description: "TU BCA 6th semester Advanced Java JavaBeans notes covering simple, indexed, bound and constrained properties, getters, setters and introspection.",
    heading: "Types of JavaBeans properties",
    entries: [
      ["Simple properties", "A property exposes a value through getter and setter methods such as getName() and setName(). A boolean getter may use isActive()."],
      ["Indexed properties", "An indexed property exposes individual elements by index, such as getMarks(int index)."],
      ["Bound and constrained properties", "A bound property notifies listeners after a change. A constrained property allows a vetoable-change listener to reject a proposed change."],
    ],
  },
  "servlets-jsp": {
    title: "Servlets and JSP Notes | TU BCA 6th Semester",
    description: "TU BCA sixth-semester Advanced Java servlet and JSP notes covering servlet types, lifecycle, GET and POST, sessions and JSP scopes.",
    heading: "Servlet types, methods and JSP scopes",
    entries: [
      ["Servlet classes", "GenericServlet provides a protocol-independent base class. HttpServlet extends it for HTTP and provides methods such as doGet() and doPost()."],
      ["Servlet lifecycle", "The container calls init() once, service() for requests and destroy() before removing the servlet."],
      ["JSP scope types", "Page, request, session and application scopes determine how long an attribute remains available and where it can be read."],
    ],
  },
  rmi: {
    title: "Java RMI Notes and Architecture | TU BCA 6th Semester",
    description: "TU BCA 6th semester Advanced Java RMI notes with remote interfaces, registry, stubs, object passing and remote method call examples.",
    heading: "Components of Java RMI architecture",
    entries: [
      ["Remote interface", "An interface extending java.rmi.Remote declares methods that may throw RemoteException."],
      ["Registry and stub", "The registry binds names to remote references. A client looks up a name and uses the stub to invoke the remote method."],
      ["Passing arguments", "Serializable ordinary objects are passed by value. Exported remote objects are passed by remote reference."],
    ],
  },
};

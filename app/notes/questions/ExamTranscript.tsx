import type { ExamFile } from "@/data/paperLabel";
import styles from "./transcript.module.css";

function Question({ parts, number }: { parts: string[]; number: number }) {
  const blocks = [];
  for (let i = 0; i < parts.length; i++) {
    if (!parts[i].includes(" | ")) {
      blocks.push(<p key={i}>{parts[i]}</p>);
      continue;
    }
    const headers = parts[i].split(" | ");
    const rows = [];
    while (parts[i + 1]?.includes(" | ") && parts[i + 1].split(" | ").length === headers.length) {
      rows.push(parts[++i].split(" | "));
    }
    blocks.push(<div className={styles.scroll} key={i}>
      <table aria-label={"Question " + number + " · " + headers[0]}>
        <thead><tr>{headers.map((cell, j) => <th key={j} scope="col">{cell}</th>)}</tr></thead>
        <tbody>{rows.map(([key, ...cells], j) => <tr key={j}>
          <th scope="row">{key}</th>{cells.map((cell, k) => <td key={k}>{cell}</td>)}
        </tr>)}</tbody>
      </table>
    </div>);
  }
  return <li id={"q-" + number}>{blocks}</li>;
}

export default function ExamTranscript({ paper }: { paper: ExamFile }) {
  if (!paper.questions) return null;
  return <article className={styles.sheet} aria-label="Written questions">
    <p>Three hours · Full marks 60 · Pass marks 24</p>
    <p>This transcript covers the written sections shown in the screenshots. Group A is unavailable.</p>
    {paper.caution && <p className={styles.notice}>{paper.caution}</p>}
    <h2>Group B</h2>
    <p>Attempt six questions for 5 marks each.</p>
    <ol start={2}>{paper.questions.slice(0, 7).map((parts, i) =>
      <Question key={i} number={2 + i} parts={parts} />)}</ol>
    <h2>Group C</h2>
    <p>Attempt two questions for 10 marks each.</p>
    <ol start={9}>{paper.questions.slice(7).map((parts, i) =>
      <Question key={i} number={9 + i} parts={parts} />)}</ol>
    <footer>Transcribed from TU Papers screenshots. Wording lightly edited for readability.</footer>
  </article>;
}

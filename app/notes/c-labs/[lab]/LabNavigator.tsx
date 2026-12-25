"use client";
import { Children, useState, type ReactNode } from "react";

export default function LabNavigator({ titles, children }: { titles: string[]; children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("all");
  const [classView, setClassView] = useState(false);
  const blocks = Children.toArray(children);
  const matches = titles.map((title, i) => ({ title, i }))
    .filter(({ title }) => title.toLowerCase().includes(query.trim().toLowerCase()));
  const active = matches.find(({ i }) => String(i) === selected) || matches[0];
  function choose(value: string) {
    setSelected(value);
    if (value !== "all") setClassView(true);
  }
  return <>
    <div className="reading-controls">
      <div role="group" aria-label="Lab view">
        <button aria-pressed={!classView} onClick={() => { setClassView(false); setSelected("all"); }}>All solutions</button>
        <button aria-pressed={classView} onClick={() => setClassView(true)}>Class view</button>
      </div>
      <label>Filter programs
        <input type="search" value={query} placeholder="Search program titles" onChange={(e) => {
          setQuery(e.target.value); setSelected("all");
        }} />
      </label>
      {classView && <label>Program
        <select value={active ? String(active.i) : ""} onChange={(e) => choose(e.target.value)}>
          {matches.length ? matches.map(({ title, i }) => <option key={i} value={i}>{i + 1}. {title}</option>) : <option value="">No matches</option>}
        </select>
      </label>}
    </div>
    {matches.length === 0 && <p>No matching programs. Try another search.</p>}
    {classView ? active && <>
      <div className="c-step">
        <button disabled={matches.indexOf(active) <= 0} onClick={() => setSelected(String(matches[matches.indexOf(active) - 1].i))}>Previous</button>
        <span aria-live="polite">{matches.indexOf(active) + 1} / {matches.length}</span>
        <button disabled={matches.indexOf(active) >= matches.length - 1} onClick={() => setSelected(String(matches[matches.indexOf(active) + 1].i))}>Next</button>
      </div>
      {blocks[active.i]}
    </> : matches.map(({ i }) => blocks[i])}
  </>;
}

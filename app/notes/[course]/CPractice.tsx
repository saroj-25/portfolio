"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

const tokens =
  /(\/\/.*|"(?:\\.|[^"\\])*"|'.*?'|#include|<stdio\.h>|\b(?:public|private|class|interface|import|extends|implements|new|try|finally|throws|boolean|String|int|double|char|void|return|for|while|do|if|else|struct|FILE|unsigned|static|typedef|enum|union)\b|\b\d+(?:\.\d+)?\b)/g;

export default function CPractice({
  code,
  file,
  input,
}: {
  code: string;
  file?: string;
  input?: string;
}) {
  const [result, setResult] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setResult("Copied");
      setTimeout(() => setResult(""), 2000);
    } catch {
      setResult("Select the code to copy");
    }
  }
  return (
    <div className="c-example">
      <div className="c-toolbar">
        <span>
          {file || (code.includes("main(") ? "C · main.c" : "C · Example")}
        </span>
        <button type="button" onClick={copy} aria-live="polite">
          {result === "Copied" ? <Check size={15} /> : <Copy size={15} />}
          {result || "Copy code"}
        </button>
      </div>
      <pre tabIndex={0} aria-label={file || "C source code"}>
        <code>
          {code.split(tokens).map((part, i) =>
            i % 2 === 0 ? (
              part
            ) : (
              <span
                key={i}
                className={
                  part.startsWith("//")
                    ? "comment"
                    : /^["'<]/.test(part)
                      ? "literal"
                      : /^\d/.test(part)
                        ? "number"
                        : "keyword"
                }
              >
                {part}
              </span>
            ),
          )}
        </code>
      </pre>
      {input && (
        <div className="c-input">
          Sample input &nbsp; <code>{input}</code>
        </div>
      )}
    </div>
  );
}

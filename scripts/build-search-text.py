"""Rebuild searchable text from the site's existing PDFs and scan transcripts.
Requires Poppler's pdftotext. Review OCR against the source scans before publishing.
"""
from pathlib import Path
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"


def load(name):
    return json.loads((ROOT / "data" / name).read_text())


def save(name, value):
    (ROOT / "data" / name).write_text(
        json.dumps(value, ensure_ascii=False, indent=2) + "\n"
    )


def pdf_text(path, separator="\n"):
    result = subprocess.run(
        ["pdftotext", "-layout", str(path), "-"],
        capture_output=True, text=True, check=True,
    )
    return result.stdout.replace("\f", separator).strip()


syllabi = {}
for path in sorted(
    list((PUBLIC / "notes/syllabus").glob("tu-csit-p*.pdf"))
    + list((PUBLIC / "notes/fwu-syllabus").glob("*.pdf"))
):
    text = pdf_text(path, "")
    if len(text) > 160:
        syllabi["/" + str(path.relative_to(PUBLIC))] = text
save("syllabusText.json", syllabi)

ocr = load("scanText.json")
scanned = []
for group in load("pastPapers.json")["sets"]:
    for scan in group:
        pages = ocr.get(scan["id"], [])
        starts = sorted(scan["starts"].items(), key=lambda x: x[1])
        match = re.match(r"^(20\d\d)(.*)$", scan["title"])
        if not match:
            continue
        suffix = re.sub(r"[^a-z0-9]+", "-", match[2].lower()).strip("-")
        year = match[1] + ("-" + suffix if suffix else "")
        for i, (course, start) in enumerate(starts):
            file = f"/notes/question-pdfs/{scan['id']}/{course}.pdf"
            if not (PUBLIC / file.lstrip("/")).exists():
                continue
            end = starts[i + 1][1] - 1 if i + 1 < len(starts) else len(pages)
            selected = []
            for n in range(start - 1, min(end, len(pages))):
                text = pages[n].strip()
                if n > start - 1 and re.search(
                    r"(practical exam|semester end examination)", text[:180], re.I
                ):
                    break
                if text:
                    selected.append(text)
            if selected:
                scanned.append(dict(
                    course=course, year=year, file=file,
                    source="/notes/fwu-exams/" + scan["id"],
                    text="\n\n".join(selected),
                ))
save("fwuScanPapers.json", scanned)

files = []
for group in ["bcaUploads.json", "tuCsitExamUploads.json", "fwuExamUploads.json"]:
    for item in load(group):
        if "file" in item:
            files.append(item["file"])
        else:
            for paper in item["papers"]:
                files.append(f"/notes/exams/bca/{item['course']}-{paper['year']}.pdf")
exams = {}
for file in sorted(set(files)):
    path = PUBLIC / file.lstrip("/")
    if path.exists():
        text = pdf_text(path)
        if len(text) > 250:
            exams[file] = text
save("examPdfText.json", exams)
print(f"Prepared {len(syllabi)} syllabuses, {len(scanned)} scan sections and {len(exams)} exam PDFs.")

"""Extract readable Word paragraphs, tables and embedded images for the exam reader."""
import json
import posixpath
import xml.etree.ElementTree as ET
from pathlib import Path
from zipfile import ZipFile

root = Path(__file__).resolve().parents[1]
out = root / "public/notes/exams/dbms"
ns = {
    "w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
}
w = "{" + ns["w"] + "}"
r = "{" + ns["r"] + "}"
papers = {}
for year in ("2020", "2021"):
    with ZipFile(out / f"tu-bca-dbms-{year}.docx") as z:
        rels = ET.fromstring(z.read("word/_rels/document.xml.rels"))
        images = {}
        for rel in rels:
            if not rel.attrib.get("Type", "").endswith("/image") or rel.attrib.get("TargetMode") == "External":
                continue
            target = posixpath.normpath(posixpath.join("word", rel.attrib["Target"]))
            ext = Path(target).suffix.lower()
            if ext not in (".jpg", ".jpeg", ".png", ".gif"):
                continue
            filename = f"{year}-image-{len(images)+1}{ext}"
            (out / filename).write_bytes(z.read(target))
            images[rel.attrib["Id"]] = "/notes/exams/dbms/" + filename

        def paragraph(el):
            parts = []
            for node in el.iter():
                if node.tag == w + "t":
                    parts.append(node.text or "")
                elif node.tag == w + "tab":
                    parts.append("\t")
                elif node.tag in (w + "br", w + "cr"):
                    parts.append("\n")
            result = []
            if "".join(parts).strip():
                result.append({"type": "paragraph", "text": "".join(parts)})
            for blip in el.iter():
                if blip.tag not in ("{" + ns["a"] + "}blip", "{urn:schemas-microsoft-com:vml}imagedata"):
                    continue
                src = images.get(blip.attrib.get(r + "embed") or blip.attrib.get(r + "id"))
                if src:
                    result.append({"type": "image", "src": src})
            return result

        def blocks(el):
            result = []
            for child in el:
                if child.tag == w + "p":
                    result.extend(paragraph(child))
                elif child.tag == w + "tbl":
                    rows = [[blocks(cell) for cell in row.findall("w:tc", ns)]
                            for row in child.findall("w:tr", ns)]
                    result.append({"type": "table", "rows": rows})
            return result

        body = ET.fromstring(z.read("word/document.xml")).find("w:body", ns)
        papers[year] = blocks(body)
(root / "data/dbmsWordPapers.json").write_text(json.dumps(papers, ensure_ascii=False, indent=2) + "\n")

"""Create printable HTML from extracted Word papers for local Chrome PDF printing."""
import base64
import html
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
papers = json.loads((root / "data/dbmsWordPapers.json").read_text())

def render(blocks):
    parts = []
    for block in blocks:
        if block["type"] == "paragraph":
            parts.append("<p>" + html.escape(block["text"]).replace("\n", "<br>") + "</p>")
        elif block["type"] == "image":
            image = (root / "public" / block["src"].lstrip("/")).read_bytes()
            mime = "image/png" if block["src"].endswith(".png") else "image/jpeg"
            parts.append('<img src="data:' + mime + ';base64,' + base64.b64encode(image).decode() + '">')
        elif block["type"] == "table":
            parts.append("<table>" + "".join("<tr>" + "".join("<td>" + render(cell) + "</td>" for cell in row) + "</tr>" for row in block["rows"]) + "</table>")
    return "".join(parts)

for year, blocks in papers.items():
    doc = """<!doctype html><html><meta charset="utf-8"><style>
    @page{size:A4;margin:18mm}body{font:11pt/1.4 Arial,sans-serif;color:#111}
    p{white-space:pre-wrap;margin:0 0 7pt}table{border-collapse:collapse;max-width:100%}
    td{border:1px solid #777;padding:4pt}img{max-width:100%;max-height:180mm}
    tr,img{break-inside:avoid}</style><body>""" + render(blocks) + "</body></html>"
    Path(f"/tmp/dbms-{year}.html").write_text(doc)

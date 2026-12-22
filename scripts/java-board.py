"""Regenerate board images and the printable course book. Requires Poppler, Pillow, ReportLab and DejaVu fonts."""
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
import json
from PIL import Image
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as metrics
from reportlab.pdfbase.ttfonts import TTFont

root = Path(__file__).resolve().parents[1]
folder = root/'public/notes/advanced-java'
images = folder/'board'
images.mkdir(exist_ok=True)
units = json.loads((root/'data/javaLessons.json').read_text())
guide = json.loads((root/'data/javaBoard.json').read_text())
for name, suffix in [('body',''), ('bold','-Bold'), ('code','Mono')]:
    metrics.registerFont(TTFont(name, 'DejaVuSans'+suffix+'.ttf'))
pdf = Canvas(str(folder/'advanced-java-complete.pdf'), pagesize=(600,850), pageCompression=1)
pdf.setTitle('Advanced Java | Lecture notes and code walkthroughs')
pdf.setAuthor('Saroj Bhandari')

def block(y, text, font='body', size=11, color='#152f47', width=514):
    pdf.setFillColor(color)
    pdf.setFont(font,size)
    for line in text.splitlines():
        words = line.split(' ')
        row = words.pop(0)
        for word in words:
            if metrics.stringWidth(row+' '+word,font,size)>width:
                pdf.drawString(42,y,row)
                y -= size*1.4
                row = word
            else:
                row += ' '+word
        pdf.drawString(42,y,row)
        y -= size*1.4
    return y-7

for n,(slug,unit) in enumerate(units.items(),1):
    spec=guide[slug]
    pdf.bookmarkPage(slug)
    pdf.addOutlineEntry(spec['name'],slug)
    with TemporaryDirectory() as tmp:
        source=next(folder.glob(f'unit-{n}-*.pdf'))
        run(['pdftoppm','-scale-to','1550','-jpeg','-jpegopt','quality=84',str(source),tmp+'/page'],check=True)
        pages=sorted(Path(tmp).glob('*.jpg'))
        assert len(pages)==spec['pages']
        for page,path in enumerate(pages,1):
            image=Image.open(path)
            image.save(images/f'{slug}-{page}.webp',quality=85)
            if str(page) in spec['chapters']:
                key=f'{slug}-{page}'
                pdf.bookmarkPage(key)
                pdf.addOutlineEntry(spec['chapters'][str(page)],key,1)
            pdf.drawImage(str(path),0,0,600,850,preserveAspectRatio=True)
            pdf.showPage()
    for i,e in enumerate(unit['items']):
        key=f'{slug}-code-{i}'
        pdf.bookmarkPage(key)
        pdf.addOutlineEntry(e['title'],key,1)
        block(804,f"UNIT {n}    /    {spec['name'].upper()}     •     EXAMPLE {i+1} OF 6",'bold',10,'#11685c')
        y=block(765,e['title'],'bold',23)
        y=block(y,e['definition'])
        y=block(y,e['question'],'bold',11)
        y=block(y,unit['setup'],'body',9)
        y=block(y,e['file'],'bold',10,'#11685c')
        size=min(10,510/max(metrics.stringWidth(l,'code',1) for l in e['code'].splitlines()))
        pdf.setFont('code',size)
        for line in e['code'].splitlines():
            pdf.drawString(42,y,line)
            y-=size*1.35
        y=block(y-12,'WALKTHROUGH','bold',10,'#11685c')
        y=block(y,spec['explain'][i]+' '+e['why'])
        y=block(y,'OUTPUT    '+e['output'],'bold',11)
        assert y>32,(key,y)
        block(24,'Saroj Bhandari     /     sarojbhandari100.com.np                                          CACS354','body',9)
        pdf.showPage()
pdf.save()

# Text view keeps diagrams available via the matching page in Slide view.
transcripts = {}
for n,slug in enumerate(units,1):
    source=next(folder.glob(f'unit-{n}-*.pdf'))
    raw=run(['pdftotext','-layout',str(source),'-'],capture_output=True,text=True,check=True).stdout
    pages=[p.replace(chr(0x200b),'').replace('Saroj Bhandari | Advance Java','').strip() for p in raw.split(chr(12))[:-1]]
    assert len(pages)==guide[slug]['pages']
    transcripts[slug]=pages
(root/'data/javaText.json').write_text(json.dumps(transcripts,ensure_ascii=False,indent=2)+'\n')

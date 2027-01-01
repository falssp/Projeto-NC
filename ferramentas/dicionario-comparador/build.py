"""Gera gas/Index.html (Web App) a partir de index.html + core.js + xlsx-reader.js + app.js."""
import pathlib
d = pathlib.Path(__file__).resolve().parent
h = (d / 'index.html').read_text(encoding='utf-8')
h = '\n'.join(l for l in h.split('\n') if 'Content-Security-Policy' not in l)
h = h.replace(' · <a href="../grasp-naming/grasp-naming.html">Estrutura de naming</a>', '')
h = h.replace('Tudo roda no seu navegador: nada é enviado.', 'Só leitura: nada é escrito nas planilhas.')
h = h.replace('<script src="exceljs.min.js"></script>', '<script src="https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js"></script>')
for f in ['pdf.min.js', 'pdf.worker.min.js']:
    h = h.replace('<script src="%s"></script>' % f, '<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/%s"></script>' % f)
for f in ['core.js', 'xlsx-reader.js', 'readers.js', 'app.js']:
    js = (d / f).read_text(encoding='utf-8').replace('</script', '<\\/script')
    h = h.replace('<script src="%s"></script>' % f, '<script>\n' + js + '\n</script>')
(d / 'gas' / 'Index.html').write_text(h, encoding='utf-8')

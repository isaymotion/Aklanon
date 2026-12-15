#!/usr/bin/env python3
"""Ad-hoc lookups in the OCR of the Zorc grammar and the Salas Reyes dictionary (0.4.1).
Run from the dev-tools root:
  python3 -I tools/ocr_lookup.py w 4 pageaom saeanhon        # headword search, OCR-noise tolerant (uses verify_dict.pat)
  python3 -I tools/ocr_lookup.py re 6 '\\bburden' '\\bworr(y|ied)'   # regex, e.g. on the English gloss
  python3 -I tools/ocr_lookup.py page D10831 G8117            # OCR LINE number -> PDF page and SR ~p. / Z p.
Output lines Dnnnn / Gnnnn are OCR line numbers (not pages; verify_dict.py prints pages).
SR ~p. = PDF page - 4; Z p. = PDF page - 17."""
import sys, re, os, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__)); O = os.path.join(HERE, '..', 'sources', 'ocr')
DF, GF = 'ED145704-dictionary-ocr.txt', 'ED145705-grammar-ocr.txt'
def lines(f): return open(os.path.join(O, f), errors='ignore').read().split('\n')
def page(f, ln):
    for l in reversed(lines(f)[:ln]):
        m = re.search(r'=== PDF PAGE (\d+) ===', l)
        if m: return int(m.group(1))
mode = sys.argv[1]
if mode == 'page':
    for a in sys.argv[2:]:
        k, ln = a[0], int(a[1:]); p = page(DF if k == 'D' else GF, ln)
        print(a, 'PDF', p, ('SR ~p. %d' % (p - 4)) if k == 'D' else ('Z p. %d' % (p - 17)))
    sys.exit()
spec = importlib.util.spec_from_file_location('v', os.path.join(HERE, 'verify_dict.py')); v = importlib.util.module_from_spec(spec); spec.loader.exec_module(v)
D, G = lines(DF), lines(GF); n = int(sys.argv[2])
for w in sys.argv[3:]:
    p = re.compile(w, re.I) if mode == 're' else re.compile(r'(?<![a-z])' + v.pat(w) + r'(?![a-z])', re.I)
    hd = [(i + 1, l) for i, l in enumerate(D) if p.search(l)]; hg = [(i + 1, l) for i, l in enumerate(G) if p.search(l)]
    print(f'=== {w}: D{len(hd)} G{len(hg)}')
    for i, l in hd[:n]: print(f'  D{i}: {l.strip()[:110]}')
    for i, l in hg[:max(2, n // 2)]: print(f'  G{i}: {l.strip()[:110]}')

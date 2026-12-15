# dev-tools branch (not published)
- `HANDOFF.md` — how to continue the project in a fresh chat.
- `sources/zorc-grammar-notes.md`, `sources/zorc-dict.md` — extraction notes from the public-domain Zorc grammar (ERIC ED145705) and dictionary (ED145704), made through a summarising fetcher over poor OCR; partial and unverified. Replace with proper OCR once the PDFs are attached.
- `tools/smoke_test.py` — run against a local `python3 -m http.server 8123` from the main-branch checkout.

## tools/qa (Playwright helpers; server on port 8123 from the main checkout)
- `route_text.py '#/route' …` prints the visible text of each route (first 700 chars).
- `screenshots.py '#/route' …` saves 390 px screenshots to /tmp/shot0.png, shot1.png …
- `lesson_pdf.py <lesson id>` downloads a lesson handout PDF to /tmp/<id>.pdf (check with pdftotext / pdftoppm).
- `numplay.py` plays the #/numbers quiz and clinic tabs at 390 and 1280 px; screenshots to /tmp/numbers-*.png.
- `new_drills.py [fixture]` exercises transform, pairs, context, unit review and gap sets; with an argument it injects `fixture.js` (fake data) first.

- `tools/unlisted_words.js <app clone> [section ids…]` (0.3.2): prints the tokens in those sections' Aklanon phrase and reply lines that are not dictionary headwords or roots; feed doubtful roots to verify_dict.py.
- `tools/ocr_lookup.py` (0.4.1): `w N word…` noise-tolerant headword search in both OCR files, `re N regex…` (e.g. on English glosses), `page D<line>|G<line>` → PDF page and SR ~p. / Z p. Run with `python3 -I` from the dev-tools root.

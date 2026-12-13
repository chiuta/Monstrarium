# Changelog

## Nepublicat

- Generatorul de monștri: codul partajabil lipit cu ghilimele, spații sau punct la capete este acceptat, iar Enter în câmpul de cod îl încarcă (ca butonul „Încarcă”); validarea strictă a codului rămâne neschimbată. Test nou `tests/code-paste.test.mjs`.

## 2.4.5 — 2026-12-13

SEO: adresă canonică pe domeniul propriu, Open Graph și Twitter complete, JSON-LD, robots.txt și sitemap.xml; adresa site-ului din previzualizări și din linkurile de distribuire (index.html și paginile m/) este acum https://monstrarium.chiuta.ro/ (set-site.sh); descrierea paginii în română.

## 2.4.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.4.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.4.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.4.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 2.4.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 2.3.10 — 2026-11-15

- Corectat: pe telefoane, butoanele de limbă nu mai ating bara de zoom din dreapta (rândul lasă liber culoarul barei).

## 2.3.9 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.3.2 — 2026-11-03

Destinații «Trimite către…» pentru pașaportul de învățare: adăugate FENARIUM și MENSURA (registrul de aplicații-țintă reinjectat din hub).

## 2.3.1 — 2026-11-03

Pașaport de învățare comun (FFF): „Notează în pașaport”, repetări eșalonate, export/import passport/fff și certificat tipărabil auto-declarat; local, fără server.

## 2.3.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.3.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 2.2.0 — 27.10.2026 (previous: 2.1.0)
- New: two **blank printable sheets** in the Album tab: an **attendance sheet** (No., name, age, notes such as allergies/contact person, signature; one row per participant, at least 12; names are pre-filled from the Diplomas tab if you entered them) and a **parade ballot** (5 categories: funniest, most creative, friendliest, most "scary" (for fun), most colourful; plus the numbered list of the monsters in the parade). Printing shows only the sheet; nothing written on paper is stored by the app, and no personal data is saved by these sheets. In 8 languages (RO and EN written; fr/it/es/pt/de/hu automatic translations, not checked by native speakers).
- New test `tests/sheets.test.mjs` (29 checks: both sheets in all 8 languages, print-only visibility, cleanup after printing, 0 page errors, 0 network requests). Existing `safety.test.mjs` 20/20 and `album.test.mjs` 19/19 (the same 19 as on 2.1.0).
- Not done: a consent/privacy form (legal wording would need an expert; the attendance sheet makes no legal claim); testing on real printers.

## 2.1.0 — 27.10.2026 (previous: 2.0.0)
- New: **materials safety sheet** (Schedule tab, printable with the Print button): glue, paint and markers, scissors, hot-glue gun and cutter, small parts, sticks and cut edges, bags and yarn, packaging, allergies and first aid; with a clear note that it is an indicative guide, not a certification. In 8 languages (automatic translations, not checked by native speakers).
- New: **recommended age** tag ("from 3 / 6 / 10 years") on every monster sheet (Bestiary and generated monsters), derived from the app's own difficulty-per-age-band rules (3–5 → easy, 6–9 → up to medium, 10–13 and 14+ → up to harder). Indicative.
- Documentation: "Status: stable · Offline: complete" in all READMEs; README sections on safety and age (EN, RO).
- The printable participant cards, diplomas and album sheets already existed (2.0.0).
- Not done: a safety review by a child-safety or occupational-safety expert; the content is the author's practical guidance.


## 2.0.0 — 26.10.2026
- Workshop album: a printable sheet per participant (name, materials, sound, code) and the Parade of all monsters exported for projection through FASCICUL (`.fascicul.json`, 40 monsters per board).

## 1.7.1 — 26.10.2026
- fff-kit 1.2.0: Transparency label (tap the version), `.fff.json` backup/restore, FFF.store. Saved settings migrate automatically from the old `monstrarium` key to `monstrarium.state`.
- Security: Content-Security-Policy now uses a script hash instead of `unsafe-inline`; `app.json` declares zero external requests.

## 1.7 — 26.10.2026
- Sounds: every monster (and generated ones) roars; an original hummed Halloween / Halo Fest tune per monster; 4 age levels of fierceness; Web Audio, fully offline.
- 3D: rotatable WebGL model of every monster (drag, pinch, wheel, keyboard).
- Educational game: mixed quiz, memory, guess-by-sound over the 50 monsters plus generated ones; age-adapted; best scores saved locally.

- Phone, tablet and desktop layouts; safe-area (notch) support; touch targets; Safari/iOS audio unlock; fullscreen fallbacks; PNG app icons for home-screen install.
- Every series has 10 children at the table (all age profiles).
- Materials plan corrected: per-child rates for egg cartons, yarn, corrugated card, tubes and sticks now cover real usage (verified with 288 scenarios, zero shortages); batch generator repairs shortages; "Complete card" opens scrolled to its top; two-step collection reset.
- Age selector adapts everything: difficulty, minutes per series, helpers ratio, seats, spare margin, game rounds/choices/pool, sounds, tune tempo, animation and 3D speed. Share button scrolls to the sharing area.
- Hardening: strict Content-Security-Policy (no network), sanitized saved settings, Back button closes the viewer, volume control, quiet-corner sound-safety rule, sound-free game fallback, WebGL context cleanup.
- Accessibility & standards: WCAG AA contrast in light and dark (automatically scanned), skip link, focus management and inert background in the viewer, forced-colors / prefers-contrast support, automatic 3D camera framing.

## 1.6
- Full-screen animation of every monster's trick (16 tricks); unique anchor links (#m-name, #c=code); share panel (WhatsApp, Telegram, Facebook, X, LinkedIn, Reddit, e-mail, native share, PNG image) with a call to build more similar copies; per-monster preview pages m/<lang>/<monster>.html with Open Graph images.

## 1.5
- Monster generator: editor with locks, mutation, Bestiary remix, shareable code; batch generator with maximal-variety selection (up to 500 distinct monsters), difficulty/time filters, collected-materials mode, shortage report, CSV export.

## 1.4
- Parade of all 50 monsters as the front page.
- Total materials listed for every monster (Bestiary and generated cards).
- READMEs and monster catalogs in 8 languages; MIT license; manifest + service worker for offline install.

## 1.3
- Bestiary grows to 50 original designs; new body shapes (ball, wide, segmented) and details (hat, eye stalks, fins, beard).

## 1.2
- 30-design bestiary, richer generator.

## 1.1
- Single table in series, 4-day collection plan, lean mode with substitutes.

## 1.0
- First release.

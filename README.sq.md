# 👾 MONSTRARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Punishte përbindëshash nga materiale të ricikluara — planifikues + bestiar me 50 përbindësha origjinalë, në një skedar të vetëm HTML jashtë linje.**

_Versioni: 2.1.0 · Përditësimi i fundit: 27.10.2026_

_Statusi: i qëndrueshëm · Jashtë linje: plotësisht_

## Çfarë është

MONSTRARIUM llogarit vetë cilat materiale të ricikluara duhen mbledhur për një punishte përbindëshash me të paktën 50 fëmijë — askush nuk i siguron materialet dhe organizatori ka vetëm 4 ditë t'i mbledhë nga një zonë e vogël lokale. Faqja e parë është një paradë e të 50 përbindëshave.

## Veçoritë

- **Parada** — faqja e parë: të gjithë përbindëshat marshojnë; prekni njërin për të hapur kartën e tij.
- **Plani** — numri i fëmijëve, seritë në një tavolinë, ndihmësit, thasët 120 L, udhëtimet me makinë; një listë kontrolli përgatitjeje për 4 ditë.
- **Materialet** — sasitë, zëvendësuesit (mënyra kursimtare), numëruesit e mbledhjes dhe një mesazh për dhuruesit gati për dërgim.
- **Orari** — fazat e punishtes, seritë në një tavolinë, zonat, rregullat e sigurisë.
- **Bestiari** — 50 përbindësha origjinalë; secili rendit pjesët e tij dhe totalin e të gjitha materialeve.
- **Përbindëshat** — një përbindësh unik për çdo fëmijë, karta të printueshme me listën e materialeve.
- **Gjeneratori i përbindëshave** — redaktues me kyçje (🔒), mutacione, remikse të Bestiarit dhe një kod për ndarje; për të gjithë fëmijët krijon deri në 500 përbindësha të ndryshëm, sipas vështirësisë ose kohës, duke përdorur vetëm materialet që keni mbledhur, me raport mungesash dhe eksport CSV.
- **Truket në ekran të plotë** — çdo përbindësh e kryen trukun e tij në një animacion në ekran të plotë (16 truke); secili ka një lidhje-spirancë unike (`index.html#m-bocan`) dhe butona ndarjeje për WhatsApp, Telegram, Facebook, X, LinkedIn, Reddit dhe e-mail, me tekst, imazh paraprak dhe një ftesë për të ndërtuar më shumë kopje të ngjashme.
- **Diplomat** — të printueshme, me emra ose bosh.
- **Albumi (v2.0.0)** — një fletë e printueshme për çdo pjesëmarrës (emrat nga skeda Diplomat, përbindëshi nga skeda Përbindëshat): emri, materialet me sasi, tingulli (përshkrim + frekuencë) dhe kodi; 2 fletë për faqe A4. „Eksporto Paradën për FASCICUL" shkarkon skedarë `.fascicul.json` (40 përbindësha për tabelë, me emra) që hapen në FASCICUL (Screen → 📂 Session) dhe projektohen; me më shumë se 40 përbindësha, disa skedarë hapen një pas një.
- **Tinguj dhe melodi** — çdo përbindësh (dhe çdo i gjeneruar) buçet dhe zumëron një melodi origjinale për Halloween / Halo Fest; 4 nivele „egërsie" të përshtatura me moshën (3–5, 6–9, 10–13, 14+).
- **3D** — një model 3D i rrotullueshëm i çdo përbindëshi (WebGL, pa biblioteka).
- **Lojë edukative** — kuiz i përzier, memorie dhe „gjeje nga tingulli" me 50 përbindëshat plus ata të gjeneruarit.
- 8 gjuhë, pa gjurmim, pa kërkesa të jashtme, punon jashtë linje, printim i pastër.

## Siguria dhe mosha e rekomanduar (2.1.0)

- **Fleta e sigurisë së materialeve** (skeda Orari, e printueshme me butonin Printo): rregulla të shkurtra për ngjitësin PVA, bojën dhe markerët, gërshërët me majë të rrumbullakët, pistoletën e ngjitësit të nxehtë dhe prerësen (vetëm për të rritur), pjesët e vogla (jo për nën 3 vjeç), shkopinjtë dhe skajet e prera, thasët plastikë dhe fillin, ambalazhin, alergjitë dhe ndihmën e parë. Është një **udhëzues orientues nga autori**, jo certifikim: nuk zëvendëson vlerësimin e riskut nga organizatori as rregullat e vendit, të sigurimit apo të ligjit, dhe nuk është shqyrtuar nga ekspert sigurie.
- **Mosha e rekomanduar** në çdo fletë përbindëshi („nga 3 / 6 / 10 vjeç"): nxjerrë nga rregullat e vetë aplikacionit (kufiri i vështirësisë sipas grupmoshës: 3–5 e lehtë, 6–9 deri në mesatare, 10–13 dhe 14+ deri në më të vështirë). Orientuese; zgjedhësi i moshës vazhdon të përshtatë gjithë planin (vështirësinë, minutat, raportin e ndihmësve, tingujt).
- Fletë të printueshme për punishtet e fëmijëve ekzistonin tashmë: kartat e përbindëshave me listën e materialeve (skeda Përbindëshat), diplomat dhe albumi i pjesëmarrësve (një fletë për pjesëmarrës).
- Përkthimet e teksteve të reja janë automatike dhe nuk janë kontrolluar nga folës amtarë.

## Fillim i shpejtë

1. Hapni `index.html` në një shfletues (ose faqen në GitHub Pages).
2. Zgjidhni një gjuhë, pastaj futni numrin e fëmijëve dhe të vendeve në tavolina te **Plani**.
3. Ndiqni listën e kontrollit 4-ditore te **Plani** dhe shënoni te **Materialet** çfarë keni mbledhur.
4. Printoni kartat dhe diplomat nga **Përbindëshat** dhe **Diplomat**.

## Publikimi në GitHub Pages

1. Ngarkoni gjithçka në një depo (p.sh. `monstrarium`) dhe aktivizoni **Settings → Pages**.
2. Për pamjet paraprake të ndarjes, adresa e faqes duhet të përputhet me atë në skedarë (`https://chiuta.github.io/monstrarium/`). Nëse ndryshon: `./set-site.sh https://your-address/`.
3. Lidhjet `m/<lang>/<monster>.html` mbajnë një imazh paraprak dhe tekst dhe i dërgojnë vizitorët drejt e te animacioni i përbindëshit. Përbindëshat e gjeneruar ndahen me lidhjen-spirancë (`#c=code`) dhe imazhin PNG të krijuar në aplikacion.

## 👾 Katalogu i 50 përbindëshave me materialet e secilit

→ [MONSTERS.md](MONSTERS.md)

## Privatësia

Pa gjurmim, pa llogari, pa kërkesa drejt serverëve të jashtëm. Cilësimet dhe numëruesit tuaj mbeten në shfletuesin tuaj (localStorage).

## Licenca

MIT — © 2026 Alexandru-Ionuț Chiuță (Alexio).

## Mbështetni projektin

[☕ Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings)

## Fletë të bardha të printueshme (2.2.0)

Skeda **Albumi** tani ofron edhe një **fletë prania** dhe një **fletëvotim për paradën** (5 kategori zbavitëse plus listën e numëruar të përbindëshave të paradës). Janë formularë të thjeshtë letre: aplikacioni nuk ruan asgjë nga ajo që shkruhet mbi to dhe nuk mbartin formulime ligjore (nuk jepet formular pëlqimi). 8 gjuhë; fr/it/es/pt/de/hu janë përkthime automatike. Nuk është testuar në printera të vërtetë.

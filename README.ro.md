# 👾 MONSTRARIUM

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Atelier de monștri din materiale reciclate — planificator + bestiar cu 50 de monștri originali, într-un singur fișier HTML, offline.**

_Versiune: 2.1.0 · Ultima actualizare: 27.10.2026_

_Stare: stabil · Offline: complet_

## Ce este

MONSTRARIUM calculează singur ce materiale reciclate trebuie strânse pentru un atelier de monștri cu cel puțin 50 de copii — nimeni nu îți dă materialele, iar organizatorul are doar 4 zile să le adune dintr-o zonă restrânsă. Prima pagină este o paradă a celor 50 de monștri.

## Funcții

- **Paradă** — prima pagină: toți monștrii în marș; atinge unul ca să-i vezi fișa.
- **Plan** — numărul de copii, serii la o singură masă, voluntari, saci de 120 L, drumuri cu mașina; listă de pregătire pe 4 zile.
- **Materiale** — listă cu cantități, înlocuitori (mod economic), contoare de strâns și mesaj gata de trimis pentru donatori.
- **Program** — fazele atelierului, serii pe o masă, zone, reguli de siguranță.
- **Bestiar** — 50 de monștri originali; la fiecare: materialele pe piese și totalul materialelor.
- **Monștri** — un monstru unic pentru fiecare copil, cu cartonașe de tipărit și lista de materiale.
- **Generator de monștri** — editor cu blocări (🔒), mutații, remix din Bestiar și cod partajabil; pentru toți copiii creează până la 500 de monștri, toți diferiți, pe dificultate sau timp, doar din materialele strânse, cu raport de lipsuri și export CSV.
- **Trucul în ecran complet** — fiecare monstru își face trucul într-o animație pe tot ecranul (16 trucuri); are link unic cu ancoră (`index.html#m-bocan`) și buton de distribuire pe WhatsApp, Telegram, Facebook, X, LinkedIn, Reddit, e-mail, cu text, imagine de previzualizare și îndemnul de a construi mai multe exemplare asemănătoare.
- **Diplome** — pentru tipărit, cu nume sau goale.
- **Album (v2.0.0)** — câte o fișă tipăribilă pentru fiecare participant (numele din fila Diplome, monstrul din fila Monștri): nume, materiale cu cantități, sunet (descriere + frecvență) și cod; 2 fișe pe pagină A4. „Exportă Parada pentru FASCICUL” descarcă fișiere `.fascicul.json` (40 de monștri pe tablă, cu numele) care se deschid în FASCICUL (Ecran → 📂 Sesiune) și se proiectează; peste 40 de monștri, mai multe fișiere, de deschis pe rând.
- **Sunete și melodii** — fiecare monstru (și cei generați) răgește și fredonează o melodie originală de Halloween / Halo Fest; 4 niveluri de «fioros» potrivite vârstei (3–5, 6–9, 10–13, 14+).
- **3D** — model 3D rotativ pentru fiecare monstru (WebGL, fără biblioteci).
- **Joc educațional** — quiz mixt, memorie și «ghicește după sunet» cu cei 50 de monștri plus cei generați.
- 8 limbi, fără urmărire, fără cereri externe, funcționează offline, tipărire curată.

## Siguranță și vârstă recomandată (2.1.0)

- **Fișă de siguranță a materialelor** (fila Program, tipăribilă cu butonul Tipărește): reguli scurte pentru lipici PVA, vopsea și carioci, foarfece cu vârf rotunjit, pistolul de lipit la cald și cutter (doar adulți), piese mici (nu sub 3 ani), bețe și margini tăiate, pungi de plastic și lână, ambalaje, alergii și prim ajutor. Este un **ghid orientativ al autorului**, nu o certificare: nu înlocuiește evaluarea de risc a organizatorului și nici regulile locului, ale asigurării sau ale legii, și nu a fost revizuit de un specialist în siguranță.
- **Vârsta recomandată** pe fiecare fișă de monstru („de la 3 / 6 / 10 ani”): rezultă din regulile proprii ale aplicației (dificultate maximă pe grupă: 3–5 ușor, 6–9 până la mediu, 10–13 și 14+ până la mai greu). Orientativ; selectorul de vârstă adaptează în continuare tot planul (dificultate, minute, raport ajutoare, sunete).
- Fișele tipăribile pentru ateliere cu copii existau deja: cartonașele monștrilor cu lista de materiale (fila Monștri), diplomele și albumul participanților (o fișă per participant).
- Traducerile textelor noi sunt automate și nu au fost verificate de vorbitori nativi.

## Pornire rapidă

1. Deschide `index.html` într-un browser (sau pagina publicată pe GitHub Pages).
2. Alege limba, apoi completează în **Plan** numărul de copii și locurile la masă.
3. Urmează lista pe 4 zile din **Plan** și bifează în **Materiale** ce ai strâns.
4. Tipărește cartonașele și diplomele din **Monștri** și **Diplome**.

## Publicare pe GitHub Pages

1. Încarcă tot conținutul într-un repo (de ex. `monstrarium`) și activează **Settings → Pages**.
2. Pentru previzualizări la distribuire, adresa site-ului trebuie să fie cea din fișiere (`https://chiuta.github.io/monstrarium/`). Dacă e alta: `./set-site.sh https://adresa-ta/`.
3. Linkurile `m/<limbă>/<monstru>.html` au imagine și text de previzualizare și te duc automat la animația monstrului. Monștrii generați se distribuie cu linkul cu ancoră (`#c=cod`) și cu imaginea PNG din aplicație.

## 👾 Catalogul celor 50 de monștri, cu materialele fiecăruia

→ [MONSTERS.ro.md](MONSTERS.ro.md)

## Confidențialitate

Nicio urmărire, niciun cont, nicio cerere către servere externe. Datele (setări, contoare) rămân în browserul tău (localStorage).

## Licență

Apache-2.0 — © 2026 Alexandru-Ionuț Chiuță (Alexio).

## Susține proiectul

[☕ Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings)

## Foi goale de tipărit (2.2.0)

Fila **Album** oferă acum și o **foaie de prezență** și un **buletin de vot pentru paradă** (5 categorii de joacă plus lista numerotată a monștrilor din paradă). Sunt formulare simple pe hârtie: aplicația nu salvează nimic din ce se scrie pe ele și nu conțin formulări juridice (nu e oferit niciun formular de acord). 8 limbi; fr/it/es/pt/de/hu sunt traduceri automate. Netestate pe imprimante reale.

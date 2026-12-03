# 👾 MONSTRARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Dielňa príšer z recyklovaných materiálov — plánovač + bestiár 50 originálnych príšer v jedinom offline HTML súbore.**

_Verzia: 2.1.0 · Posledná aktualizácia: 27.10.2026_

_Stav: stabilná · Offline: úplne_

## Čo to je

MONSTRARIUM si samo vypočíta, aké recyklované materiály treba zozbierať pre dielňu príšer s najmenej 50 deťmi — nikto materiály nezabezpečuje a organizátor má len 4 dni na ich zhromaždenie z malej miestnej oblasti. Prvou stránkou je prehliadka všetkých 50 príšer.

## Funkcie

- **Prehliadka** — úvodná stránka: všetky príšery pochodujú; klepnutím na jednu otvoríte jej kartu.
- **Plán** — počet detí, série pri jednom stole, pomocníci, 120 L vrecia, cesty autom; kontrolný zoznam prípravy na 4 dni.
- **Materiály** — množstvá, náhrady (úsporný režim), počítadlá zbierania a hotová správa pre darcov na odoslanie.
- **Rozvrh** — fázy dielne, série pri jednom stole, zóny, bezpečnostné pravidlá.
- **Bestiár** — 50 originálnych príšer; každá uvádza svoje súčasti a súčet všetkých materiálov.
- **Príšery** — jedinečná príšera pre každé dieťa, tlačiteľné karty so zoznamom materiálov.
- **Generátor príšer** — editor so zámkami (🔒), mutáciami, remixmi z Bestiára a zdieľateľným kódom; pre všetky deti vytvorí až 500 rôznych príšer podľa náročnosti alebo času, len z materiálov, ktoré ste zozbierali, so správou o nedostatku a exportom do CSV.
- **Triky na celú obrazovku** — každá príšera predvedie svoj trik v animácii na celú obrazovku (16 trikov); každý má jedinečný odkaz-kotvu (`index.html#m-bocan`) a tlačidlá na zdieľanie cez WhatsApp, Telegram, Facebook, X, LinkedIn, Reddit a e-mail, s textom, náhľadovým obrázkom a výzvou vytvoriť ďalšie podobné kópie.
- **Diplomy** — na tlač, s menami alebo prázdne.
- **Album (v2.0.0)** — jeden tlačiteľný list na účastníka (mená z karty Diplomy, príšera z karty Príšery): meno, materiály s množstvami, zvuk (popis + frekvencia) a kód; 2 listy na stranu A4. „Exportovať Prehliadku pre FASCICUL" stiahne súbory `.fascicul.json` (40 príšer na tabuľu, s menami), ktoré sa otvoria vo FASCICUL (Screen → 📂 Session) a premietajú sa; pri viac ako 40 príšerách sa niekoľko súborov otvára jeden po druhom.
- **Zvuky a melódie** — každá príšera (aj každá vygenerovaná) revie a pobrukuje originálnu melódiu pre Halloween / Halo Fest; 4 úrovne „strašnosti" prispôsobené veku (3–5, 6–9, 10–13, 14+).
- **3D** — otočný 3D model každej príšery (WebGL, bez knižníc).
- **Náučná hra** — zmiešaný kvíz, pexeso a „hádaj podľa zvuku" s 50 príšerami plus vygenerovanými.
- 8 jazykov, bez sledovania, bez externých požiadaviek, funguje offline, čistá tlač.

## Bezpečnosť a odporúčaný vek (2.1.0)

- **Bezpečnostný list materiálov** (karta Rozvrh, tlačiteľný tlačidlom Tlačiť): stručné pravidlá pre PVA lepidlo, farby a fixky, nožnice so zaoblenou špičkou, tavnú pištoľ a rezák (len pre dospelých), drobné súčasti (nie pre deti do 3 rokov), paličky a ostré hrany, plastové vrecia a priadzu, obaly, alergie a prvú pomoc. Ide o **orientačného sprievodcu od autora**, nie certifikáciu: nenahrádza organizátorovo posúdenie rizík ani pravidlá miesta konania, poistenia či zákona a neskontroloval ho odborník na bezpečnosť.
- **Odporúčaný vek** na každej karte príšery („od 3 / 6 / 10 rokov"): odvodený z vlastných pravidiel aplikácie (strop náročnosti podľa vekovej skupiny: 3–5 ľahké, 6–9 po stredne náročné, 10–13 a 14+ po náročnejšie). Orientačné; výber veku stále prispôsobuje celý plán (náročnosť, minúty, pomer pomocníkov, zvuky).
- Tlačiteľné listy pre detské dielne už existovali: karty príšer so zoznamom materiálov (karta Príšery), diplomy a album účastníkov (jeden list na účastníka).
- Preklady nových textov sú automatické a nekontrolovali ich rodení hovoriaci.

## Rýchly štart

1. Otvorte `index.html` v prehliadači (alebo stránku na GitHub Pages).
2. Vyberte jazyk, potom v **Pláne** zadajte počet detí a miest pri stole.
3. Postupujte podľa 4-dňového kontrolného zoznamu v **Pláne** a v **Materiáloch** odškrtávajte, čo ste zozbierali.
4. Vytlačte karty a diplomy z **Príšer** a **Diplomov**.

## Zverejnenie na GitHub Pages

1. Nahrajte všetko do repozitára (napr. `monstrarium`) a povoľte **Settings → Pages**.
2. Aby fungovali náhľady pri zdieľaní, adresa stránky sa musí zhodovať s tou v súboroch (`https://chiuta.github.io/monstrarium/`). Ak sa líši: `./set-site.sh https://your-address/`.
3. Odkazy `m/<lang>/<monster>.html` nesú náhľadový obrázok a text a posielajú návštevníkov priamo na animáciu príšery. Vygenerované príšery sa zdieľajú odkazom-kotvou (`#c=code`) a obrázkom PNG vytvoreným v aplikácii.

## 👾 Katalóg 50 príšer s materiálmi každej z nich

→ [MONSTERS.md](MONSTERS.md)

## Súkromie

Bez sledovania, bez účtov, bez požiadaviek na externé servery. Vaše nastavenia a počítadlá zostávajú vo vašom prehliadači (localStorage).

## Licencia

MIT — © 2026 Alexandru-Ionuț Chiuță (Alexio).

## Podporte projekt

[☕ Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings)

## Prázdne tlačiteľné listy (2.2.0)

Karta **Album** teraz ponúka aj **prezenčnú listinu** a **hlasovací lístok prehliadky** (5 zábavných kategórií plus očíslovaný zoznam príšer z prehliadky). Ide o obyčajné papierové formuláre: aplikácia neukladá nič, čo sa na ne napíše, a neobsahujú žiadne právne formulácie (nie je priložený súhlas). 8 jazykov; fr/it/es/pt/de/hu sú automatické preklady. Netestované na reálnych tlačiarňach.

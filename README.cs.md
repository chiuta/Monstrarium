# 👾 MONSTRARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Dílna příšer z recyklovaných materiálů — plánovač + bestiář 50 originálních příšer v jediném offline HTML souboru.**

_Verze: 2.1.0 · Poslední aktualizace: 27.10.2026_

_Stav: stabilní · Offline: úplně_

## Co to je

MONSTRARIUM si samo spočítá, jaké recyklované materiály je třeba nasbírat pro dílnu příšer s nejméně 50 dětmi — nikdo materiály nedodává a organizátor má jen 4 dny na jejich shromáždění z malé místní oblasti. První stránkou je přehlídka všech 50 příšer.

## Funkce

- **Přehlídka** — úvodní stránka: všechny příšery pochodují; klepnutím na jednu otevřete její kartu.
- **Plán** — počet dětí, série u jednoho stolu, pomocníci, pytle 120 L, jízdy autem; kontrolní seznam přípravy na 4 dny.
- **Materiály** — množství, náhrady (úsporný režim), počítadla sběru a hotová zpráva pro dárce k odeslání.
- **Harmonogram** — fáze dílny, série u jednoho stolu, zóny, bezpečnostní pravidla.
- **Bestiář** — 50 originálních příšer; každá uvádí své součásti a součet všech materiálů.
- **Příšery** — jedinečná příšera pro každé dítě, tisknutelné karty se seznamem materiálů.
- **Generátor příšer** — editor se zámky (🔒), mutacemi, remixy z Bestiáře a sdílitelným kódem; pro všechny děti vytvoří až 500 různých příšer, podle obtížnosti nebo času, pouze z materiálů, které jste nasbírali, se zprávou o nedostatku a exportem do CSV.
- **Triky na celou obrazovku** — každá příšera předvede svůj trik v animaci na celou obrazovku (16 triků); každý má jedinečný odkaz-kotvu (`index.html#m-bocan`) a tlačítka pro sdílení přes WhatsApp, Telegram, Facebook, X, LinkedIn, Reddit a e-mail, s textem, náhledovým obrázkem a výzvou k vytvoření dalších podobných kopií.
- **Diplomy** — k vytištění, se jmény nebo prázdné.
- **Album (v2.0.0)** — jeden tisknutelný list na účastníka (jména z karty Diplomy, příšera z karty Příšery): jméno, materiály s množstvím, zvuk (popis + frekvence) a kód; 2 listy na stránku A4. „Exportovat Přehlídku pro FASCICUL" stáhne soubory `.fascicul.json` (40 příšer na tabuli, se jmény), které se otevřou ve FASCICUL (Screen → 📂 Session) a promítají se; při více než 40 příšerách se několik souborů otevírá jeden po druhém.
- **Zvuky a melodie** — každá příšera (i každá vygenerovaná) řve a bručí originální melodii pro Halloween / Halo Fest; 4 úrovně „divokosti" přizpůsobené věku (3–5, 6–9, 10–13, 14+).
- **3D** — otočný 3D model každé příšery (WebGL, bez knihoven).
- **Vzdělávací hra** — smíšený kvíz, pexeso a „hádej podle zvuku" s 50 příšerami plus vygenerovanými.
- 8 jazyků, bez sledování, bez externích požadavků, funguje offline, čistý tisk.

## Bezpečnost a doporučený věk (2.1.0)

- **Bezpečnostní list materiálů** (karta Harmonogram, tisknutelný tlačítkem Tisk): stručná pravidla pro PVA lepidlo, barvy a fixy, nůžky se zaoblenou špičkou, tavnou pistoli a řezák (pouze pro dospělé), drobné součásti (ne pro děti do 3 let), tyčinky a ostré hrany, plastové pytle a přízi, obaly, alergie a první pomoc. Jde o **orientační průvodce od autora**, nikoli certifikaci: nenahrazuje organizátorovo posouzení rizik ani pravidla místa konání, pojištění či zákona a nezkontroloval jej odborník na bezpečnost.
- **Doporučený věk** na každé kartě příšery („od 3 / 6 / 10 let"): odvozen z vlastních pravidel aplikace (strop obtížnosti podle věkové skupiny: 3–5 snadné, 6–9 do střední, 10–13 a 14+ do obtížnější). Orientační; volba věku nadále přizpůsobuje celý plán (obtížnost, minuty, poměr pomocníků, zvuky).
- Tisknutelné listy pro dětské dílny již existovaly: karty příšer se seznamem materiálů (karta Příšery), diplomy a album účastníků (jeden list na účastníka).
- Překlady nových textů jsou automatické a nekontrolovali je rodilí mluvčí.

## Rychlý start

1. Otevřete `index.html` v prohlížeči (nebo stránku na GitHub Pages).
2. Vyberte jazyk, poté v **Plánu** zadejte počet dětí a míst u stolů.
3. Postupujte podle 4denního kontrolního seznamu v **Plánu** a v **Materiálech** odškrtávejte, co jste nasbírali.
4. Vytiskněte karty a diplomy z **Příšer** a **Diplomů**.

## Zveřejnění na GitHub Pages

1. Nahrajte vše do repozitáře (např. `monstrarium`) a povolte **Settings → Pages**.
2. Aby fungovaly náhledy při sdílení, musí adresa stránky odpovídat té v souborech (`https://chiuta.github.io/monstrarium/`). Pokud se liší: `./set-site.sh https://your-address/`.
3. Odkazy `m/<lang>/<monster>.html` nesou náhledový obrázek a text a posílají návštěvníky přímo na animaci příšery. Vygenerované příšery se sdílejí odkazem-kotvou (`#c=code`) a obrázkem PNG vytvořeným v aplikaci.

## 👾 Katalog 50 příšer s materiály každé z nich

→ [MONSTERS.md](MONSTERS.md)

## Soukromí

Bez sledování, bez účtů, bez požadavků na externí servery. Vaše nastavení a počítadla zůstávají ve vašem prohlížeči (localStorage).

## Licence

MIT — © 2026 Alexandru-Ionuț Chiuță (Alexio).

## Podpořte projekt

[☕ Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings)

## Prázdné tisknutelné listy (2.2.0)

Karta **Album** nyní nabízí také **prezenční listinu** a **hlasovací lístek přehlídky** (5 zábavných kategorií plus číslovaný seznam příšer z přehlídky). Jsou to obyčejné papírové formuláře: aplikace neukládá nic, co se na ně napíše, a neobsahují žádné právní formulace (není přiložen souhlas). 8 jazyků; fr/it/es/pt/de/hu jsou automatické překlady. Netestováno na skutečných tiskárnách.

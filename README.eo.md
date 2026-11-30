# 👾 MONSTRARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Laborejo de monstroj el reciklitaj materialoj — planilo + bestiaro de 50 originalaj monstroj, en unu senrete uzebla HTML-dosiero.**

_Versio: 2.1.0 · Lasta ĝisdatigo: 27.10.2026_

_Stato: stabila · Senrete: tute_

## Kio ĝi estas

MONSTRARIUM mem kalkulas, kiujn reciklitajn materialojn oni kolektu por monstro-laborejo kun almenaŭ 50 infanoj — neniu liveras la materialojn, kaj la organizanto havas nur 4 tagojn por kolekti ilin el malgranda loka areo. La unua paĝo estas parado de ĉiuj 50 monstroj.

## Funkcioj

- **Parado** — la ĉefpaĝo: ĉiuj monstroj marŝas; tuŝu unu por malfermi ĝian folion.
- **Plano** — nombro de infanoj, serioj ĉe unu tablo, helpantoj, sakoj de 120 L, aŭtovojaĝoj; kontrollisto de 4-taga preparado.
- **Materialoj** — kvantoj, anstataŭaĵoj (ŝpara reĝimo), kolektaj nombriloj kaj preta mesaĝo al donantoj por sendi.
- **Horaro** — fazoj de la laborejo, serioj ĉe unu tablo, zonoj, sekurecaj reguloj.
- **Bestiaro** — 50 originalaj monstroj; ĉiu listigas siajn partojn kaj la sumon de ĉiuj materialoj.
- **Monstroj** — unika monstro por ĉiu infano, presindaj kartoj kun materiala listo.
- **Monstro-generilo** — redaktilo kun ŝlosoj (🔒), mutacioj, miksaĵoj (remiksoj) de la Bestiaro kaj havigebla kodo; por ĉiuj infanoj ĝi kreas ĝis 500 malsamajn monstrojn, laŭ malfacileco aŭ tempo, uzante nur la materialojn kolektitajn de vi, kun raporto pri mankoj kaj CSV-eksporto.
- **Trukoj tutekrane** — ĉiu monstro faras sian trukon en tutekrana animacio (16 trukoj); ĉiu havas unikan ankran ligilon (`index.html#m-bocan`) kaj butonojn por kunhavigo per WhatsApp, Telegram, Facebook, X, LinkedIn, Reddit kaj retpoŝto, kun teksto, antaŭrigarda bildo kaj alvoko konstrui pliajn similajn kopiojn.
- **Diplomoj** — presindaj, kun nomoj aŭ malplenaj.
- **Albumo (v2.0.0)** — unu presinda folio por partoprenanto (nomoj el la langeto Diplomoj, monstro el la langeto Monstroj): nomo, materialoj kun kvantoj, sono (priskribo + frekvenco) kaj kodo; 2 folioj sur paĝo A4. «Eksporti la Paradon por FASCICUL» elŝutas dosierojn `.fascicul.json` (40 monstroj po tabulo, kun nomoj), kiuj malfermiĝas en FASCICUL (Screen → 📂 Session) kaj estas projekciataj; kun pli ol 40 monstroj, pluraj dosieroj malfermiĝas unu post alia.
- **Sonoj kaj melodioj** — ĉiu monstro (kaj ĉiu generita) bruas kaj zumas originalan melodion de Halovino / Halo Fest; 4 niveloj de «feroco» laŭ aĝo (3–5, 6–9, 10–13, 14+).
- **3D** — turnebla 3D-modelo de ĉiu monstro (WebGL, sen bibliotekoj).
- **Eduka ludo** — miksita kvizo, memorludo kaj «diveni laŭ sono» kun la 50 monstroj plus la generitaj.
- 8 lingvoj, sen spurado, sen eksteraj petoj, funkcias senrete, pura presado.

## Sekureco kaj rekomendata aĝo (2.1.0)

- **Sekureca folio pri materialoj** (langeto Horaro, presebla per la butono Presi): mallongaj reguloj pri PVA-gluo, farbo kaj markiloj, tondiloj kun ronda pinto, varmgluila pistolo kaj tranĉilo (nur por plenkreskuloj), malgrandaj partoj (ne por infanoj sub 3 jaroj), bastonetoj kaj akraj randoj, plastaj sakoj kaj fadeno, pakaĵoj, alergioj kaj unua helpo. Ĝi estas **orienta gvidilo de la aŭtoro**, ne atestado: ĝi ne anstataŭas la riskan takson de la organizanto nek la regulojn de la loko, de la asekuro aŭ de la leĝo, kaj ĝin ne reviziis sekureca fakulo.
- **Rekomendata aĝo** sur ĉiu monstra folio («de 3 / 6 / 10 jaroj»): derivita el la propraj reguloj de la aplikaĵo (limo de malfacileco laŭ aĝgrupo: 3–5 facila, 6–9 ĝis meza, 10–13 kaj 14+ ĝis pli malfacila). Orienta; la aĝa elektilo ankoraŭ adaptas la tutan planon (malfacilecon, minutojn, proporcion de helpantoj, sonojn).
- Presindaj folioj por infanaj laborejoj jam ekzistis: monstraj kartoj kun materiala listo (langeto Monstroj), diplomoj kaj la partoprenanta albumo (unu folio por partoprenanto).
- Tradukoj de la novaj tekstoj estas aŭtomataj kaj ne estis kontrolitaj de denaskaj parolantoj.

## Rapida komenco

1. Malfermu `index.html` en retumilo (aŭ la retejon ĉe GitHub Pages).
2. Elektu lingvon, poste enigu la nombron de infanoj kaj tabloseĝoj en **Plano**.
3. Sekvu la 4-tagan kontrolliston en **Plano** kaj markadu en **Materialoj** tion, kion vi kolektas.
4. Presu la kartojn kaj diplomojn el **Monstroj** kaj **Diplomoj**.

## Publikigo ĉe GitHub Pages

1. Alŝutu ĉion al deponejo (ekz. `monstrarium`) kaj ŝaltu **Settings → Pages**.
2. Por kunhavigaj antaŭrigardoj la retejadreso devas kongrui kun tiu en la dosieroj (`https://chiuta.github.io/monstrarium/`). Se ĝi malsamas: `./set-site.sh https://your-address/`.
3. La ligiloj `m/<lang>/<monster>.html` portas antaŭrigardan bildon kaj tekston kaj sendas vizitantojn rekte al la animacio de la monstro. Generitaj monstroj estas kunhavigataj per la anka ligilo (`#c=code`) kaj la PNG-bildo farita en la aplikaĵo.

## 👾 Katalogo de la 50 monstroj kun la materialoj de ĉiu

→ [MONSTERS.md](MONSTERS.md)

## Privateco

Sen spurado, sen kontoj, sen petoj al eksteraj serviloj. Viaj agordoj kaj nombriloj restas en via retumilo (localStorage).

## Licenco

MIT — © 2026 Alexandru-Ionuț Chiuță (Alexio).

## Subtenu la projekton

[☕ Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings)

## Malplenaj presindaj folioj (2.2.0)

La langeto **Albumo** nun ofertas ankaŭ **ĉeesto-liston** kaj **paradan balotilon** (5 amuzaj kategorioj plus la numerita listo de la monstroj de la parado). Ili estas simplaj paperaj formularoj: la aplikaĵo konservas nenion skribitan sur ili kaj ili portas neniun juran formulon (neniu konsent-formularo estas disponigita). 8 lingvoj; fr/it/es/pt/de/hu estas aŭtomataj tradukoj. Ne provita per realaj presiloj.

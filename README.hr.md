# 👾 MONSTRARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Radionica čudovišta od recikliranih materijala — planer + bestijarij od 50 originalnih čudovišta, u jednoj izvanmrežnoj HTML datoteci.**

_Verzija: 2.1.0 · Zadnje ažuriranje: 27.10.2026_

_Status: stabilna · Izvan mreže: potpuno_

## Što je to

MONSTRARIUM sam izračunava koje reciklirane materijale treba prikupiti za radionicu čudovišta s najmanje 50 djece — nitko ne osigurava materijale, a organizator ima samo 4 dana da ih prikupi s malog lokalnog područja. Prva stranica je parada svih 50 čudovišta.

## Značajke

- **Parada** — početna stranica: sva čudovišta marširaju; dodirnite jedno da otvorite njegov list.
- **Plan** — broj djece, serije za jednim stolom, pomagači, vreće od 120 L, vožnje automobilom; kontrolni popis pripreme za 4 dana.
- **Materijali** — količine, zamjene (štedljivi način), brojači prikupljanja i poruka donatorima spremna za slanje.
- **Raspored** — faze radionice, serije za jednim stolom, zone, sigurnosna pravila.
- **Bestijarij** — 50 originalnih čudovišta; svako navodi svoje dijelove i ukupni zbroj svih materijala.
- **Čudovišta** — jedinstveno čudovište za svako dijete, kartice za ispis s popisom materijala.
- **Generator čudovišta** — uređivač s zaključavanjima (🔒), mutacijama, remiksevima iz Bestijarija i kodom za dijeljenje; za svu djecu stvara do 500 različitih čudovišta, prema težini ili vremenu, koristeći samo materijale koje ste prikupili, s izvješćem o manjku i izvozom u CSV.
- **Trikovi preko cijelog zaslona** — svako čudovište izvodi svoj trik u animaciji preko cijelog zaslona (16 trikova); svaki ima jedinstvenu poveznicu-sidro (`index.html#m-bocan`) i gumbe za dijeljenje na WhatsApp, Telegram, Facebook, X, LinkedIn, Reddit i e-poštu, s tekstom, slikom pregleda i pozivom da se napravi još sličnih primjeraka.
- **Diplome** — za ispis, s imenima ili prazne.
- **Album (v2.0.0)** — jedan list za ispis po sudioniku (imena s kartice Diplome, čudovište s kartice Čudovišta): ime, materijali s količinama, zvuk (opis + frekvencija) i kod; 2 lista po A4 stranici. „Izvezi Paradu za FASCICUL" preuzima datoteke `.fascicul.json` (40 čudovišta po ploči, s imenima) koje se otvaraju u FASCICUL-u (Screen → 📂 Session) i projiciraju; s više od 40 čudovišta otvara se nekoliko datoteka jedna za drugom.
- **Zvukovi i melodije** — svako čudovište (i svako generirano) riče i pjevuši originalnu melodiju za Noć vještica / Halo Fest; 4 razine „žestine" prilagođene dobi (3–5, 6–9, 10–13, 14+).
- **3D** — rotirajući 3D model svakog čudovišta (WebGL, bez biblioteka).
- **Edukativna igra** — mješoviti kviz, memory i „pogodi po zvuku" s 50 čudovišta plus generiranima.
- 8 jezika, bez praćenja, bez vanjskih zahtjeva, radi izvan mreže, čist ispis.

## Sigurnost i preporučena dob (2.1.0)

- **Sigurnosni list o materijalima** (kartica Raspored, ispisiv gumbom Ispiši): kratka pravila za PVA ljepilo, boje i flomastere, škare zaobljenog vrha, pištolj za vruće ljepilo i skalpel (samo za odrasle), sitne dijelove (nije za djecu mlađu od 3 godine), štapiće i oštre rubove, plastične vrećice i pređu, ambalažu, alergije i prvu pomoć. To je **okvirni vodič autora**, a ne certifikacija: ne zamjenjuje organizatorovu procjenu rizika niti pravila prostora, osiguranja ili zakona, a nije ga pregledao stručnjak za sigurnost.
- **Preporučena dob** na svakom listu čudovišta („od 3 / 6 / 10 godina"): izvedena iz vlastitih pravila aplikacije (gornja granica težine po dobnoj skupini: 3–5 lako, 6–9 do srednje, 10–13 i 14+ do teže). Okvirno; birač dobi i dalje prilagođava cijeli plan (težinu, minute, omjer pomagača, zvukove).
- Listovi za ispis za dječje radionice već su postojali: kartice čudovišta s popisom materijala (kartica Čudovišta), diplome i album sudionika (jedan list po sudioniku).
- Prijevodi novih tekstova su automatski i nisu ih provjerili izvorni govornici.

## Brzi početak

1. Otvorite `index.html` u pregledniku (ili stranicu na GitHub Pages).
2. Odaberite jezik, zatim u **Planu** unesite broj djece i sjedala za stolom.
3. Slijedite 4-dnevni kontrolni popis u **Planu** i u **Materijalima** označite što ste prikupili.
4. Ispišite kartice i diplome iz **Čudovišta** i **Diploma**.

## Objava na GitHub Pages

1. Učitajte sve u repozitorij (npr. `monstrarium`) i omogućite **Settings → Pages**.
2. Za preglede pri dijeljenju adresa stranice mora odgovarati onoj u datotekama (`https://chiuta.github.io/monstrarium/`). Ako se razlikuje: `./set-site.sh https://your-address/`.
3. Poveznice `m/<lang>/<monster>.html` nose sliku pregleda i tekst te vode posjetitelje izravno na animaciju čudovišta. Generirana čudovišta dijele se poveznicom-sidrom (`#c=code`) i PNG slikom napravljenom u aplikaciji.

## 👾 Katalog 50 čudovišta s materijalima svakog od njih

→ [MONSTERS.md](MONSTERS.md)

## Privatnost

Bez praćenja, bez računa, bez zahtjeva prema vanjskim poslužiteljima. Vaše postavke i brojači ostaju u vašem pregledniku (localStorage).

## Licencija

MIT — © 2026 Alexandru-Ionuț Chiuță (Alexio).

## Podržite projekt

[☕ Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings)

## Prazni listovi za ispis (2.2.0)

Kartica **Album** sada nudi i **listu prisutnosti** i **listić za glasanje na paradi** (5 zabavnih kategorija plus numerirani popis čudovišta s parade). To su obični papirnati obrasci: aplikacija ne pohranjuje ništa što je na njima napisano i ne sadrže pravni tekst (nije priložena izjava o privoli). 8 jezika; fr/it/es/pt/de/hu automatski su prijevodi. Nije testirano na pravim pisačima.

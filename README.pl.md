# 👾 MONSTRARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Pracownia potworów z materiałów z recyklingu — planer + bestiariusz 50 oryginalnych potworów, w jednym pliku HTML działającym offline.**

_Wersja: 2.1.0 · Ostatnia aktualizacja: 27.10.2026_

_Status: stabilna · Offline: w pełni_

## Co to jest

MONSTRARIUM samo wylicza, jakie materiały z recyklingu należy zebrać na warsztaty potworów dla co najmniej 50 dzieci — nikt nie dostarcza materiałów, a organizator ma tylko 4 dni, by zebrać je z niewielkiego lokalnego obszaru. Pierwszą stroną jest parada wszystkich 50 potworów.

## Funkcje

- **Parada** — strona główna: wszystkie potwory maszerują; dotknij jednego, aby otworzyć jego kartę.
- **Plan** — liczba dzieci, serie przy jednym stole, pomocnicy, worki 120 L, kursy samochodem; lista kontrolna 4-dniowych przygotowań.
- **Materiały** — ilości, zamienniki (tryb oszczędny), liczniki zbiórki i gotowa do wysłania wiadomość do darczyńców.
- **Harmonogram** — fazy warsztatów, serie przy jednym stole, strefy, zasady bezpieczeństwa.
- **Bestiariusz** — 50 oryginalnych potworów; każdy wymienia swoje części i sumę wszystkich materiałów.
- **Potwory** — unikalny potwór dla każdego dziecka, karty do wydruku z listą materiałów.
- **Generator potworów** — edytor z blokadami (🔒), mutacjami, remiksami z Bestiariusza i kodem do udostępniania; dla wszystkich dzieci tworzy do 500 różnych potworów, według trudności lub czasu, używając wyłącznie zebranych materiałów, z raportem braków i eksportem do CSV.
- **Sztuczki na pełnym ekranie** — każdy potwór wykonuje swoją sztuczkę w animacji na pełnym ekranie (16 sztuczek); każda ma unikalny link-kotwicę (`index.html#m-bocan`) i przyciski udostępniania przez WhatsApp, Telegram, Facebook, X, LinkedIn, Reddit i e-mail, z tekstem, obrazem podglądu i zachętą do zbudowania kolejnych, podobnych kopii.
- **Dyplomy** — do wydruku, z imionami lub puste.
- **Album (v2.0.0)** — jedna drukowana kartka na uczestnika (imiona z zakładki Dyplomy, potwór z zakładki Potwory): imię, materiały z ilościami, dźwięk (opis + częstotliwość) i kod; 2 kartki na stronie A4. „Eksportuj Paradę dla FASCICUL" pobiera pliki `.fascicul.json` (40 potworów na tablicę, z imionami), które otwierają się w FASCICUL (Screen → 📂 Session) i są wyświetlane; przy ponad 40 potworach kilka plików otwiera się jeden po drugim.
- **Dźwięki i melodie** — każdy potwór (także każdy wygenerowany) ryczy i nuci oryginalną melodię na Halloween / Halo Fest; 4 poziomy „groźności" dopasowane do wieku (3–5, 6–9, 10–13, 14+).
- **3D** — obracalny model 3D każdego potwora (WebGL, bez bibliotek).
- **Gra edukacyjna** — mieszany quiz, memory i „zgadnij po dźwięku" z 50 potworami oraz wygenerowanymi.
- 8 języków, bez śledzenia, bez zewnętrznych żądań, działa offline, czysty wydruk.

## Bezpieczeństwo i zalecany wiek (2.1.0)

- **Karta bezpieczeństwa materiałów** (zakładka Harmonogram, do wydruku przyciskiem Drukuj): krótkie zasady dotyczące kleju PVA, farb i flamastrów, nożyczek z zaokrąglonymi końcami, pistoletu na gorący klej i noża (tylko dla dorosłych), drobnych elementów (nie dla dzieci poniżej 3 lat), patyczków i ostrych krawędzi, worków plastikowych i włóczki, opakowań, alergii i pierwszej pomocy. Jest to **orientacyjny przewodnik autora**, a nie certyfikacja: nie zastępuje oceny ryzyka przeprowadzonej przez organizatora ani przepisów miejsca, ubezpieczenia czy prawa i nie został sprawdzony przez eksperta ds. bezpieczeństwa.
- **Zalecany wiek** na każdej karcie potwora („od 3 / 6 / 10 lat"): wyprowadzony z własnych reguł aplikacji (limit trudności według grupy wiekowej: 3–5 łatwe, 6–9 do średnich, 10–13 i 14+ do trudniejszych). Orientacyjnie; wybór wieku nadal dostosowuje cały plan (trudność, minuty, proporcję pomocników, dźwięki).
- Drukowane karty do warsztatów dla dzieci już istniały: karty potworów z listą materiałów (zakładka Potwory), dyplomy i album uczestników (jedna kartka na uczestnika).
- Tłumaczenia nowych tekstów są automatyczne i nie zostały sprawdzone przez native speakerów.

## Szybki start

1. Otwórz `index.html` w przeglądarce (lub stronę na GitHub Pages).
2. Wybierz język, a następnie w **Planie** wpisz liczbę dzieci i miejsc przy stołach.
3. Postępuj zgodnie z 4-dniową listą kontrolną w **Planie** i odhaczaj w **Materiałach**, co zebrałeś.
4. Wydrukuj karty i dyplomy z **Potworów** i **Dyplomów**.

## Publikacja na GitHub Pages

1. Wgraj wszystko do repozytorium (np. `monstrarium`) i włącz **Settings → Pages**.
2. Aby podglądy przy udostępnianiu działały, adres strony musi odpowiadać temu w plikach (`https://chiuta.github.io/monstrarium/`). Jeśli się różni: `./set-site.sh https://your-address/`.
3. Linki `m/<lang>/<monster>.html` zawierają obraz podglądu i tekst oraz kierują odwiedzających prosto do animacji potwora. Wygenerowane potwory udostępnia się linkiem-kotwicą (`#c=code`) i obrazem PNG utworzonym w aplikacji.

## 👾 Katalog 50 potworów z materiałami każdego z nich

→ [MONSTERS.md](MONSTERS.md)

## Prywatność

Bez śledzenia, bez kont, bez żądań do zewnętrznych serwerów. Twoje ustawienia i liczniki zostają w Twojej przeglądarce (localStorage).

## Licencja

MIT — © 2026 Alexandru-Ionuț Chiuță (Alexio).

## Wesprzyj projekt

[☕ Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings)

## Puste kartki do wydruku (2.2.0)

Zakładka **Album** oferuje teraz także **listę obecności** i **kartę do głosowania na paradzie** (5 zabawnych kategorii oraz numerowana lista potworów z parady). To zwykłe papierowe formularze: aplikacja nie zapisuje niczego, co na nich napisano, i nie zawierają one sformułowań prawnych (nie dołączono formularza zgody). 8 języków; fr/it/es/pt/de/hu to tłumaczenia automatyczne. Nie testowano na prawdziwych drukarkach.

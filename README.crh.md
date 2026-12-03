# 👾 MONSTRARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Ikinci reqşelerden canavar atölyesi — planlayıcı + 50 original canavardan ibaret bestiyariy, bir offline HTML dosyasında.**

_Versiya: 2.1.0 · Soñki yañartuv: 27.10.2026_

_Vaziyet: sabit · Offline: tam_

## Bu nedir

MONSTRARIUM eñ azı 50 balalı canavar atölyesi içün qaysı ikinci reqşelerni toplamaq kerekligini o kendisi esaplay — reqşelerni kimse bermey, ve teşkilatçınıñ olarnı kiçik bir yerli sahadan toplamaq içün tek 4 künü bar. İlk saife — 50 canavarnıñ barısınıñ paradıdır.

## İmkânlar

- **Parad** — baş saife: bütün canavarlar yürüş yapa; kartını açmaq içün birine tokunıñ.
- **Plan** — bala sayısı, bir masada seriyalar, yardımcılar, 120 L torbalar, araba sefereleri; 4 künlik azırlıq kontrol cedveli.
- **Reqşeler** — miqdarlar, almaştırıcılar (tasarruflı rejim), toplav sayıcıları ve yibermege azır bağışçı mesajı.
- **Cedvel** — atölye merhaleleri, bir masada seriyalar, zonalar, emniyet qaideleri.
- **Bestiyariy** — 50 original canavar; er biri öz parçalarını ve bütün reqşelerniñ yekünini kösterir.
- **Canavarlar** — er bala içün bir tek canavar, reqşe cedvelli basılabilir kartlar.
- **Canavar yaratıcısı** — kilitli (🔒), mutatsiyalı, Bestiyariy remikslerli ve paylaşılabilir kodlı muarrir; bütün balalar içün zorluqqa yaki vaqıtqa köre, tek özüñiz topağan reqşelerni qullanıp, 500ge qadar türlü canavar yaratıp, yetmezlik raporı ve CSV ihracı ile.
- **Tam ekran oyunları** — er canavar öz oyununı tam ekran animatsiyada kösterir (16 oyun); erbirinde bir tek lenger bağlantı (`index.html#m-bocan`) ve WhatsApp, Telegram, Facebook, X, LinkedIn, Reddit ve e-poçta içün paylaşuv tüymeleri bar, metin, ön baqış resimi ve dağa kóp oşağan nusha yapmağa çağırıv ile.
- **Diplomlar** — basılabilir, adlı yaki boş.
- **Albom (v2.0.0)** — iştirakçi başına bir basılabilir yapraq (adlar Diplomlar sekmesinden, canavar Canavarlar sekmesinden): ad, miqdarlı reqşeler, ses (tasvir + ciklik) ve kod; A4 saifede 2 yapraq. "Paradnı FASCICUL içün ihraç et" `.fascicul.json` dosyalarını (tahta başına 40 canavar, adlar ile) yükler; olar FASCICUL'de (Screen → 📂 Session) açıla ve proyektsiya etile; 40tan ziyade canavar olsa, birneçe dosya birbiri artından açıla.
- **Sesler ve añlar** — er canavar (ve er yaratılğan) original Halloween / Halo Fest añını kükrey ve mırıldaydı; yaşqa uyğun 4 "azğınlıq" derecesi (3–5, 6–9, 10–13, 14+).
- **3D** — er canavarnıñ aylandırılabilir 3B modeli (WebGL, kitaphanesiz).
- **Terbiyeviy oyun** — 50 canavar ve yaratılğanlar ile qarışıq viktorina, hafıza ve "sesinden tap".
- 8 til, izlev yoq, haricî isteklerniñ yoqluğı, offline çalışa, temiz basuv.

## Emniyet ve tevsiye etilgen yaş (2.1.0)

- **Reqşe emniyeti yapraqı** (Cedvel sekmesi, Print tüymesi ile basılabilir): PVA yapıştırıcı, boya ve markerler, ucu yuvarlaq makaslar, issi yapıştırıcı tabancası ve kesici (tek büyüklerge), kiçik parçalar (3 yaşqa qadar olğanlar içün degil), çöplerle ve kesik qırıylar, plastik torbalar ve iplik, qaplar, allergiyalar ve ilk yardım içün qısqa qaideler. Bu, sertifikatsiya degil, **muellifniñ yol kösterici qılavuzıdır**: teşkilatçınıñ riskni baalavını yaki yerniñ qaidelerini, sığortanı yaki qanunnı almaştırmay ve emniyet mutehassısı tarafından baqılmağan.
- Er canavar yapraqında **tevsiye etilgen yaş** ("3 / 6 / 10 yaşından"): programmanıñ öz qaidelerinden çıqarılğan (yaş toparına köre zorluq çegi: 3–5 yengil, 6–9 ortaqa qadar, 10–13 ve 14+ zorraqqa qadar). Yol köstericidir; yaş saylayıcısı yine de bütün planğa uyğunlaştıra (zorluq, daqiqalar, yardımcı nisbeti, sesler).
- Balalar atölyeleri içün basılabilir yapraqlar evelden de bar edi: reqşe cedvelli canavar kartları (Canavarlar sekmesi), diplomlar ve iştirakçi albomı (iştirakçi başına bir yapraq).
- Yañı metinlerniñ tercimeleri avtomatikdir ve ana tilini bilgenler tarafından teşkerilmegen.

## Tez başlanğıç

1. `index.html` dosyasını brauzerde açıñız (yaki GitHub Pages saytını).
2. Til saylañız, soñra **Plan** içinde bala sayısını ve masa yerlerini kirsetiñiz.
3. **Plan** içindeki 4 künlik cedvelni ızlañız ve topağanıñıznı **Materials** içinde belgileñiz.
4. **Monsters** ve **Diplomas** sekmelerinden kartlarnı ve diplomlarnı basıñız.

## GitHub Pages'te neşir etüv

1. Bar şeyni bir repoğa yükleñiz (meselâ, `monstrarium`) ve **Settings → Pages**ni qoşuñız.
2. Paylaşuv ön baqışları içün sayt adresi dosyalardakisi ile bir olmalı (`https://chiuta.github.io/monstrarium/`). Başqa olsa: `./set-site.sh https://your-address/`.
3. `m/<lang>/<monster>.html` bağlantıları ön baqış resimini ve metinni taşıy ve ziyaretçilerni toğrudan canavarnıñ animatsiyasına yibere. Yaratılğan canavarlar lenger bağlantı (`#c=code`) ve programmada yapılğan PNG resim ile paylaşıla.

## 👾 50 canavarnıñ er birinin reqşeleri ile kataloğı

→ [MONSTERS.md](MONSTERS.md)

## Hususiylik

İzlev yoq, esap yoq, haricî serverlerge istek yoq. Sazlamalarıñız ve sayıcılarıñız brauzeriñizde qala (localStorage).

## Lisenziya

MIT — © 2026 Alexandru-Ionuț Chiuță (Alexio).

## Proyektni desteklen

[☕ Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings)

## Boş basılabilir yapraqlar (2.2.0)

**Albom** sekmesi endi bir **yoqlama yapraqı** ve bir **parad saylav bülleteni** de teklif ete (5 eglenceli kategoriya ve paraddaki canavarlarnıñ nomeralı cedveli). Olar oñay kâğıt formalardır: programma olarğa yazılğanını saqlamay ve olarda yuridik ifadeler yoq (razılıq formasını berilmey). 8 til; fr/it/es/pt/de/hu avtomatik tercimelerdir. Aqiqiy printerlerde sınalmağan.

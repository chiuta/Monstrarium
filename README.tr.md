# 👾 MONSTRARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Geri dönüşüm malzemelerinden canavar atölyesi — planlayıcı + 50 özgün canavardan oluşan bestiyaryum, tek bir çevrimdışı HTML dosyasında.**

_Sürüm: 2.1.0 · Son güncelleme: 27.10.2026_

_Durum: kararlı · Çevrimdışı: tam_

## Nedir

MONSTRARIUM, en az 50 çocuklu bir canavar atölyesi için hangi geri dönüşüm malzemelerinin toplanacağını kendisi hesaplar — malzemeleri kimse sağlamaz ve organizatörün bunları küçük bir yerel alandan toplamak için yalnızca 4 günü vardır. İlk sayfa, 50 canavarın tamamının geçit törenidir.

## Özellikler

- **Geçit töreni** — ön sayfa: tüm canavarlar yürüyüşte; kartını açmak için birine dokunun.
- **Plan** — çocuk sayısı, tek masada seriler, yardımcılar, 120 L'lik torbalar, araba seferleri; 4 günlük bir hazırlık kontrol listesi.
- **Malzemeler** — miktarlar, yedekler (idareli mod), toplama sayaçları ve gönderilmeye hazır bir bağışçı mesajı.
- **Program** — atölye aşamaları, tek masada seriler, bölgeler, güvenlik kuralları.
- **Bestiyaryum** — 50 özgün canavar; her biri parçalarını ve tüm malzemelerin toplamını listeler.
- **Canavarlar** — her çocuk için benzersiz bir canavar, malzeme listeli yazdırılabilir kartlar.
- **Canavar üreteci** — kilitler (🔒), mutasyonlar, Bestiyaryum remiksleri ve paylaşılabilir bir kod içeren düzenleyici; tüm çocuklar için zorluğa veya süreye göre, yalnızca topladığınız malzemeleri kullanarak 500'e kadar farklı canavar oluşturur; eksik raporu ve CSV dışa aktarımı sunar.
- **Tam ekran hileleri** — her canavar hilesini tam ekran bir animasyonla sergiler (16 hile); her birinin benzersiz bir bağlantı çapası (`index.html#m-bocan`) ve WhatsApp, Telegram, Facebook, X, LinkedIn, Reddit ve e-posta için paylaşım düğmeleri vardır; bunlar metin, bir önizleme görseli ve daha fazla benzer kopya yapma çağrısı içerir.
- **Diplomalar** — yazdırılabilir, isimli veya boş.
- **Albüm (v2.0.0)** — katılımcı başına yazdırılabilir bir sayfa (isimler Diplomalar sekmesinden, canavar Canavarlar sekmesinden): isim, miktarlarıyla malzemeler, ses (açıklama + frekans) ve kod; A4 sayfasında 2 sayfa. "Geçit töreni için FASCICUL'e aktar" `.fascicul.json` dosyalarını (tahta başına 40 canavar, isimlerle) indirir; bunlar FASCICUL'de (Screen → 📂 Session) açılır ve yansıtılır; 40'tan fazla canavar varsa birkaç dosya art arda açılır.
- **Sesler ve melodiler** — her canavar (ve üretilen her canavar) kükrer ve özgün bir Cadılar Bayramı / Halo Fest melodisi mırıldanır; yaşa göre eşleştirilmiş 4 "vahşilik" düzeyi (3–5, 6–9, 10–13, 14+).
- **3D** — her canavarın döndürülebilir 3B modeli (WebGL, kütüphanesiz).
- **Eğitici oyun** — 50 canavar ve üretilenlerle karışık bilgi yarışması, hafıza ve "sesten tahmin et".
- 8 dil, izleme yok, harici istek yok, çevrimdışı çalışır, temiz yazdırma.

## Güvenlik ve önerilen yaş (2.1.0)

- **Malzeme güvenlik föyü** (Program sekmesi, Print düğmesiyle yazdırılabilir): PVA yapıştırıcı, boya ve işaretleyiciler, ucu yuvarlak makaslar, sıcak silikon tabancası ve kesici (yalnızca yetişkinler), küçük parçalar (3 yaş altı için uygun değil), çubuklar ve kesik kenarlar, plastik torbalar ve iplik, ambalaj, alerjiler ve ilk yardım için kısa kurallar. Bu, bir sertifikasyon değil, **yazarın yol gösterici kılavuzudur**: organizatörün risk değerlendirmesinin veya mekânın kurallarının, sigortanın ya da yasanın yerini tutmaz ve bir güvenlik uzmanı tarafından incelenmemiştir.
- Her canavar föyünde **önerilen yaş** ("3 / 6 / 10 yaşından itibaren"): uygulamanın kendi kurallarından türetilmiştir (yaş grubuna göre zorluk sınırı: 3–5 kolay, 6–9 orta düzeye kadar, 10–13 ve 14+ daha zora kadar). Yol göstericidir; yaş seçici yine de tüm planı uyarlar (zorluk, dakika, yardımcı oranı, sesler).
- Çocuk atölyeleri için yazdırılabilir föyler zaten vardı: malzeme listeli canavar kartları (Canavarlar sekmesi), diplomalar ve katılımcı albümü (katılımcı başına bir sayfa).
- Yeni metinlerin çevirileri otomatiktir ve anadili konuşanlarca denetlenmemiştir.

## Hızlı başlangıç

1. `index.html` dosyasını bir tarayıcıda açın (veya GitHub Pages sitesini).
2. Bir dil seçin, ardından **Plan** içinde çocuk sayısını ve masa yerlerini girin.
3. **Plan** içindeki 4 günlük kontrol listesini izleyin ve topladıklarınızı **Materials** içinde işaretleyin.
4. **Monsters** ve **Diplomas** sekmelerinden kartları ve diplomaları yazdırın.

## GitHub Pages'te yayımlama

1. Her şeyi bir depoya yükleyin (ör. `monstrarium`) ve **Settings → Pages** seçeneğini etkinleştirin.
2. Paylaşım önizlemeleri için site adresi dosyalardakiyle eşleşmelidir (`https://chiuta.github.io/monstrarium/`). Farklıysa: `./set-site.sh https://your-address/`.
3. `m/<lang>/<monster>.html` bağlantıları bir önizleme görseli ve metin taşır ve ziyaretçileri doğrudan canavarın animasyonuna yönlendirir. Üretilen canavarlar bağlantı çapasıyla (`#c=code`) ve uygulamada oluşturulan PNG görseliyle paylaşılır.

## 👾 50 canavarın her birinin malzemeleriyle kataloğu

→ [MONSTERS.md](MONSTERS.md)

## Gizlilik

İzleme yok, hesap yok, harici sunuculara istek yok. Ayarlarınız ve sayaçlarınız tarayıcınızda kalır (localStorage).

## Lisans

MIT — © 2026 Alexandru-Ionuț Chiuță (Alexio).

## Projeyi destekleyin

[☕ Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings)

## Boş yazdırılabilir föyler (2.2.0)

**Albüm** sekmesi artık bir **yoklama föyü** ve bir **geçit töreni oy pusulası** da sunuyor (5 eğlenceli kategori ve geçit törenindeki canavarların numaralı listesi). Bunlar düz kâğıt formlardır: uygulama üzerlerine yazılanları saklamaz ve hukuki bir ifade taşımazlar (onay formu sağlanmaz). 8 dil; fr/it/es/pt/de/hu otomatik çevirilerdir. Gerçek yazıcılarda denenmemiştir.

# Değişiklik Günlüğü

Bu projedeki önemli değişiklikler burada tutulur. Sürümler [SemVer](https://semver.org/lang/tr/) kuralını izler.

## [1.4.0] - 2026-12-12

### Değişti

- Ana sayfanın 1.3.0'daki karma tasarımı kaldırıldı; yerine tek bir tasarım geldi: beyaz zemin, zeytin/lime tonları, Inter Tight yazı tipi, bulutlar, kiraz çiçeği vadisi videosu ve buzlu cam kareler. Koyu cam bölümler ve Instrument Serif başlıklar artık yok.
- Sayfa açılırken bulanık manzaranın üstünden yakınlaşarak tam ekrana geliyor, başlıklar kelime kelime beliriyor ve sayfa yumuşak kaydırılıyor (GSAP, Lenis).
- Masaüstünde istatistik bölümü kaydırırken sabitleniyor: sayaçlar artarken kartların arkasından kiraz ağacı yükseliyor.
- Adımlar bölümü dev rakamlı üç panel olarak, iletişim bölümü ay ışıklı vadi görseli üstünde düşen yapraklarla yeniden düzenlendi.
- Üst menü sade bir hap menüye döndü ve ana sayfada sayfayla birlikte kayıyor. Alt bilgide üç nokta zıplayıp logoya dönüşüyor.
- Hakkımda, hizmetler, yorumlar, blog, videolar ve SSS bölümleri aynı açık tasarıma uyarlandı.

### Eklendi

- Tasarım görselleri (`public/tasarim/`: hero videosu, bulutlar, ağaç, gece manzarası) projeye eklendi; site başka bir sunucuya bağlı değil.

## [1.3.0] - 2026-12-11

### Eklendi

- Ana sayfa yeni tasarımla baştan kuruldu: açık zemin, zeytin ve lime tonları, Instrument Serif başlıklar ve buzlu cam yüzeyler. Bölümler kaydırdıkça yumuşakça beliriyor.
- Ana sayfaya Google puanı, yorum sayısı ve hizmet sayısını sayaçla gösteren istatistik kartları eklendi.
- "Süreç nasıl işler?" bölümü eklendi: masaüstünde üzerine gelince açılan üç adımlı panel, mobilde alt alta liste.
- İletişim bölümü, gece manzarası degradesi ve süzülen yapraklar üzerinde buzlu bir kart olarak yeniden tasarlandı.

### Değişti

- Üst menü ekranın üstünde süzülen yuvarlak bir hap menüye, alt bilgi lime renkli ve animasyonlu logolu yeni bir düzene geçti. Bu iki parça tüm ziyaretçi sayfalarında görünür.
- Ziyaretçi sayfalarının ana rengi ve yazı tipi (Inter Tight) yeni tasarıma göre güncellendi. Admin paneli değişmedi.
- Hakkımda ve hizmetler bölümü koyu zeminde cam kartlarla gösteriliyor. Ana sayfada ilk 6 hizmet görselli kartla, diğerleri bağlantı olarak listeleniyor.

## [1.2.4] - 2026-12-09

### Değişti

- Sitenin yapısal verisine Lokman Yılmaz'ın Instagram ve doktorsitesi profilleri eklendi. Arama motorları ve yapay zekâ asistanları siteyi bu dış profillerle aynı kişi olarak eşleştirebiliyor.

## [1.2.3] - 2026-12-09

### Düzeltildi

- Var olmayan bir hizmet adresi (ör. `/hizmetler/null`) açıldığında sunucu hatası (500) yerine "sayfa bulunamadı" (404) gösteriliyor. Search Console'daki sunucu hatası kaydı ve Vercel'deki hizmet sayfası hataları bu yüzdendi.

## [1.2.2] - 2026-12-09

### Düzeltildi

- Blog yazılarının arama sonucu başlığındaki "Samsun Psikolog" eki "Uzman Psk. Lokman Yılmaz" olarak değişti. Yüzlerce yazı artık ana sayfa ve /samsun-psikolog ile aynı aramada yarışmıyor.
- Sitedeki işletme bilgisi tek kayıtta birleşti. Ana sayfa ve dört bölge sayfası artık aynı adı ("Uzman Psk. Lokman Yılmaz"), aynı adresi ve aynı kimliği gösteriyor; daha önce beş farklı işletme adı ve ayrıca "Psikodemy" kurumu vardı.
- Yapısal verideki çalışma saatleri, footer ile aynı şekilde her gün 10:00–21:00 oldu.

## [1.2.1] - 2026-12-09

### Düzeltildi

- Blog yazısı ve hizmet sayfalarında içerikteki ana başlıklar (H1) ikinci düzey başlık (H2) olarak gösteriliyor. Her sayfada arama motorları için tek bir ana başlık, yani sayfa başlığı kalıyor. Kayıtlı içerik değişmedi.

## [1.2.0] - 2026-11-14

### Eklendi

- Blog yazılarına yazıya özel 3 soruluk "Sık Sorulan Sorular" bölümü eklendi. Admin panelinde yazı düzenlerken SEO ayarlarının altından doldurulur; doldurulan sorular yazının sonunda gösterilir ve arama motorlarına FAQ yapısal verisi olarak iletilir. Boş bırakılan sorular yayınlanmaz.

### Değişti

- `009_add_faqs_to_blog_posts.sql` migration'ı canlı veritabanına uygulandı; `blog_posts` tablosuna boş varsayılanlı `faqs` sütunu eklendi, mevcut yazılar değişmedi.

### Güvenlik

- Sayfalara eklenen yapısal veri (JSON-LD) içindeki `<` karakteri kaçırılıyor; metin içindeki bir etiket sayfa koduna karışamıyor.

## [1.1.3] - 2026-11-12

### Düzeltildi

- Yeni blog yazıları `/blog` listesinde ve kategori sayfalarında gecikmeden görünüyor; liste verisi artık ikinci bir önbellekte bekletilmiyor.
- Yazı yayınlanınca anasayfa, blog listesi, sayfalama, kategori sayfaları ve sitemap doğrudan yenileniyor.

## [1.1.2] - 2026-11-09

### Düzeltildi

- Blog yazılarının arama sonucu başlığına "Samsun Psikolog Lokman Yılmaz" ifadesi geri eklendi; sayfada görünen başlık temiz kalıyor.

## [1.1.1] - 2026-11-09

### Değişti

- Proje talimatlarına dal kullanımı kuralı eklendi: çalışmalar `master` üzerinde, denemeler `master-preview` dalında yapılıyor.

## [1.1.0] - 2026-11-09

### Eklendi

- Eğitim ve çalışma alanlarını anlatan `/hakkimda` sayfası eklendi; menü ve yazar bağlantıları bu sayfaya gidiyor.
- Blog yazılarına konuyla ilgili hizmet ve yerel sayfa bağlantıları eklendi.
- Samsun ve Atakum sayfalarındaki hizmet adları ilgili hizmet sayfalarına bağlandı.

### Değişti

- Psikolojik testler siteden kaldırıldı; `/testler` sayfaları artık açılmıyor.
- Blog başlıklarındaki "| Samsun Atakum Psikolog" ekleri sayfada ve arama sonucu başlığında gösterilmiyor.
- Ana sayfanın arama sonucu açıklaması yenilendi.

### Düzeltildi

- Blog yazılarındaki 404 veren dil bağlantısı kaldırıldı.
- Yeni blog yazıları deploy beklemeden sitemap'e giriyor; yayınlanmış soru yokken `/soru-cevap` sitemap'te yer almıyor.
- Yeni blog adreslerine başlıktaki "|" yüzünden "-or-" eklenmiyor.
- Samsun ve Atakum sayfalarında yalnızca yayınlanmış hizmetler listeleniyor.

## [1.0.2] - 2026-11-09

### Eklendi

- Proje talimatları (`PROJECT_INSTRUCTIONS.md`), Claude yönlendirmesi (`CLAUDE.md`) ve bu değişiklik günlüğü eklendi.
- `package.json` dosyasına sürüm numarası eklendi.

## [1.0.1] - 2026-11-09

### Güvenlik

- Admin randevu, soru, mesaj ve dashboard işlemlerine giriş kontrolü eklendi.
- Girişsiz kullanıcılar admin panelinden giriş sayfasına yönlendiriliyor.
- Randevu alma, iptal ve soru takibi veritabanı fonksiyonlarına taşındı (migration 007).
- İptal kodları güvenli rastgele sayı üreteciyle oluşturuluyor.
- Randevu, iletişim ve slot tablolarında RLS açıldı; ziyaretçiler soruların yalnızca yayınlanmış olanlarını, kişisel olmayan alanlarla görebiliyor (migration 008).

### Düzeltildi

- Site üzerinden randevu alma yeniden çalışıyor; müsaitlik haftalık takvime göre doğrulanıyor.
- Alınan randevular takvimde dolu görünüyor, admin iptalinde saat yeniden açılıyor.
- Telefon ve kodla iptal, telefondaki boşluklar yüzünden başarısız olmuyor.

## [1.0.0]

Sürüm takibi başlamadan önceki durum.

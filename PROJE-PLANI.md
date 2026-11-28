# OnlineKonser proje planı

İlk sürüm, telefondan ve bilgisayardan açılan bir 3B gece açık hava festivali olacak. Ziyaretçi tek başına dinleyebilecek veya bir oda koduyla arkadaşlarına katılabilecek. Oda katılımcıları sahnenin farklı yerlerinde dolaşırken aynı parçanın aynı saniyesini duyacak ve arkadaşlarını kalabalık içinde isimli, hareket eden avatarlar olarak görecek.

## Deneyim ve teknik yaklaşım

- **Konser alanı.** Three.js ile sahne, müzisyenler ve dört seyirci davranışı hazırlanacak. Seyirciler telefonla çekim yapacak, dans edecek, dinleyecek veya bir ya da iki çift halinde omuza çıkacak. Müzisyenler parçanın temposuna göre enstrüman çalma hareketleri yapacak. Bilgisayarda WASD ile hareket edilecek ve fareyle etrafa bakılacak. Mobilde ekranın solundaki joystick hareketi, sağ taraftaki sürükleme bakış yönünü kontrol edecek. Sahneye yaklaştıkça müzik güçlenecek, uzaklaştıkça kısılacak. Cihaza göre ışık, gölge ve model ayrıntısı ayarlanacak.
- **Lobi ve seçim.** Ziyaretçi 3B konser alanına girmeden sanatçıları görebilecek, parçaları önceden dinleyebilecek ve tercihlerini seçebilecek. Solo dinleyici kendi programını oluşturabilecek. Ortak programı oda sahibinin seçimlerinin mi, tüm katılımcıların seçimlerinin mi belirleyeceği açık. Davetlilere 3B alana geçmeden önce güncel ortak programı göstermek öneriliyor.
- **Ortak oda.** Oda sahibi odayı oluşturup davet kodunu paylaşabilecek ve tek başınayken de konseri başlatabilecek. Sunucu ortak programı, çalan parçayı ve başlangıç zamanını kalıcı olarak tutacak. Geç katılan veya yeniden bağlanan cihaz, sunucu zamanına göre parçanın o anki noktasından başlayacak. Avatar konumları oda içinde ayrı ve daha sık çalışan bir kanal üzerinden güncellenecek. Her dinleyici için ses seviyesi kendi konumuna göre hesaplanacak.
- **İlk yayın.** ChatGPT Sites üzerinde yerleşik HTTPS, sunucu uçları ve kalıcı veriyle başlanması öneriliyor. Avatar konumlarının sık güncellenmesi için gereken kanal desteği prototipte doğrulanacak. İlk kitle proje sahibi ve davetli arkadaşlar. İlk yayın bağlantısının bu kişilere kendi hesaplarıyla açılıp açılmadığı ve oda senkronu canlı ortamda doğrulanacak. Ön yüz, oda istekleri ve veri depolama ayrı tutulacak. Böylece kod, katalog ve gerekli veriler daha sonra kendi sunucumuza taşınabilecek. [ChatGPT Sites yayın ve erişim rehberi](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites)

## Uygulama sırası ve sorumluluklar

1. **Proje yöneticisi** ürün seçimlerini kullanıcıyla netleştirir, alt ajanların işini koordine eder, değişiklikleri gözden geçirir, testleri ve yayını yönetir.
2. **GPT-6.2 Astra** Three.js sahnesini, animasyonları, kontrolleri ve mesafeye bağlı sesi üstlenir. Sunucu zamanına göre oda eşitlemesini ve isimli avatarların konumlarını paylaşan ağ katmanını tasarlar ve uygular.
3. **GPT-6.2 Sol** yönetici kataloğunu, 3B alan öncesindeki lobi ve ön dinlemeyi, solo ve ortak program arayüzlerini, davet ekranlarını ve iki cihazlı kabul testinin uygulanmasını üstlenir. Ortak program arayüzü, seçim yetkisi karara bağlandığında buna göre uygulanır.
4. **İlk kabul testi.** Farklı ağlardaki bir telefon ve bir bilgisayar aynı odaya kodla katılır. İki ziyaretçi birbirini kalabalıkta ismiyle bulur ve karşı tarafın yürüyüşünü görür. Biri sahne önünde, diğeri uzakta durur. Aynı parçanın oynatma süreleri arasında en fazla **1 saniye** fark ve sahneye yakın cihazda daha güçlü ses beklenir. Parça değişimi ve geç katılım sırasında ölçüm tekrarlanır. Hedef, test sahnesinde mobilde **30 FPS**, masaüstünde **60 FPS**.

## İlk festival programı

İlk hedef iki grup ve iki solo sanatçıdan oluşan özgün bir festival kadrosu. Her sanatçı için yapay zekâ desteğiyle bir özgün aday parça hazırlanıp kataloğa alınmadan önce proje sahibinin değerlendirmesine sunulacak. Önceki Creative Commons deneme kataloğu yaklaşımı kapatıldı. Yönetici, onaylanan MP3 veya OGG kayıtlarını sanatçı, parça ve kullanım bilgileriyle kataloğa ekleyecek.

| Sanatçı (çalışma adı) | Aday parça (çalışma adı) | Düzenleme ve sahne önerisi |
| --- | --- | --- |
| Kıyı Devresi, elektro-rock dörtlüsü | İskele Işıkları | 112 BPM. Kısık elektrogitarla açılır, canlı davul ve analog bas girer. Son nakaratta iki gitar ayrı melodiler çalar. Solist ilk nakarat öncesinde mikrofonu sahne ışığına kaldırır. |
| Paslı Yelken, Anadolu saykodelik üçlüsü | Rüzgâr Tersine | Elektrik bağlama, bendir ve fuzz bas. 9/8 ritim 2+2+2+3 bölünür. Bağlama ve bendir düeti öncesinde grup ritmi alkışla seyirciye gösterir. |
| Aylin Kora, alternatif R&B solo | Geceye Bir Oda | 84 BPM. Rhodes, yumuşak sub bas ve efektsiz ana vokal. İlk dize tek beyaz spot altında söylenir. Finalde üç kat geri vokal duyulur. |
| Aras İmge, akustik indie solo | Sokak Uyumadan | 96 BPM. Parmakla çalınan gitar, döngü pedalına kaydedilen ritim ve armonika. Son nakarattan önce sanatçı gitarın gövdesine iki kez vurur. Kapanış yalnız gitar ve vokalle yapılır. |

## Müzik hakları ve sponsorluk

- Her aday parça için üretim aracı ve kullanılan hesap planı, insan katkıları, dış kaynaklar ve varsa izinler kaydedilecek. Yayın öncesinde aracın kullanım koşulları ve ilgili haklar, ön dinleme, konser yayını ve sponsorluk kapsamına göre değerlendirilecek.
- Olası sponsor paketi haftalık sabit ücretle lobi kartı, sahne yanı görünümü veya konser sonu kartı sunabilir. Yerleşim ve fiyat, ilk deneme sonrasında karara bağlanacak.

Gece açık hava festivali ve olası sponsor alanları için taslak görsel.

![Gece açık hava festivalinde sahne ve sponsor alanları](konser-sponsor-konsepti.png)

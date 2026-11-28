# OnlineKonser proje planı

İlk sürüm, telefondan ve bilgisayardan açılan bir 3B gece açık hava festivali olacak. Ziyaretçi tek başına dinleyebilecek veya bir oda koduyla arkadaşlarına katılabilecek. Oda katılımcıları sahnenin farklı yerlerinde dolaşırken aynı parçanın aynı saniyesini duyacak ve arkadaşlarını kalabalık içinde isimli, hareket eden avatarlar olarak görecek.

## Deneyim ve teknik yaklaşım

- **Konser alanı.** Three.js ile sahne, müzisyenler ve dört seyirci davranışı hazırlanacak. Seyirciler telefonla çekim yapacak, dans edecek, dinleyecek veya bir ya da iki çift halinde omuza çıkacak. Müzisyenler parçanın temposuna göre enstrüman çalma hareketleri yapacak. Bilgisayarda WASD ile hareket edilecek ve fareyle etrafa bakılacak. Mobilde ekranın solundaki joystick hareketi, sağ taraftaki sürükleme bakış yönünü kontrol edecek. Sahneye yaklaştıkça müzik güçlenecek, uzaklaştıkça kısılacak. Cihaza göre ışık, gölge ve model ayrıntısı ayarlanacak.
- **Solo ve oda.** Solo dinleyici kendi sırasını yönetebilecek. Oda sahibi odayı oluşturup davet kodunu paylaşabilecek. Başlamadan önce ortak parça sırası düzenlenebilecek ve oda sahibi tek başınayken de konseri başlatabilecek. Sunucu sırayı, çalan parçayı ve başlangıç zamanını kalıcı olarak tutacak. Geç katılan veya yeniden bağlanan cihaz, sunucu zamanına göre parçanın o anki noktasından başlayacak. Avatar konumları oda içinde ayrı ve daha sık çalışan bir kanal üzerinden güncellenecek. Her dinleyici için ses seviyesi kendi konumuna göre hesaplanacak.
- **Müzik kataloğu.** Yönetici MP3 veya OGG dosyasını, parça bilgileri ve kullanım izniyle birlikte kataloğa ekleyecek. Konser başlamadan odaya giren ziyaretçiye katalog açılacak. Ziyaretçi parçayı önceden dinleyebilecek ve parçanın yanındaki **+ Sıraya ekle** düğmesiyle ortak çalma listesine ekleyebilecek. Oda sahibi listeyi sıralayıp konseri başlatacak. İlk demo parça seçkisi, kataloğa eklenmeden önce kullanıcının beğenisine sunulacak.
- **İlk yayın.** ChatGPT Sites üzerinde yerleşik HTTPS, sunucu uçları ve kalıcı veriyle başlanması öneriliyor. Avatar konumlarının sık güncellenmesi için gereken kanal desteği prototipte doğrulanacak. İlk kitle proje sahibi ve davetli arkadaşlar. İlk yayın bağlantısının bu kişilere kendi hesaplarıyla açılıp açılmadığı ve oda senkronu canlı ortamda doğrulanacak. Ön yüz, oda istekleri ve veri depolama ayrı tutulacak. Böylece kod, katalog ve gerekli veriler daha sonra kendi sunucumuza taşınabilecek. [ChatGPT Sites yayın ve erişim rehberi](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites)

## Uygulama sırası ve sorumluluklar

1. **Proje yöneticisi** ürün seçimlerini kullanıcıyla netleştirir, alt ajanların işini koordine eder, değişiklikleri gözden geçirir, testleri ve yayını yönetir.
2. **GPT-6.2 Astra** Three.js sahnesini, animasyonları, kontrolleri ve mesafeye bağlı sesi üstlenir. Sunucu zamanına göre oda eşitlemesini ve isimli avatarların konumlarını paylaşan ağ katmanını tasarlar ve uygular.
3. **GPT-6.2 Sol** yönetici kataloğunu, lobiyi, solo ve ortak sıra arayüzlerini, davet ekranlarını ve iki cihazlı kabul testinin uygulanmasını üstlenir.
4. **İlk kabul testi.** Farklı ağlardaki bir telefon ve bir bilgisayar aynı odaya kodla katılır. İki ziyaretçi birbirini kalabalıkta ismiyle bulur ve karşı tarafın yürüyüşünü görür. Biri sahne önünde, diğeri uzakta durur. Aynı parçanın oynatma süreleri arasında en fazla **1 saniye** fark ve sahneye yakın cihazda daha güçlü ses beklenir. Parça değişimi ve geç katılım sırasında ölçüm tekrarlanır. Hedef, test sahnesinde mobilde **30 FPS**, masaüstünde **60 FPS**.

## Müzik hakları ve sponsorluk

- İlk katalog, ticari kullanıma izin veren açık lisanslı demo kayıtlarından oluşacak. CC0 veya CC BY gibi lisanslarda bestenin, icranın ve kaydın hak sahipliği ve kullanım kapsamı doğrulanacak. Kaynak ve izin her parçada saklanacak. CC BY kullanılırsa sanatçı adı, kaynak ve lisans belirtilecek, varsa değişiklikler bildirilecek. İzinleri yazılı alınmış özgün kayıtlar ileride değerlendirilebilir. [Creative Commons CC0](https://creativecommons.org/publicdomain/zero/1.0/), [Creative Commons CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- Türkiye yayını için FSEK m. 25 kapsamında umuma iletim yetkisi, m. 52 kapsamında mali haklara ilişkin sözleşmelerin yazılı olması ve hakların ayrı ayrı belirtilmesi, m. 80 kapsamında ise icracı ve fonogram yapımcısının bağlantılı hakları incelenecek. Fonogramın umuma iletiminde m. 80 uyarınca doğabilecek uygun bedel yükümlülüğü ve bundan feragat edilip edilemeyeceği yayın öncesinde değerlendirilecek. Parçanın lisans kaydı bu incelemeye temel oluşturacak. [Kültür ve Turizm Bakanlığı FSEK metni](https://telifhaklari.ktb.gov.tr/Eklenti/106879%2Cfikir-ve-sanat-eserleri-kanunupdf.pdf?0=)
- Olası sponsor paketi haftalık sabit ücretle lobi kartı, sahne yanı görünümü veya konser sonu kartı sunabilir. Yerleşim ve fiyat, ilk deneme sonrasında karara bağlanacak.

Gece açık hava festivali ve olası sponsor alanları için taslak görsel.

![Gece açık hava festivalinde sahne ve sponsor alanları](konser-sponsor-konsepti.png)

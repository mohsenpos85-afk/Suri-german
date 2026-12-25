# SURI 2.0: denetim, boşluk analizi ve yol haritası

Tarih: 25.12.2026 · Dal: `suri-2.0` · Temel: yayındaki sürüm (`polish-night`, db6c4f0)

## 1. Hangi sürüm doğruydu?

| Kaynak | Ne içeriyor | SURI-2.0'a ne alındı |
|---|---|---|
| GitHub `polish-night` (yayında) | En güncel tasarım, radyo, zamanlayıcı, hukuki sayfalar | Temel sürüm |
| `C:\Users\Nutzer\suri-german-latest` | GitHub'da olmayan **Badini Akademisi** | Alındı ve bağlandı |
| `C:\Users\Nutzer\Suri-german` | Android/iOS projesi, testler, CI, mağaza metinleri, Fransızca ve kaydedilmemiş Journey çevirileri | Android/iOS, testler, CI, mağaza dosyaları alındı. Fransızca ve Journey çevirileri `archive/` ve yedekte duruyor (bkz. 5) |

## 2. Yayındaki sürümde bulunan sorunlar

| # | Sorun | Etkisi | 2.0 |
|---|---|---|---|
| 1 | `claude-sonnet-4-20250514` 15.06.2026'da kapatıldı | AI sohbeti, Belge Asistanı, AI testi ve çeviri büyük ihtimalle hata veriyor | Model tek yerden ayarlanıyor. Sunucuya kurulmadı |
| 2 | Misafir her açılışta karşılama ekranına dönüyor | Günlük kullanım kırılıyor | Düzeltildi |
| 3 | AI sohbeti yalnızca Türkçe ve Soranice yazılmış | İngilizce, Arapça vb. kullanan Kürtçe görüyor | 8 dil/yazı |
| 4 | Dil listesinde içeriği olmayan Fransızca ve Japonca | Kullanıcı Kürtçe görüyor | Listeden çıkarıldı |
| 5 | "Şifremi unuttum" kod adımı açılmıyor | Hesaba dönülemiyor | Düzeltildi (gerçek e-postayla denenmedi) |
| 6 | 6 saniyelik açılış animasyonu her seferinde | İlk değer gecikiyor | Yalnızca ilk açılışta, 2,7 sn |
| 7 | Kurmancî seçen kullanıcı sağdan sola düzen ve Soranice görüyor | Öncelikli kitle kaybı | Yeni ekranlar tamamen Kurmancî, eski dersler hâlâ Soranice |
| 8 | Ana kod dosyası 4,8 MB (gzip 1,7 MB), Journey 2,5 MB | Zayıf internette yavaş ilk açılış | **Açık**, sıradaki teknik iş |
| 9 | Kelime sözlüğünde 9 eksik Kürtçe örnek | Küçük | Açık |

Güçlü yanlar: 6 seviyede geniş içerik, 7 dil, çevrimdışı çalışma, ekran erişilebilirliği, takipsiz yapı.

## 3. MiroFish araştırması: nasıl okudum

40 tur, 6 yapay persona. Bu **gerçek müşteri verisi değildir**. Personalar birbirini tekrar ediyor (örneğin Emre aynı cümleyi 8'den fazla kez yazıyor), bu yüzden "40 mesaj" 40 kişi demek değil. Rapordaki alıntılar da gerçek kişilere ait değil, reklamda kullanılamaz.

Yine de bir hipotez üretiyor: *kısa, yarın işe yarayacak, kendi dilinde, kayıt istemeden.* 2.0 bu hipotezi sınanabilir hale getiriyor.

## 4. 2.0'da eklenenler

- **Onboarding:** dil, seviye, hedef, süre. Sonra doğrudan alıştırma. Hesap istemez.
- **"10 dakikam var":** 5/10/15/30 dk. Kelime, dinleme, konuşma, tekrar.
- **Almanya'da Hayat:** 5 senaryo (doktor, hastalık bildirimi, Anmeldung, ev sahibi, iş görüşmesi). B1 ve üstüne daha zor cevaplar.
- **Hatalarım:** 1, 3, 7, 14 gün aralıklı tekrar.
- **Konuş:** adım adım diyaloglar ve 8 AI rolü. Mikrofon destekleniyorsa hangi kelimelerin anlaşıldığını gösterir, telaffuz notu vermez.
- **Belge Asistanı:** gönderilmeden önce fotoğrafta kişisel bilgileri karartma.
- **5 sekmeli gezinme.** Eski bölümlerin hepsi Profil altında.
- **Seri koruması:** haftada bir kaçırılan gün affedilir.
- **Ölçüm:** 11 olay sayacı, yalnızca cihazda, metin kaydetmez. `?metrics=1` ile Profil'de görünür.
- **Sunucu taslağı:** kullanıcı başına kesin günlük AI sınırı (`supabase/migrations/20261225_ai_usage.sql`). Hiçbir yere uygulanmadı.

## 5. İstekten bilerek ayrıldığım noktalar

1. **Hepsini bir kerede yapmadım.** İstek 30'dan fazla senaryo ve 5 faz içeriyor. Senin de yazdığın gibi az ve sağlam başladım.
2. **"Sınav için Goethe/telc/DTZ" genişletmesi beklemeli.** Mevcut sınav bölümü duruyor. Yeni denemeler resmî yapıya karşı uzman kontrolü ister.
3. **Fransızca eklenmedi.** Yaklaşık 4.800 metin hazır ama yeni ekranlarda yok. Öncelik Türkçe ve Kurmancî.
4. **Fiyat testi gerçek kullanıcı olmadan anlamsız.** Önce 7. gün geri dönüşü ölçülmeli.
5. **Ömür boyu €89,99 planı** ile €39,99/yıl çelişiyor: 27 ayda kendini amorti ediyor, AI maliyeti ise sürüyor. Kaldırılmasını veya AI hariç tutulmasını öneriyorum.

## 6. Birim ekonomisi (hesap, ölçüm değil)

Varsayımlar: Haiku 5.5 $0,10 / $0,50 (1 M token, giriş/çıkış). Mağaza %15. KDV %19. $ = € alındı (temkinli). Bir mesaj yaklaşık 900 giriş + 150 çıkış token, bir belge 5.500 + 1.500. Barındırma tahmini €55/ay (Vercel, Supabase, Apple, alan adı); bu kalemlerin güncel fiyatını satıştan önce doğrula.

| | Aylık €4,99 | Yıllık €39,99 (aya bölünmüş) |
|---|---|---|
| KDV ve mağaza sonrası | €3,56 | €2,38 |
| Tipik AI (200 mesaj, 5 belge) | €0,04 | €0,04 |
| Sınırdaki AI (1.800 mesaj, 30 belge) | €0,34 | €0,34 |
| Katkı (tipik) | €3,52 | €2,34 |
| Sabit gideri karşılayan abone | 16 | 24 |

Sonuç: metin tabanlı AI ucuz, asıl maliyet müşteri kazanma ve destek olacak. Gerçek zamanlı sesli AI bu tabloda **yok** ve ayrıca hesaplanmalı.

## 7. Sıradaki adımlar

| Sıra | İş | Kimden ne lazım |
|---|---|---|
| 1 | Kurmancî ve Soranice metinlerin anadili kontrolü | Senden 1–2 kişi |
| 2 | 5 gerçek kullanıcıyla 15 dakikalık deneme (soru: "Yarın doktoru arayabilir misin?") | Senden tanıdıklar |
| 3 | SURI 2.0 için ayrı Supabase projesi, AI'yi bağlama | Senin onayın |
| 4 | Kod bölme: ilk yüklemeyi küçültme | – |
| 5 | Jobcenter, eczane, Ausländerbehörde, Kita, banka senaryoları | 2. adımın sonucu |
| 6 | Pazarlama paketi (30 video fikri, mağaza metinleri, 30/90 gün planı) | 2. adımın sonucu |

## 8. Yayından önce engeller

İşletme bilgileri (Impressum), radyo lisansları, ödeme açılmadan önce iptal ve cayma butonları, iPhone ve Android'de gerçek cihaz testi.

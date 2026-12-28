# CalcLab — Etkileşimli LibreOffice Calc Öğrenme Platformu

🌐 **Canlı Site (Ücretsiz Açık Erişim):** https://teslareisinfedaisi.github.io/calclab-libreoffice-akademi/

**CalcLab**, kurulum yapmadan, video izlemeden, doğrudan tarayıcı içinde **gerçek LibreOffice Calc formülleri (`;` argüman ayırıcılı)** yazarak pratik yapmayı sağlayan freeCodeCamp tarzında Türkçe bir öğrenme platformudur.

Hesaplama motoru olarak `eval()` veya basit regex çözücüler yerine gerçek elektronik tablo motoru **`hyperformula@3.5.0`** (`functionArgSeparator: ';'`) kullanılır. Tüm ders içerikleri, ilerleme takibi ve tablo verileri %100 istemci taraflı (`localStorage`) çalışır.

---

## Yapay Zekâ (AI) Kullanım ve Şeffaflık Beyanı

* **Yapay Zekâ Desteği:** Bu projenin yazılım mimarisi, arayüz tasarımı, tüm ders anlatımları, görev senaryoları, ipuçları, fonksiyon sözlüğü ve doğrulama testleri **yapay zekâ (AI)** desteğiyle oluşturulmuş ve geliştirilmiştir.
* **Sorumluluk Reddi:** Tüm derslerin örnek çözümleri `hyperformula@3.5.0` motoru üzerinden otomatik doğrulama scriptiyle (`npm run verify-lessons`) test edilmiş olsa da içeriklerin eksiksizliği veya kurumsal/akademik kararlarda kullanımıyla ilgili garanti verilmemektedir.
* **Hata Bildirimi ve Katkı:** Eksik, hata, yazım yanlışı veya yeni ders önerilerinizi [GitHub Issues](https://github.com/TeslaReisinFedaisi/calclab-libreoffice-akademi/issues) üzerinden paylaşabilirsiniz.

---

## LibreOffice Calc’a Özel Yapı

* **Noktalı Virgül (`;`) Argüman Ayırıcısı:** LibreOffice Calc standardına uygun olarak tüm çoklu parametreli formüller **`;`** ile ayrılır (ör. `=IF(B2>=60; "Geçti"; "Kaldı")`, `=VLOOKUP(E2; A2:C6; 2; 0)`).
* **Canlı Parametre İpucu:** Parantez içindeyken aktif parametre `;` ayırıcısına göre vurgulanır.
* **Calc Hata Kodları:** `#NAME?`, `#VALUE!`, `#REF!`, `#N/A`, `#DIV/0!`, `#NUM!` (`Err:502/503`), `#ERROR!` (`Err:508/509`), `#CYCLE!` (`Err:522`) hataları Türkçe açıklamalarla gösterilir.
* **CSV Dışa Aktarım:** Serbest Çalışma Alanı (`/serbest`) dosyaları LibreOffice Calc’ta sorunsuz açılacak UTF-8 BOM ve `;` ayırıcılı formatta indirilir.

## Özellikler (`v1.0.0` — 7 Modül, 44 Ders)

* **4 Ana Görünüm:** Anasayfa (`/`), Müfredat Haritası (`/mufredat`), Etkileşimli Ders Ekranı (`/ders/:id`), Serbest Çalışma Alanı (`/serbest`).
* **Sürükle-Doldur (Fill Handle):** Göreli referanslar kayarken `$` mutlak/karma referanslar sabit kalır.
* **Referans Vurgulama & Canlı Otomatik Tamamlama:** Türkçe/İngilizce ön eklerle öneri ve anlık renkli hücre vurgusu.
* **Türkçe ↔ İngilizce Fonksiyon Sözlüğü:** 45 fonksiyonu kapsayan aranabilir yan panel.
* **Modül Geçiş Görevleri & Sıralı Kilit:** Her modülün sonunda kapsamlı bir geçiş görevi yer alır; sonraki modül ancak önceki modülün tamamı ve geçiş görevi bitince açılır.
* **Test Sonuçları Önceliği:** Önce kural bazlı test sonuç kartları, ardından tamamlama bildirimi ve sonraki derse geçiş butonu gösterilir.
* **Hücre Biçimlendirme & Yedekleme:** `24.000 ₺` / `%20` görünümü ve JSON ilerleme yedeği.

| Modül | Başlık | Seviye | Ders Sayısı |
| :--- | :--- | :--- | :---: |
| **Modül 1** | Temel İşlemler ve Hücre Mantığı (`Hücre`, `=`, `+ - * /`, `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `COUNTA`, `$`, `$A1/A$1` + Geçiş Görevi) | Başlangıç | 9 |
| **Modül 2** | Mantıksal Fonksiyonlar ve Karar Verme (`IF`, `AND`, `OR`, İç İçe `IF`, `IFS`, `IFERROR` + Geçiş Görevi) | Başlangıç | 6 |
| **Modül 3** | Koşullu Sayma ve Özetleme (`COUNTIF`, `SUMIF`, `AVERAGEIF`, `COUNTIFS`, `SUMIFS` + Geçiş Görevi) | Orta | 6 |
| **Modül 4** | Metin İşleme ve Veri Temizleme (`LEFT`, `RIGHT`, `MID`, `LEN`, `TRIM`, `UPPER`, `LOWER`, `PROPER`, `CONCATENATE/&`, `FIND/SEARCH` + Geçiş Görevi) | Orta | 6 |
| **Modül 5** | Tarih Hesaplamaları (`YEAR`, `MONTH`, `DAY`, `DATE`, `EOMONTH`, `NETWORKDAYS` + Geçiş Görevi) | Orta | 5 |
| **Modül 6** | Tablo Arama ve Gerçek Hayat Projeleri (`VLOOKUP`, `MATCH`, `INDEX+MATCH`, Final Mini Projesi + Geçiş Görevi) | İleri | 6 |
| **Modül 7** | İş Hayatı Araçları (`ROUND`, `ROUNDUP`, `ROUNDDOWN`, `SUBSTITUTE`, `SUMPRODUCT`, `CHOOSE`, `LARGE`, `SMALL` + Bitirme Görevi) | İleri | 6 |

---

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Doğrulama ve derleme komutları:

```bash
npm run verify-lessons   # 7 modül, 44 dersin tamamını HyperFormula (';' modu) ile doğrula
npm test                 # Birim testleri
npm run build            # Üretim derlemesi
```

## Lisans

Bu proje, `hyperformula@3.5.0` bağımlılığıyla uyumlu olacak şekilde **GNU General Public License v3.0 (GPL-3.0)** kapsamında lisanslanmıştır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.

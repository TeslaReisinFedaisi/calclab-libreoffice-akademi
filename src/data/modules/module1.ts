import type { CurriculumModule } from '../../types/lesson';

export const module1: CurriculumModule = {
  id: 'module-1',
  order: 1,
  title: 'Temel İşlemler ve Hücre Mantığı',
  description:
    'Hücre/satır/sütun yapısını, eşittir (=) işaretini, dört işlemi, temel özet fonksiyonlarını (SUM, AVERAGE, MIN, MAX, COUNT, COUNTA) ve mutlak/karma referans ($) mantığını öğren.',
  difficulty: 'Başlangıç',
  lessons: [
    {
      id: 'm1-1-hucre-satir-sutun',
      moduleId: 'module-1',
      order: 1,
      title: 'Hücre, Satır ve Sütun Nedir?',
      difficulty: 'Başlangıç',
      functions: ['Hücre', 'A1'],
      conceptSummary:
        'LibreOffice Calc’ta **sütunlar** harflerle (`A`, `B`, `C`...), **satırlar** ise sayılarla (`1`, `2`, `3`...) gösterilir. Bir sütun ile bir satırın kesiştiği kutuya **hücre** denir ve ikisinin birleşimiyle adlandırılır (örneğin `C3`).',
      syntax: {
        english: 'Sütun Harfi + Satır Numarası → B2, C3',
        note: 'Bu derste formül yazmana gerek yok; sadece hedef hücrelere tıklayıp değer gir.',
      },
      example: {
        formula: 'B2 ← Calc  |  C3 ← 42',
        explanation: 'B sütunu 2. satıra metin, C sütunu 3. satıra sayı yazılır.',
        output: 'Doğrudan giriş',
      },
      task:
        '1. **`B2`** hücresine (B sütunu, 2. satır) tıkla ve **`Calc`** yazıp `Enter`’a bas.\n2. **`C3`** hücresine (C sütunu, 3. satır) tıkla ve **`42`** yazıp `Enter`’a bas.\n3. Alttaki **Kontrol Et** butonuna tıkla.',
      initialGrid: [
        ['Görev', 'B Sütunu', 'C Sütunu'],
        ['Metin Girişi (B2)', null, null],
        ['Sayı Girişi (C3)', null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'A2', 'C2', 'A3', 'B3'],
      targetCells: ['B2', 'C3'],
      tests: [
        {
          id: 'm1-1-b2',
          cell: 'B2',
          description: 'B2 hücresine "Calc" metni girilmeli',
          expectedValue: 'Calc',
          requireFormula: false,
          customMessages: {
            empty: 'B2 hücresi boş. B sütunu ile 2. satırın kesişimine tıklayıp Calc yaz.',
          },
        },
        {
          id: 'm1-1-c3',
          cell: 'C3',
          description: 'C3 hücresine 42 sayısı girilmeli',
          expectedValue: 42,
          requireFormula: false,
          customMessages: {
            empty: 'C3 hücresi boş. C sütunu ile 3. satırın kesişimine tıklayıp 42 yaz.',
          },
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Sağdaki tabloda sarı kesikli çerçeveyle vurgulanan `B2` ve `C3` hücrelerine tıkla. Başında `=` işareti kullanmana gerek yok.',
        },
        {
          level: 2,
          label: 'Hücreye Giriş',
          content: '`B2` hücresini seçip doğrudan `Calc` yaz ve Enter’a bas. Ardından `C3` hücresini seçip `42` yaz ve Enter’a bas.',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'B2: Calc\nC3: 42',
        },
      ],
      sampleSolutions: {
        B2: 'Calc',
        C3: '42',
      },
    },
    {
      id: 'm1-2-esittir-ilk-hesaplama',
      moduleId: 'module-1',
      order: 2,
      title: 'Eşittir (=) İşareti ve İlk Hesaplama',
      difficulty: 'Başlangıç',
      functions: ['=', '+'],
      conceptSummary:
        'LibreOffice Calc’ta bir hücreye `10+20` yazarsan bunu düz **metin** sanır; hesaplama yapması için başına mutlaka **`=`** koymalısın. Başına `=` konduğunda Calc sonucu otomatik hesaplar.',
      syntax: {
        english: '=10+20   |   =B3+C3',
        note: 'Hesaplama yaptırmak için başına mutlaka = koymalısın.',
      },
      example: {
        formula: '=10+20',
        explanation: 'Başında = olduğu için Calc işlemi hesaplayıp sonucu gösterir.',
        output: '30',
      },
      task:
        '1. **`D2`** hücresine **`=10+20`** yazarak ilk formülünü çalıştır (`30` çıkmalı).\n2. **`D3`** hücresine tablodaki iki sayıyı hücre adresiyle topla: **`=B3+C3`** (`40` çıkmalı).',
      initialGrid: [
        ['Adım', 'Sayı 1', 'Sayı 2', 'Sonuç'],
        ['1. Sabit Hesaplama', null, null, null],
        ['2. Hücre ile Toplama', 15, 25, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'A2', 'B2', 'C2', 'A3', 'B3', 'C3'],
      targetCells: ['D2', 'D3'],
      tests: [
        {
          id: 'm1-2-d2',
          cell: 'D2',
          description: 'İlk formül =10+20 ile 30 hesaplanmalı',
          expectedValue: 30,
          requireFormula: true,
          requiredPatterns: [
            { pattern: '10\\s*\\+\\s*20', message: 'D2 hücresine =10+20 formülünü yazmalısın.' },
          ],
          customMessages: {
            hardcoded: "Sonuç doğru ama formül kullanmadın! Elle 30 yazmak yerine '=10+20' yazmalısın.",
          },
        },
        {
          id: 'm1-2-d3',
          cell: 'D3',
          description: 'Hücre referanslarıyla toplama (=B3+C3) → 40',
          expectedValue: 40,
          requireFormula: true,
          requiredPatterns: [
            { pattern: '\\$?B\\$?3', message: 'D3 formülünde B3 hücresine başvurmalısın.' },
            { pattern: '\\$?C\\$?3', message: 'D3 formülünde C3 hücresine başvurmalısın.' },
          ],
          customMessages: {
            hardcoded: "Sonuç doğru ama formül kullanmadın! Elle 40 yazmak yerine '=B3+C3' yazmalısın.",
          },
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'İlk hücrede sayıları (`10+20`), ikinci hücrede ise `15` ve `25` yerine bulundukları adresleri (`B3` ve `C3`) topla. İkisinin de başına `=` koy.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'D2: `=10+20` • D3: `=B3+C3`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'D2: =10+20\nD3: =B3+C3',
        },
      ],
      sampleSolutions: {
        D2: '=10+20',
        D3: '=B3+C3',
      },
    },
    {
      id: 'm1-3-dort-islem',
      moduleId: 'module-1',
      order: 3,
      title: 'Hücre Referansı ve Dört İşlem (+, -, *, /)',
      difficulty: 'Başlangıç',
      functions: ['+', '-', '*', '/'],
      conceptSummary:
        'LibreOffice Calc’ta sayıları doğrudan yazmak yerine hücre adresleriyle işlem yaparız. Böylece birim fiyat veya adet değiştiğinde sonuç anında güncellenir.',
      syntax: {
        english: '=B2*C2   |   =D2-E2   |   =F2/C2',
        note: 'Tüm formüller eşittir (=) işaretiyle başlar.',
      },
      example: {
        formula: '=B2*C2',
        explanation: 'B2’deki fiyat ile C2’deki adedi çarparak toplam tutarı hesaplar.',
        output: '4500',
      },
      task:
        'Sipariş tablosunda:\n1. D2 hücresine Ara Toplam (Fiyat * Adet) formülünü yaz.\n2. F2 hücresine Net Tutar (Ara Toplam - İndirim) formülünü yaz.\n3. G2 hücresine İndirimli Birim Maliyet (Net Tutar / Adet) formülünü yaz.',
      initialGrid: [
        ['Ürün', 'Birim Fiyat', 'Adet', 'Ara Toplam', 'İndirim', 'Net Tutar', 'Birim Maliyet'],
        ['Klavye', 1500, 3, null, 300, null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'G1', 'A2', 'B2', 'C2', 'E2'],
      targetCells: ['D2', 'F2', 'G2'],
      tests: [
        {
          id: 'm1-3-d2',
          cell: 'D2',
          description: 'Ara Toplam (B2 * C2) hesaplanmalı',
          expectedValue: 4500,
          requiredPatterns: [
            { pattern: '\\$?B\\$?2', message: 'Formülde B2 (Birim Fiyat) hücresine başvurmalısın.' },
            { pattern: '\\$?C\\$?2', message: 'Formülde C2 (Adet) hücresine başvurmalısın.' },
          ],
        },
        {
          id: 'm1-3-f2',
          cell: 'F2',
          description: 'Net Tutar (D2 - E2) hesaplanmalı',
          expectedValue: 4200,
          requiredPatterns: [
            { pattern: '\\$?D\\$?2', message: 'Formülde D2 (Ara Toplam) hücresine başvurmalısın.' },
            { pattern: '\\$?E\\$?2', message: 'Formülde E2 (İndirim) hücresine başvurmalısın.' },
          ],
        },
        {
          id: 'm1-3-g2',
          cell: 'G2',
          description: 'İndirimli Birim Maliyet (F2 / C2) hesaplanmalı',
          expectedValue: 1400,
          requiredPatterns: [
            { pattern: '\\$?F\\$?2', message: 'Formülde F2 (Net Tutar) hücresine başvurmalısın.' },
            { pattern: '\\$?C\\$?2', message: 'Formülde C2 (Adet) hücresine başvurmalısın.' },
          ],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Sayıları elle çarpma; hücre adreslerini (`B2`, `C2`, `D2`, `E2`, `F2`) birbirine operatörlerle bağla.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'D2 için `=B2*C2`, F2 için `=D2-E2` ve G2 için `=F2/C2` yapısını kullan.',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'D2: =B2*C2\nF2: =D2-E2\nG2: =F2/C2',
        },
      ],
      sampleSolutions: {
        D2: '=B2*C2',
        F2: '=D2-E2',
        G2: '=F2/C2',
      },
    },
    {
      id: 'm1-4-sum',
      moduleId: 'module-1',
      order: 4,
      title: 'SUM ile Aralık Toplama',
      difficulty: 'Başlangıç',
      functions: ['SUM'],
      conceptSummary:
        'Yüzlerce hücreyi `+` ile tek tek toplamak hem yavaş hem hataya açıktır. `SUM` fonksiyonu belirtilen hücre aralığını tek hamlede güvenilir biçimde toplar.',
      syntax: {
        english: '=SUM(number1; [number2]; ...)',
        turkish: '=TOPLA(sayı1; [sayı2]; ...)',
        note: 'Bitişik hücreler için iki nokta üst üste (:) ile aralık yazılır: B2:B6.',
      },
      example: {
        formula: '=SUM(B2:B6)',
        explanation: 'B2’den B6’ya kadar olan beş satış hücresini toplar.',
        output: '25000',
      },
      task:
        '1. B7 hücresine Ocak satışlarının toplamını (`B2:B6`) hesapla.\n2. C7 hücresine Şubat satışlarının toplamını (`C2:C6`) hesapla.',
      initialGrid: [
        ['Ürün', 'Ocak (TL)', 'Şubat (TL)'],
        ['Klavye', 4500, 5200],
        ['Mouse', 2800, 3100],
        ['Monitör', 12500, 14000],
        ['Kulaklık', 3200, 2900],
        ['Webcam', 2000, 2300],
        ['Genel Toplam', null, null],
      ],
      cellFormats: {
        'B2:C7': 'currency',
      },
      lockedCells: [
        'A1', 'B1', 'C1',
        'A2', 'B2', 'C2',
        'A3', 'B3', 'C3',
        'A4', 'B4', 'C4',
        'A5', 'B5', 'C5',
        'A6', 'B6', 'C6',
        'A7',
      ],
      targetCells: ['B7', 'C7'],
      tests: [
        {
          id: 'm1-4-b7',
          cell: 'B7',
          description: 'Ocak toplamı SUM(B2:B6) ile hesaplanmalı',
          expectedValue: 25000,
          requiredFunctions: ['SUM'],
          requiredRange: 'B2:B6',
        },
        {
          id: 'm1-4-c7',
          cell: 'C7',
          description: 'Şubat toplamı SUM(C2:C6) ile hesaplanmalı',
          expectedValue: 27500,
          requiredFunctions: ['SUM'],
          requiredRange: 'C2:C6',
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Hücreleri `+` ile tek tek yazmak yerine başlangıç ve bitiş hücresini aralık (`B2:B6`) olarak ver.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'B7: `=SUM(B2:B6)` — aynı mantıkla C sütunu için `C2:C6` aralığını yaz.',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'B7: =SUM(B2:B6)\nC7: =SUM(C2:C6)',
        },
      ],
      sampleSolutions: {
        B7: '=SUM(B2:B6)',
        C7: '=SUM(C2:C6)',
      },
    },
    {
      id: 'm1-5-average-min-max',
      moduleId: 'module-1',
      order: 5,
      title: 'AVERAGE, MIN ve MAX ile Temel İstatistik',
      difficulty: 'Başlangıç',
      functions: ['AVERAGE', 'MIN', 'MAX'],
      conceptSummary:
        'Bir veri kümesine hızlıca göz atmak için ortalama (`AVERAGE`), en küçük değer (`MIN`) ve en büyük değer (`MAX`) en temel özet metriklerdir.',
      syntax: {
        english: '=AVERAGE(range)   |   =MIN(range)   |   =MAX(range)',
        turkish: '=ORTALAMA(aralık)   |   =MİN(aralık)   |   =MAK(aralık)',
      },
      example: {
        formula: '=AVERAGE(B2:B6)',
        explanation: 'B2:B6 aralığındaki sınav notlarının aritmetik ortalamasını bulur.',
        output: '70',
      },
      task:
        'Sınav notları `B2:B6` aralığındadır:\n1. E2 hücresine ortalama notu (`AVERAGE`).\n2. E3 hücresine en düşük notu (`MIN`).\n3. E4 hücresine en yüksek notu (`MAX`) hesapla.',
      initialGrid: [
        ['Öğrenci', 'Not', null, 'İstatistik', 'Değer'],
        ['Deniz', 70, null, 'Ortalama', null],
        ['Mert', 45, null, 'En Düşük', null],
        ['Selin', 95, null, 'En Yüksek', null],
        ['Ege', 60, null, null, null],
        ['Zehra', 80, null, null, null],
      ],
      lockedCells: [
        'A1', 'B1', 'D1', 'E1',
        'A2', 'B2', 'D2',
        'A3', 'B3', 'D3',
        'A4', 'B4', 'D4',
        'A5', 'B5',
        'A6', 'B6',
      ],
      targetCells: ['E2', 'E3', 'E4'],
      tests: [
        {
          id: 'm1-5-e2',
          cell: 'E2',
          description: 'Ortalama not AVERAGE(B2:B6) ile hesaplanmalı',
          expectedValue: 70,
          requiredFunctions: ['AVERAGE'],
          requiredRange: 'B2:B6',
        },
        {
          id: 'm1-5-e3',
          cell: 'E3',
          description: 'En düşük not MIN(B2:B6) ile bulunmalı',
          expectedValue: 45,
          requiredFunctions: ['MIN'],
          requiredRange: 'B2:B6',
        },
        {
          id: 'm1-5-e4',
          cell: 'E4',
          description: 'En yüksek not MAX(B2:B6) ile bulunmalı',
          expectedValue: 95,
          requiredFunctions: ['MAX'],
          requiredRange: 'B2:B6',
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Üç metrik de aynı veri aralığı olan `B2:B6` üzerinde çalışır.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: '`=AVERAGE(B2:B6)`, `=MIN(B2:B6)` ve `=MAX(B2:B6)` fonksiyonlarını ilgili hücrelere yaz.',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'E2: =AVERAGE(B2:B6)\nE3: =MIN(B2:B6)\nE4: =MAX(B2:B6)',
        },
      ],
      sampleSolutions: {
        E2: '=AVERAGE(B2:B6)',
        E3: '=MIN(B2:B6)',
        E4: '=MAX(B2:B6)',
      },
    },
    {
      id: 'm1-6-count-counta',
      moduleId: 'module-1',
      order: 6,
      title: 'COUNT ve COUNTA Farkı',
      difficulty: 'Başlangıç',
      functions: ['COUNT', 'COUNTA'],
      conceptSummary:
        'Gerçek verilerde bazı hücreler boş ya da metin olabilir. `COUNT` yalnızca **sayısal** hücreleri sayarken, `COUNTA` boş olmayan **tüm** hücreleri (metin + sayı) sayar.',
      syntax: {
        english: '=COUNT(range)   |   =COUNTA(range)',
        turkish: '=BAĞ_DEĞ_SAY(aralık)   |   =BAĞ_DEĞ_DOLU_SAY(aralık)',
        note: 'Eksik veya "Gelmedi" yazılmış kayıtları ayırt etmek için birebirdir.',
      },
      example: {
        formula: '=COUNT(B2:B7)',
        explanation: 'B2:B7 içinde sadece sayı girilmiş hücreleri sayar; boş ve metin hücreleri atlar.',
        output: '4',
      },
      task:
        'Yoklama/not tablosunda bazı öğrenciler sınava girmedi:\n1. E2 hücresine notu (sayısal değer) girilmiş öğrenci sayısını `COUNT` ile bul (`B2:B7`).\n2. E3 hücresine listedeki dolu toplam öğrenci adı sayısını `COUNTA` ile bul (`A2:A7`).\n3. E4 hücresine B2:B7 aralığındaki boş olmayan tüm hücreleri (metin dahil) `COUNTA` ile say.',
      initialGrid: [
        ['Öğrenci', 'Not', null, 'Rapor', 'Sayı'],
        ['Ayşe', 85, null, 'Sayısal Not Adedi', null],
        ['Burak', 'Girmedi', null, 'Toplam Öğrenci', null],
        ['Cem', 72, null, 'B Sütunu Dolu Hücre', null],
        ['Derya', null, null, null, null],
        ['Emre', 90, null, null, null],
        ['Fatma', 64, null, null, null],
      ],
      lockedCells: [
        'A1', 'B1', 'D1', 'E1',
        'A2', 'B2', 'D2',
        'A3', 'B3', 'D3',
        'A4', 'B4', 'D4',
        'A5', 'B5',
        'A6', 'B6',
        'A7', 'B7',
      ],
      targetCells: ['E2', 'E3', 'E4'],
      tests: [
        {
          id: 'm1-6-e2',
          cell: 'E2',
          description: 'Sadece sayısal notlar COUNT(B2:B7) ile sayılmalı',
          expectedValue: 4,
          requiredFunctions: ['COUNT'],
          requiredRange: 'B2:B7',
        },
        {
          id: 'm1-6-e3',
          cell: 'E3',
          description: 'Toplam öğrenci adı COUNTA(A2:A7) ile sayılmalı',
          expectedValue: 6,
          requiredFunctions: ['COUNTA'],
          requiredRange: 'A2:A7',
        },
        {
          id: 'm1-6-e4',
          cell: 'E4',
          description: 'B2:B7 dolu hücreler COUNTA(B2:B7) ile sayılmalı',
          expectedValue: 5,
          requiredFunctions: ['COUNTA'],
          requiredRange: 'B2:B7',
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: '`B3` hücresinde "Girmedi" metni, `B4` hücresinde ise boşluk var. `COUNT` ikisini de saymaz; `COUNTA` metni sayar ama boşluğu saymaz.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'E2: `=COUNT(B2:B7)`, E3: `=COUNTA(A2:A7)`, E4: `=COUNTA(B2:B7)`.',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'E2: =COUNT(B2:B7)\nE3: =COUNTA(A2:A7)\nE4: =COUNTA(B2:B7)',
        },
      ],
      sampleSolutions: {
        E2: '=COUNT(B2:B7)',
        E3: '=COUNTA(A2:A7)',
        E4: '=COUNTA(B2:B7)',
      },
    },
    {
      id: 'm1-7-mutlak-referans',
      moduleId: 'module-1',
      order: 7,
      title: 'Göreli vs Mutlak Referans ($)',
      difficulty: 'Başlangıç',
      functions: ['$'],
      conceptSummary:
        'Bir formülü aşağı kopyaladığında hücre adresleri kayar (`B2` → `B3`). Ancak KDV oranı veya döviz kuru gibi tek bir sabit hücreye başvururken `$` koyarak sütun ve satırı kilitleriz.',
      syntax: {
        english: '=B2*(1+$E$2)',
        note: 'Klavyede F4 tuşu LibreOffice Calc’ta referansa otomatik $ ekler.',
      },
      example: {
        formula: '=B2*(1+$E$2)',
        explanation: 'B2 fiyatı göreceli kalırken E2 KDV oranı her satırda sabit tutulur.',
        output: '24000',
      },
      task:
        'E2 hücresinde %20 KDV oranı (`0.2`) sabit verilmiştir. C2:C5 hücrelerine her ürünün kendi fiyatını (`B2:B5`) baz alıp E2 hücresini mutlak referans (`$E$2`) ile sabitleyen KDV dahil fiyat formüllerini yaz.',
      initialGrid: [
        ['Ürün', 'KDV Hariç', 'KDV Dahil', null, 'KDV Oranı'],
        ['Laptop', 20000, null, null, 0.2],
        ['Tablet', 10000, null, null, null],
        ['Telefon', 15000, null, null, null],
        ['Saat', 5000, null, null, null],
      ],
      cellFormats: {
        'B2:C5': 'currency',
        E2: 'percent',
      },
      lockedCells: [
        'A1', 'B1', 'C1', 'E1',
        'A2', 'B2', 'E2',
        'A3', 'B3',
        'A4', 'B4',
        'A5', 'B5',
      ],
      targetCells: ['C2', 'C3', 'C4', 'C5'],
      tests: [
        {
          id: 'm1-7-c2',
          cell: 'C2',
          description: 'Laptop KDV dahil fiyatı ($E$2 sabit referanslı)',
          expectedValue: 24000,
          requiredPatterns: [
            { pattern: '\\$E\\$2', message: 'KDV oranı hücresini mutlak referans ($E$2) olarak sabitlemelisin.' },
            { pattern: '\\$?B\\$?2', message: 'C2 formülü B2 hücresine başvurmalı.' },
          ],
        },
        {
          id: 'm1-7-c3',
          cell: 'C3',
          description: 'Tablet KDV dahil fiyatı ($E$2 sabit referanslı)',
          expectedValue: 12000,
          requiredPatterns: [
            { pattern: '\\$E\\$2', message: 'KDV oranı hücresini mutlak referans ($E$2) olarak sabitlemelisin.' },
            { pattern: '\\$?B\\$?3', message: 'C3 formülü B3 hücresine başvurmalı.' },
          ],
        },
        {
          id: 'm1-7-c4',
          cell: 'C4',
          description: 'Telefon KDV dahil fiyatı ($E$2 sabit referanslı)',
          expectedValue: 18000,
          requiredPatterns: [
            { pattern: '\\$E\\$2', message: 'KDV oranı hücresini mutlak referans ($E$2) olarak sabitlemelisin.' },
            { pattern: '\\$?B\\$?4', message: 'C4 formülü B4 hücresine başvurmalı.' },
          ],
        },
        {
          id: 'm1-7-c5',
          cell: 'C5',
          description: 'Saat KDV dahil fiyatı ($E$2 sabit referanslı)',
          expectedValue: 6000,
          requiredPatterns: [
            { pattern: '\\$E\\$2', message: 'KDV oranı hücresini mutlak referans ($E$2) olarak sabitlemelisin.' },
            { pattern: '\\$?B\\$?5', message: 'C5 formülü B5 hücresine başvurmalı.' },
          ],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'KDV dahil fiyat = `fiyat * (1 + kdv_oranı)`. Fiyat satırdan satıra değişecek, oran hep `$E$2` kalacak.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: '`=B2*(1+$E$2)` şablonunu C2:C5 satırları için B2, B3, B4, B5 olarak uygula.',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'C2: =B2*(1+$E$2)\nC3: =B3*(1+$E$2)\nC4: =B4*(1+$E$2)\nC5: =B5*(1+$E$2)',
        },
      ],
      sampleSolutions: {
        C2: '=B2*(1+$E$2)',
        C3: '=B3*(1+$E$2)',
        C4: '=B4*(1+$E$2)',
        C5: '=B5*(1+$E$2)',
      },
    },
    {
      id: 'm1-8-karma-referans',
      moduleId: 'module-1',
      order: 8,
      title: 'Karma Referans ($A2 ve B$1)',
      difficulty: 'Başlangıç',
      functions: ['$A1', 'A$1'],
      conceptSummary:
        'Bazen yalnızca sütunu (`$A2`) veya yalnızca satırı (`B$1`) sabitlemek isteriz. Bu sayede fiyat ve adet matrislerini tek bir formülle sağa ve aşağı çoğaltabiliriz.',
      syntax: {
        english: '=$A2*B$1',
        note: 'Sağa kayarken $A2’nin A sütunu sabit kalır; aşağı inerken B$1’in 1. satırı sabit kalır.',
      },
      example: {
        formula: '=$A2*B$1',
        explanation: 'A2’deki birim fiyatı, 1. satırdaki adet başlığıyla çarpar.',
        output: '200',
      },
      task:
        'A sütununda birim fiyatlar (`100`, `250`), 1. satırda ise sipariş adetleri (`2`, `5`, `10`) bulunuyor. B2:D3 aralığındaki 6 hücrenin tamamını karma referans (`$A2*B$1` mantığıyla) kullanarak doldur.',
      initialGrid: [
        ['Birim Fiyat \\ Adet', 2, 5, 10],
        [100, null, null, null],
        [250, null, null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'A2', 'A3'],
      targetCells: ['B2', 'C2', 'D2', 'B3', 'C3', 'D3'],
      tests: [
        {
          id: 'm1-8-b2',
          cell: 'B2',
          description: '100 × 2 karma referansla hesaplanmalı',
          expectedValue: 200,
          requiredPatterns: [
            { pattern: '\\$A2', message: 'Sütun sabitlemek için $A2 kullanmalısın.' },
            { pattern: 'B\\$1', message: 'Satır sabitlemek için B$1 kullanmalısın.' },
          ],
        },
        {
          id: 'm1-8-c2',
          cell: 'C2',
          description: '100 × 5 karma referansla hesaplanmalı',
          expectedValue: 500,
          requiredPatterns: [
            { pattern: '\\$A2', message: 'Sütun sabitlemek için $A2 kullanmalısın.' },
            { pattern: 'C\\$1', message: 'Satır sabitlemek için C$1 kullanmalısın.' },
          ],
        },
        {
          id: 'm1-8-d2',
          cell: 'D2',
          description: '100 × 10 karma referansla hesaplanmalı',
          expectedValue: 1000,
          requiredPatterns: [
            { pattern: '\\$A2', message: 'Sütun sabitlemek için $A2 kullanmalısın.' },
            { pattern: 'D\\$1', message: 'Satır sabitlemek için D$1 kullanmalısın.' },
          ],
        },
        {
          id: 'm1-8-b3',
          cell: 'B3',
          description: '250 × 2 karma referansla hesaplanmalı',
          expectedValue: 500,
          requiredPatterns: [
            { pattern: '\\$A3', message: 'Sütun sabitlemek için $A3 kullanmalısın.' },
            { pattern: 'B\\$1', message: 'Satır sabitlemek için B$1 kullanmalısın.' },
          ],
        },
        {
          id: 'm1-8-c3',
          cell: 'C3',
          description: '250 × 5 karma referansla hesaplanmalı',
          expectedValue: 1250,
          requiredPatterns: [
            { pattern: '\\$A3', message: 'Sütun sabitlemek için $A3 kullanmalısın.' },
            { pattern: 'C\\$1', message: 'Satır sabitlemek için C$1 kullanmalısın.' },
          ],
        },
        {
          id: 'm1-8-d3',
          cell: 'D3',
          description: '250 × 10 karma referansla hesaplanmalı',
          expectedValue: 2500,
          requiredPatterns: [
            { pattern: '\\$A3', message: 'Sütun sabitlemek için $A3 kullanmalısın.' },
            { pattern: 'D\\$1', message: 'Satır sabitlemek için D$1 kullanmalısın.' },
          ],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Fiyatlar hep A sütununda (`$A`), adetler ise hep 1. satırda (`$1`). Sadece sabit kalması gereken harf veya sayının önüne `$` koy.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'B2 için `=$A2*B$1`, C2 için `=$A2*C$1` ve alt satırda `$A3` kullanarak devam et.',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'B2: =$A2*B$1\nC2: =$A2*C$1\nD2: =$A2*D$1\nB3: =$A3*B$1\nC3: =$A3*C$1\nD3: =$A3*D$1',
        },
      ],
      sampleSolutions: {
        B2: '=$A2*B$1',
        C2: '=$A2*C$1',
        D2: '=$A2*D$1',
        B3: '=$A3*B$1',
        C3: '=$A3*C$1',
        D3: '=$A3*D$1',
      },
    },
    {
      id: 'm1-9-modul-sinavi',
      moduleId: 'module-1',
      order: 9,
      title: 'Modül 1 Geçiş Görevi: Mağaza Satış Özeti',
      difficulty: 'Başlangıç',
      isModuleExam: true,
      functions: ['*', '$', 'SUM', 'AVERAGE', 'MAX', 'COUNT'],
      conceptSummary:
        'Tebrikler, Modül 1’in sonuna geldin! **Modül 2’nin kilidini açmak için** bu derste öğrendiğin tüm temelleri (dört işlem, mutlak `$` referans, `SUM`, `AVERAGE`, `MAX` ve `COUNT`) tek bir mağaza raporunda birleştir.',
      syntax: {
        english: '=B2*C2*(1+$E$2)  |  =SUM(...)  |  =AVERAGE(...)  |  =MAX(...)  |  =COUNT(...)',
        turkish: 'KDV dahil tutar  |  TOPLA  |  ORTALAMA  |  MAK  |  BAĞ_DEĞ_SAY',
        note: 'Bu görevi geçtiğinde Modül 2 otomatik olarak açılır.',
      },
      example: {
        formula: '=B2*C2*(1+$E$2)',
        explanation: 'Birim fiyat × adet × (1 + sabit %20 KDV oranı) ile satır toplamını verir.',
        output: '3600',
      },
      task:
        '1. **D2:D4** hücrelerine KDV dahil satır tutarlarını `$E$2` sabit referansıyla hesapla (`=B2*C2*(1+$E$2)`).\n2. **G2**: Toplam ciro (`SUM(D2:D4)`).\n3. **G3**: Ortalama satır tutarı (`AVERAGE(D2:D4)`).\n4. **G4**: En yüksek satır tutarı (`MAX(D2:D4)`).\n5. **G5**: Sayısal fiyat girilen ürün sayısı (`COUNT(B2:B5)`).',
      initialGrid: [
        ['Ürün', 'Fiyat', 'Adet', 'KDV Dahil', 'KDV Oranı', 'Özet Metrik', 'Değer'],
        ['Klavye', 1500, 2, null, 0.2, 'Toplam Ciro', null],
        ['Mouse', 1000, 2, null, null, 'Ortalama Tutar', null],
        ['Monitör', 4000, 1, null, null, 'En Yüksek Tutar', null],
        ['Kablo', 'Yok', null, null, null, 'Fiyatlı Ürün Sayısı', null],
      ],
      cellFormats: {
        'B2:B4': 'currency',
        'D2:D4': 'currency',
        E2: 'percent',
        'G2:G4': 'currency',
      },
      lockedCells: [
        'A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'G1',
        'A2', 'B2', 'C2', 'E2', 'F2',
        'A3', 'B3', 'C3', 'F3',
        'A4', 'B4', 'C4', 'F4',
        'A5', 'B5', 'C5', 'D5', 'F5',
      ],
      targetCells: ['D2', 'D3', 'D4', 'G2', 'G3', 'G4', 'G5'],
      tests: [
        {
          id: 'm1-9-d2',
          cell: 'D2',
          description: 'Klavye KDV dahil tutarı ($E$2 ile) → 3600',
          expectedValue: 3600,
          requiredPatterns: [{ pattern: '\\$E\\$2', message: 'KDV oranı için $E$2 mutlak referansı kullanmalısın.' }],
        },
        {
          id: 'm1-9-d3',
          cell: 'D3',
          description: 'Mouse KDV dahil tutarı ($E$2 ile) → 2400',
          expectedValue: 2400,
          requiredPatterns: [{ pattern: '\\$E\\$2', message: 'KDV oranı için $E$2 mutlak referansı kullanmalısın.' }],
        },
        {
          id: 'm1-9-d4',
          cell: 'D4',
          description: 'Monitör KDV dahil tutarı ($E$2 ile) → 4800',
          expectedValue: 4800,
          requiredPatterns: [{ pattern: '\\$E\\$2', message: 'KDV oranı için $E$2 mutlak referansı kullanmalısın.' }],
        },
        {
          id: 'm1-9-g2',
          cell: 'G2',
          description: 'Toplam ciro SUM(D2:D4) → 10800',
          expectedValue: 10800,
          requiredFunctions: ['SUM'],
          requiredRange: 'D2:D4',
        },
        {
          id: 'm1-9-g3',
          cell: 'G3',
          description: 'Ortalama tutar AVERAGE(D2:D4) → 3600',
          expectedValue: 3600,
          requiredFunctions: ['AVERAGE'],
          requiredRange: 'D2:D4',
        },
        {
          id: 'm1-9-g4',
          cell: 'G4',
          description: 'En yüksek tutar MAX(D2:D4) → 4800',
          expectedValue: 4800,
          requiredFunctions: ['MAX'],
          requiredRange: 'D2:D4',
        },
        {
          id: 'm1-9-g5',
          cell: 'G5',
          description: 'Sayısal fiyatlı ürün sayısı COUNT(B2:B5) → 3',
          expectedValue: 3,
          requiredFunctions: ['COUNT'],
          requiredRange: 'B2:B5',
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Önce `D2` hücresine `=B2*C2*(1+$E$2)` yazıp yeşil kareden `D4`’e sürükle. Ardından `G2:G5` özetlerini `SUM`, `AVERAGE`, `MAX` ve `COUNT` ile doldur.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'G2: `=SUM(D2:D4)` • G3: `=AVERAGE(D2:D4)` • G4: `=MAX(D2:D4)` • G5: `=COUNT(B2:B5)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'D2: =B2*C2*(1+$E$2)\nD3: =B3*C3*(1+$E$2)\nD4: =B4*C4*(1+$E$2)\nG2: =SUM(D2:D4)\nG3: =AVERAGE(D2:D4)\nG4: =MAX(D2:D4)\nG5: =COUNT(B2:B5)',
        },
      ],
      sampleSolutions: {
        D2: '=B2*C2*(1+$E$2)',
        D3: '=B3*C3*(1+$E$2)',
        D4: '=B4*C4*(1+$E$2)',
        G2: '=SUM(D2:D4)',
        G3: '=AVERAGE(D2:D4)',
        G4: '=MAX(D2:D4)',
        G5: '=COUNT(B2:B5)',
      },
    },
  ],
};

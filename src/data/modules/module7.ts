import type { CurriculumModule } from '../../types/lesson';

export const module7: CurriculumModule = {
  id: 'module-7',
  order: 7,
  title: 'İş Hayatı Araçları',
  description:
    'Günlük finans, satış ve operasyon raporlarında sık kullanılan güçlü araçlar: ROUND/ROUNDUP/ROUNDDOWN, SUBSTITUTE, SUMPRODUCT, CHOOSE, LARGE ve SMALL.',
  difficulty: 'İleri',
  lessons: [
    {
      id: 'm7-1-round',
      moduleId: 'module-7',
      order: 1,
      title: 'ROUND, ROUNDUP ve ROUNDDOWN ile Yuvarlama',
      difficulty: 'İleri',
      functions: ['ROUND', 'ROUNDUP', 'ROUNDDOWN'],
      conceptSummary:
        'Finansal tablolarda kuruş yuvarlaması (`ROUND`), lojistikte gereken tam koli sayısını yukarı yuvarlama (`ROUNDUP`) ve tam adet kesiminde aşağı yuvarlama (`ROUNDDOWN`) sıkça kullanılır.',
      syntax: {
        english: '=ROUND(number; digits)   |   =ROUNDUP(number; digits)   |   =ROUNDDOWN(number; digits)',
        turkish: '=YUVARLA(sayı; basamak)   |   =YUKARIYUVARLA(sayı; basamak)   |   =AŞAĞIYUVARLA(sayı; basamak)',
        note: 'Bu tarayıcı motorunda ondalık ayırıcı olarak nokta (.) kullanılır (ör. 12.346).',
      },
      example: {
        formula: '=ROUNDUP(2.1; 0)',
        explanation: '2,1 koli gerekiyorsa en az 3 tam koli sipariş edilmelidir.',
        output: '3',
      },
      task:
        '1. **B2** hücresinde `A2` (`12.346`) değerini **2 ondalığa** `ROUND` ile yuvarla (`12.35`).\n2. **C2** hücresinde `A3` (`2.1`) koli ihtiyacını tam sayıya (`0` basamak) **yukarı** yuvarla (`ROUNDUP` → `3`).\n3. **D2** hücresinde `A4` (`7.89`) değerini tam sayıya (`0` basamak) **aşağı** yuvarla (`ROUNDDOWN` → `7`).',
      initialGrid: [
        ['Ham Değer', 'ROUND (2 basamak)', 'ROUNDUP (0 basamak)', 'ROUNDDOWN (0 basamak)'],
        [12.346, null, null, null],
        [2.1, null, null, null],
        [7.89, null, null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'A2', 'A3', 'A4'],
      targetCells: ['B2', 'C2', 'D2'],
      tests: [
        {
          id: 'm7-1-b2',
          cell: 'B2',
          description: 'ROUND(A2; 2) → 12.35',
          expectedValue: 12.35,
          requiredFunctions: ['ROUND'],
          requiredPatterns: [{ pattern: '\\$?A\\$?2', message: 'A2 hücresine başvurmalısın.' }],
        },
        {
          id: 'm7-1-c2',
          cell: 'C2',
          description: 'ROUNDUP(A3; 0) → 3',
          expectedValue: 3,
          requiredFunctions: ['ROUNDUP'],
          requiredPatterns: [{ pattern: '\\$?A\\$?3', message: 'A3 hücresine başvurmalısın.' }],
        },
        {
          id: 'm7-1-d2',
          cell: 'D2',
          description: 'ROUNDDOWN(A4; 0) → 7',
          expectedValue: 7,
          requiredFunctions: ['ROUNDDOWN'],
          requiredPatterns: [{ pattern: '\\$?A\\$?4', message: 'A4 hücresine başvurmalısın.' }],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Tam sayıya yuvarlamak için ikinci argüman `0`, iki ondalık basamak için `2` kullanılır.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'B2: `=ROUND(A2; 2)` • C2: `=ROUNDUP(A3; 0)` • D2: `=ROUNDDOWN(A4; 0)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'B2: =ROUND(A2; 2)\nC2: =ROUNDUP(A3; 0)\nD2: =ROUNDDOWN(A4; 0)',
        },
      ],
      sampleSolutions: {
        B2: '=ROUND(A2; 2)',
        C2: '=ROUNDUP(A3; 0)',
        D2: '=ROUNDDOWN(A4; 0)',
      },
    },
    {
      id: 'm7-2-substitute',
      moduleId: 'module-7',
      order: 2,
      title: 'SUBSTITUTE ile Metin Değiştirme',
      difficulty: 'İleri',
      functions: ['SUBSTITUTE'],
      conceptSummary:
        'CRM veya ERP çıktılarında telefon numaralarındaki boşlukları silmek ya da kod formatındaki tire (`-`) karakterini eğik çizgiye (`/`) çevirmek için `SUBSTITUTE` en hızlı çözümdür.',
      syntax: {
        english: '=SUBSTITUTE(text; old_text; new_text; [instance_num])',
        turkish: '=YERİNEKOY(metin; eski_metin; yeni_metin; [sıra_no])',
        note: 'Bir karakteri tamamen silmek için yeni_metin olarak boş metin "" ver.',
      },
      example: {
        formula: '=SUBSTITUTE("TR-2026-01"; "-"; "/")',
        explanation: 'Tüm tireleri eğik çizgiyle değiştirir.',
        output: 'TR/2026/01',
      },
      task:
        '1. **B2** hücresinde `A2` (`"TR-2026-01"`) içindeki tüm `"-"` karakterlerini `"/"` ile değiştir.\n2. **B3** hücresinde `A3` (`"0532 100 20 30"`) içindeki tüm boşlukları (`" "`) sil (`""` ile değiştir).',
      initialGrid: [
        ['Ham Veri', 'Temizlenmiş'],
        ['TR-2026-01', null],
        ['0532 100 20 30', null],
      ],
      lockedCells: ['A1', 'B1', 'A2', 'A3'],
      targetCells: ['B2', 'B3'],
      tests: [
        {
          id: 'm7-2-b2',
          cell: 'B2',
          description: 'Tireler "/" olmalı → TR/2026/01',
          expectedValue: 'TR/2026/01',
          caseSensitive: true,
          requiredFunctions: ['SUBSTITUTE'],
        },
        {
          id: 'm7-2-b3',
          cell: 'B3',
          description: 'Boşluklar silinmeli → 05321002030',
          expectedValue: '05321002030',
          caseSensitive: true,
          requiredFunctions: ['SUBSTITUTE'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Değiştirmek için `"-" → "/"`, silmek için `" " → ""` argümanlarını kullan.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'B2: `=SUBSTITUTE(A2; "-"; "/")` • B3: `=SUBSTITUTE(A3; " "; "")`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'B2: =SUBSTITUTE(A2; "-"; "/")\nB3: =SUBSTITUTE(A3; " "; "")',
        },
      ],
      sampleSolutions: {
        B2: '=SUBSTITUTE(A2; "-"; "/")',
        B3: '=SUBSTITUTE(A3; " "; "")',
      },
    },
    {
      id: 'm7-3-sumproduct',
      moduleId: 'module-7',
      order: 3,
      title: 'SUMPRODUCT ile Ara Sütunsuz Toplam',
      difficulty: 'İleri',
      functions: ['SUMPRODUCT', 'SUM'],
      conceptSummary:
        'Ayrı bir "Tutar = Fiyat * Adet" yardımcı sütunu açmadan toplam ciro veya ağırlıklı ortalama hesaplamak için `SUMPRODUCT` iki sütunu satır satır çarpıp toplar.',
      syntax: {
        english: '=SUMPRODUCT(array1; array2)',
        turkish: '=TOPLA.ÇARPIM(dizi1; dizi2)',
        note: 'Ağırlıklı ortalama: =SUMPRODUCT(fiyat; adet) / SUM(adet)',
      },
      example: {
        formula: '=SUMPRODUCT(B2:B5; C2:C5)',
        explanation: 'Her satırdaki Birim Fiyat × Adet çarpımını alıp tek hücrede toplar.',
        output: '16500',
      },
      task:
        '1. **F2** hücresine toplam sipariş cirosunu yardımcı sütun olmadan **`SUMPRODUCT`** ile hesapla (`B2:B5` ve `C2:C5`).\n2. **F3** hücresine **ağırlıklı ortalama birim fiyatı** (`SUMPRODUCT(B2:B5; C2:C5)/SUM(C2:C5)`) hesapla.',
      initialGrid: [
        ['Ürün', 'Birim Fiyat', 'Adet', null, 'Metrik', 'Sonuç'],
        ['Klavye', 1500, 2, null, 'Toplam Ciro', null],
        ['Mouse', 500, 6, null, 'Ağırlıklı Ort. Fiyat', null],
        ['Monitör', 4000, 2, null, null, null],
        ['Kulaklık', 2500, 1, null, null, null],
      ],
      cellFormats: {
        'B2:B5': 'currency',
        'F2:F3': 'currency',
      },
      lockedCells: [
        'A1', 'B1', 'C1', 'E1', 'F1',
        'A2', 'B2', 'C2', 'E2',
        'A3', 'B3', 'C3', 'E3',
        'A4', 'B4', 'C4',
        'A5', 'B5', 'C5',
      ],
      targetCells: ['F2', 'F3'],
      tests: [
        {
          id: 'm7-3-f2',
          cell: 'F2',
          description: 'Toplam ciro SUMPRODUCT ile → 16500',
          expectedValue: 16500,
          requiredFunctions: ['SUMPRODUCT'],
          requiredRange: 'B2:B5',
        },
        {
          id: 'm7-3-f3',
          cell: 'F3',
          description: 'Ağırlıklı ortalama birim fiyat → 1500',
          expectedValue: 1500,
          requiredFunctions: ['SUMPRODUCT', 'SUM'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Toplam adet `2+6+2+1 = 11`’dir. Toplam ciroyu `SUM(C2:C5)`’e bölersen ağırlıklı ortalama fiyatı bulursun.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'F2: `=SUMPRODUCT(B2:B5; C2:C5)`\nF3: `=SUMPRODUCT(B2:B5; C2:C5)/SUM(C2:C5)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'F2: =SUMPRODUCT(B2:B5; C2:C5)\nF3: =SUMPRODUCT(B2:B5; C2:C5)/SUM(C2:C5)',
        },
      ],
      sampleSolutions: {
        F2: '=SUMPRODUCT(B2:B5; C2:C5)',
        F3: '=SUMPRODUCT(B2:B5; C2:C5)/SUM(C2:C5)',
      },
    },
    {
      id: 'm7-4-choose',
      moduleId: 'module-7',
      order: 4,
      title: 'CHOOSE ile Kodları Etikete Dönüştürme',
      difficulty: 'İleri',
      functions: ['CHOOSE'],
      conceptSummary:
        'Sistemlerden gelen `1, 2, 3, 4` gibi sayısal öncelik veya çeyrek kodlarını uzun iç içe `IF` yazmadan temiz biçimde metin etiketlerine dönüştürmek için `CHOOSE` idealdir.',
      syntax: {
        english: '=CHOOSE(index_num; val1; val2; val3; val4)',
        turkish: '=ELEMAN(indeks_no; değer1; değer2; değer3; değer4)',
      },
      example: {
        formula: '=CHOOSE(2; "Düşük"; "Orta"; "Yüksek"; "Kritik")',
        explanation: 'İndeks 2 olduğu için listedeki 2. değeri döndürür.',
        output: 'Orta',
      },
      task:
        'B2:B4 hücrelerindeki öncelik kodlarını (`1`–`4`) C2:C4 hücrelerinde **`CHOOSE`** kullanarak etikete çevir:\n1 → `"Düşük"` • 2 → `"Orta"` • 3 → `"Yüksek"` • 4 → `"Kritik"`',
      initialGrid: [
        ['Talep', 'Öncelik Kodu', 'Etiket'],
        ['T-101', 1, null],
        ['T-102', 3, null],
        ['T-103', 4, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'A2', 'B2', 'A3', 'B3', 'A4', 'B4'],
      targetCells: ['C2', 'C3', 'C4'],
      tests: [
        {
          id: 'm7-4-c2',
          cell: 'C2',
          description: 'Kod 1 → Düşük',
          expectedValue: 'Düşük',
          requiredFunctions: ['CHOOSE'],
        },
        {
          id: 'm7-4-c3',
          cell: 'C3',
          description: 'Kod 3 → Yüksek',
          expectedValue: 'Yüksek',
          requiredFunctions: ['CHOOSE'],
        },
        {
          id: 'm7-4-c4',
          cell: 'C4',
          description: 'Kod 4 → Kritik',
          expectedValue: 'Kritik',
          requiredFunctions: ['CHOOSE'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'İlk argüman kod hücresidir (`B2`, `B3`, `B4`); ardından 4 etiketi sırayla noktalı virgülle (`;`) ayırarak yaz.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: '`=CHOOSE(B2; "Düşük"; "Orta"; "Yüksek"; "Kritik")`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'C2: =CHOOSE(B2; "Düşük"; "Orta"; "Yüksek"; "Kritik")\nC3: =CHOOSE(B3; "Düşük"; "Orta"; "Yüksek"; "Kritik")\nC4: =CHOOSE(B4; "Düşük"; "Orta"; "Yüksek"; "Kritik")',
        },
      ],
      sampleSolutions: {
        C2: '=CHOOSE(B2; "Düşük"; "Orta"; "Yüksek"; "Kritik")',
        C3: '=CHOOSE(B3; "Düşük"; "Orta"; "Yüksek"; "Kritik")',
        C4: '=CHOOSE(B4; "Düşük"; "Orta"; "Yüksek"; "Kritik")',
      },
    },
    {
      id: 'm7-5-large-small',
      moduleId: 'module-7',
      order: 5,
      title: 'LARGE ve SMALL ile Sıralama Analizi',
      difficulty: 'İleri',
      functions: ['LARGE', 'SMALL'],
      conceptSummary:
        '`MAX` ve `MIN` sadece en yüksek/düşük **tek** değeri verir. "İlk 3 satış hangileri?" veya "En düşük 2. skor kaç?" sorularını `LARGE(aralık; k)` ve `SMALL(aralık; k)` çözer.',
      syntax: {
        english: '=LARGE(array; k)   |   =SMALL(array; k)',
        turkish: '=BÜYÜK(dizi; k)   |   =KÜÇÜK(dizi; k)',
      },
      example: {
        formula: '=LARGE(B2:B6; 2)',
        explanation: 'B2:B6 aralığındaki en büyük 2. değeri döndürür.',
        output: '42000',
      },
      task:
        'Aylık satışlar `B2:B6` aralığındadır:\n1. **E2** hücresine en yüksek **1.** satışı `LARGE` ile bul.\n2. **E3** hücresine en yüksek **2.** satışı `LARGE` ile bul.\n3. **E4** hücresine en düşük **2.** satışı `SMALL` ile bul.',
      initialGrid: [
        ['Şube', 'Satış', null, 'Sıralama', 'Tutar'],
        ['Kadıköy', 35000, null, 'En Yüksek 1.', null],
        ['Beşiktaş', 54000, null, 'En Yüksek 2.', null],
        ['Şişli', 42000, null, 'En Düşük 2.', null],
        ['Ataşehir', 28000, null, null, null],
        ['Bakırköy', 19000, null, null, null],
      ],
      cellFormats: {
        'B2:B6': 'currency',
        'E2:E4': 'currency',
      },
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
          id: 'm7-5-e2',
          cell: 'E2',
          description: 'En yüksek 1. satış LARGE(...; 1) → 54000',
          expectedValue: 54000,
          requiredFunctions: ['LARGE'],
          requiredRange: 'B2:B6',
        },
        {
          id: 'm7-5-e3',
          cell: 'E3',
          description: 'En yüksek 2. satış LARGE(...; 2) → 42000',
          expectedValue: 42000,
          requiredFunctions: ['LARGE'],
          requiredRange: 'B2:B6',
        },
        {
          id: 'm7-5-e4',
          cell: 'E4',
          description: 'En düşük 2. satış SMALL(...; 2) → 28000',
          expectedValue: 28000,
          requiredFunctions: ['SMALL'],
          requiredRange: 'B2:B6',
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'En yüksek 1. için `k=1`, en yüksek 2. için `k=2`; en düşük 2. için `SMALL` ve `k=2` kullan.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'E2: `=LARGE(B2:B6; 1)` • E3: `=LARGE(B2:B6; 2)` • E4: `=SMALL(B2:B6; 2)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'E2: =LARGE(B2:B6; 1)\nE3: =LARGE(B2:B6; 2)\nE4: =SMALL(B2:B6; 2)',
        },
      ],
      sampleSolutions: {
        E2: '=LARGE(B2:B6; 1)',
        E3: '=LARGE(B2:B6; 2)',
        E4: '=SMALL(B2:B6; 2)',
      },
    },
    {
      id: 'm7-6-modul-sinavi',
      moduleId: 'module-7',
      order: 6,
      title: 'Modül 7 Bitirme Görevi: Yönetici Özet Raporu',
      difficulty: 'İleri',
      isModuleExam: true,
      functions: ['SUBSTITUTE', 'SUMPRODUCT', 'ROUND', 'CHOOSE', 'LARGE'],
      conceptSummary:
        'CalcLab’in son görevi! Tüm **Modül 7** fonksiyonlarını (`SUBSTITUTE`, `SUMPRODUCT`, `ROUND`, `CHOOSE` ve `LARGE`) tek bir yönetici özet raporunda birleştirerek müfredatı tamamla.',
      syntax: {
        english: 'SUBSTITUTE | SUMPRODUCT | ROUND | CHOOSE | LARGE',
        turkish: 'YERİNEKOY | TOPLA.ÇARPIM | YUVARLA | ELEMAN | BÜYÜK',
      },
      example: {
        formula: '=SUMPRODUCT(B2:B4; C2:C4)',
        explanation: 'Yardımcı sütun açmadan Fiyat × Adet toplam cirosunu verir.',
        output: '1801.824',
      },
      task:
        '1. **F2**: `A2` (`"TR-101"`) kodundaki `"-"` işaretini `"/"` yap (`SUBSTITUTE`).\n2. **F3**: Toplam ciroyu (`B2:B4`, `C2:C4`) `SUMPRODUCT` ile hesapla.\n3. **F4**: `D2` (`125.456`) birim maliyeti `ROUND` ile 2 basamağa yuvarla (`125.46`).\n4. **F5**: `D3` (`3`) öncelik kodunu `CHOOSE` ile `"Düşük"`, `"Orta"`, `"Yüksek"` etiketine çevir.\n5. **F6**: `B2:B4` aralığındaki en yüksek birim fiyatı `LARGE(...; 1)` ile bul (`200`).',
      initialGrid: [
        ['Kod', 'Fiyat', 'Adet', 'Ek Veri', 'Metrik', 'Sonuç'],
        ['TR-101', 100.5, 2, 125.456, 'Yeni Kod', null],
        ['TR-102', 200, 5, 3, 'Toplam Ciro', null],
        ['TR-103', 150.206, 4, null, 'Yuvarlı Maliyet', null],
        [null, null, null, null, 'Öncelik Etiketi', null],
        [null, null, null, null, 'En Yüksek Fiyat', null],
      ],
      lockedCells: [
        'A1', 'B1', 'C1', 'D1', 'E1', 'F1',
        'A2', 'B2', 'C2', 'D2', 'E2',
        'A3', 'B3', 'C3', 'D3', 'E3',
        'A4', 'B4', 'C4', 'E4',
        'E5', 'E6',
      ],
      targetCells: ['F2', 'F3', 'F4', 'F5', 'F6'],
      tests: [
        { id: 'm7-6-f2', cell: 'F2', description: 'Yeni kod (SUBSTITUTE) → TR/101', expectedValue: 'TR/101', caseSensitive: true, requiredFunctions: ['SUBSTITUTE'] },
        { id: 'm7-6-f3', cell: 'F3', description: 'Toplam ciro (SUMPRODUCT) → 1801.824', expectedValue: 1801.824, requiredFunctions: ['SUMPRODUCT'] },
        { id: 'm7-6-f4', cell: 'F4', description: 'Yuvarlı maliyet (ROUND) → 125.46', expectedValue: 125.46, requiredFunctions: ['ROUND'] },
        { id: 'm7-6-f5', cell: 'F5', description: 'Öncelik etiketi (CHOOSE) → Yüksek', expectedValue: 'Yüksek', requiredFunctions: ['CHOOSE'] },
        { id: 'm7-6-f6', cell: 'F6', description: 'En yüksek fiyat (LARGE) → 200', expectedValue: 200, requiredFunctions: ['LARGE'] },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Sırasıyla `SUBSTITUTE(A2; ...)`, `SUMPRODUCT(B2:B4; C2:C4)`, `ROUND(D2; 2)`, `CHOOSE(D3; ...)` ve `LARGE(B2:B4; 1)` kullan.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content:
            'F2: `=SUBSTITUTE(A2; "-"; "/")`\nF3: `=SUMPRODUCT(B2:B4; C2:C4)`\nF4: `=ROUND(D2; 2)`\nF5: `=CHOOSE(D3; "Düşük"; "Orta"; "Yüksek")`\nF6: `=LARGE(B2:B4; 1)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'F2: =SUBSTITUTE(A2; "-"; "/")\nF3: =SUMPRODUCT(B2:B4; C2:C4)\nF4: =ROUND(D2; 2)\nF5: =CHOOSE(D3; "Düşük"; "Orta"; "Yüksek")\nF6: =LARGE(B2:B4; 1)',
        },
      ],
      sampleSolutions: {
        F2: '=SUBSTITUTE(A2; "-"; "/")',
        F3: '=SUMPRODUCT(B2:B4; C2:C4)',
        F4: '=ROUND(D2; 2)',
        F5: '=CHOOSE(D3; "Düşük"; "Orta"; "Yüksek")',
        F6: '=LARGE(B2:B4; 1)',
      },
    },
  ],
};

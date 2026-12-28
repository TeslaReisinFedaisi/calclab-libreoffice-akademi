import type { CurriculumModule } from '../../types/lesson';

export const module3: CurriculumModule = {
  id: 'module-3',
  order: 3,
  title: 'Koşullu Sayma ve Özetleme',
  description:
    'Tek ve çok kriterli raporlar üret: COUNTIF, SUMIF, AVERAGEIF, COUNTIFS ve SUMIFS ile ham verilerden anında özet çıkar.',
  difficulty: 'Orta',
  lessons: [
    {
      id: 'm3-1-countif',
      moduleId: 'module-3',
      order: 1,
      title: 'COUNTIF ile Koşullu Sayma',
      difficulty: 'Orta',
      functions: ['COUNTIF'],
      conceptSummary:
        '`COUNTIF`, belirli bir koşulu sağlayan kayıtların sayısını verir. "Kaç tane Elektronik siparişi var?" veya "Kaç satış 2000 TL üstünde?" gibi soruların cevabıdır.',
      syntax: {
        english: '=COUNTIF(range; criteria)',
        turkish: '=EĞERSAY(aralık; ölçüt)',
        note: 'Karşılaştırma ölçütleri tırnak içinde yazılır: ">2000".',
      },
      example: {
        formula: '=COUNTIF(B2:B7; "Elektronik")',
        explanation: 'B2:B7 aralığında "Elektronik" yazan hücre sayısını döndürür.',
        output: '3',
      },
      task:
        '1. F2 hücresine `"Elektronik"` kategorisindeki sipariş adedini hesapla (`B2:B7`).\n2. F3 hücresine tutarı `2000` TL üstü (`">2000"`) olan sipariş adedini hesapla (`C2:C7`).',
      initialGrid: [
        ['Sipariş', 'Kategori', 'Tutar', null, 'Metrik', 'Sonuç'],
        ['S-101', 'Elektronik', 5000, null, 'Elektronik Adedi', null],
        ['S-102', 'Giyim', 1200, null, '2000 TL Üstü Adet', null],
        ['S-103', 'Elektronik', 3500, null, null, null],
        ['S-104', 'Kitap', 400, null, null, null],
        ['S-105', 'Elektronik', 2500, null, null, null],
        ['S-106', 'Giyim', 2200, null, null, null],
      ],
      lockedCells: [
        'A1', 'B1', 'C1', 'E1', 'F1',
        'A2', 'B2', 'C2', 'E2',
        'A3', 'B3', 'C3', 'E3',
        'A4', 'B4', 'C4',
        'A5', 'B5', 'C5',
        'A6', 'B6', 'C6',
        'A7', 'B7', 'C7',
      ],
      targetCells: ['F2', 'F3'],
      tests: [
        {
          id: 'm3-1-f2',
          cell: 'F2',
          description: 'Elektronik sipariş adedi → 3',
          expectedValue: 3,
          requiredFunctions: ['COUNTIF'],
          requiredRange: 'B2:B7',
        },
        {
          id: 'm3-1-f3',
          cell: 'F3',
          description: '2000 TL üstü sipariş adedi → 4',
          expectedValue: 4,
          requiredFunctions: ['COUNTIF'],
          requiredRange: 'C2:C7',
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Kategoriler `B2:B7`, tutarlar ise `C2:C7` sütunundadır.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'F2: `=COUNTIF(B2:B7; "Elektronik")`\nF3: `=COUNTIF(C2:C7; ">2000")`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'F2: =COUNTIF(B2:B7; "Elektronik")\nF3: =COUNTIF(C2:C7; ">2000")',
        },
      ],
      sampleSolutions: {
        F2: '=COUNTIF(B2:B7; "Elektronik")',
        F3: '=COUNTIF(C2:C7; ">2000")',
      },
    },
    {
      id: 'm3-2-sumif',
      moduleId: 'module-3',
      order: 2,
      title: 'SUMIF ile Kategori Bazlı Toplam',
      difficulty: 'Orta',
      functions: ['SUMIF'],
      conceptSummary:
        '`SUMIF` sadece belirli bir ölçüte uyan satırların sayısal değerlerini toplar. Pivot tablo kurmadan hızlı kategori özetleri almak için vazgeçilmezdir.',
      syntax: {
        english: '=SUMIF(criteria_range; criteria; sum_range)',
        turkish: '=ETOPLA(ölçüt_aralığı; ölçüt; toplam_aralığı)',
        note: 'Toplanacak sütun SUMIF’te EN SONA yazılır.',
      },
      example: {
        formula: '=SUMIF(B2:B7; "Elektronik"; C2:C7)',
        explanation: 'B sütunu "Elektronik" olan satırların C sütunundaki tutarlarını toplar.',
        output: '11000',
      },
      task:
        '1. F2 hücresine `"Elektronik"` kategorisinin toplam tutarını hesapla.\n2. F3 hücresine `"Giyim"` kategorisinin toplam tutarını hesapla.',
      initialGrid: [
        ['Sipariş', 'Kategori', 'Tutar', null, 'Kategori', 'Toplam Tutar'],
        ['S-101', 'Elektronik', 5000, null, 'Elektronik', null],
        ['S-102', 'Giyim', 1200, null, 'Giyim', null],
        ['S-103', 'Elektronik', 3500, null, null, null],
        ['S-104', 'Kitap', 400, null, null, null],
        ['S-105', 'Elektronik', 2500, null, null, null],
        ['S-106', 'Giyim', 2200, null, null, null],
      ],
      cellFormats: {
        'C2:C7': 'currency',
        'F2:F3': 'currency',
      },
      lockedCells: [
        'A1', 'B1', 'C1', 'E1', 'F1',
        'A2', 'B2', 'C2', 'E2',
        'A3', 'B3', 'C3', 'E3',
        'A4', 'B4', 'C4',
        'A5', 'B5', 'C5',
        'A6', 'B6', 'C6',
        'A7', 'B7', 'C7',
      ],
      targetCells: ['F2', 'F3'],
      tests: [
        {
          id: 'm3-2-f2',
          cell: 'F2',
          description: 'Elektronik toplamı SUMIF ile → 11000',
          expectedValue: 11000,
          requiredFunctions: ['SUMIF'],
          requiredRange: 'B2:B7',
          requiredPatterns: [{ pattern: '\\$?C\\$?2:\\$?C\\$?7', message: 'Toplam aralığı olarak C2:C7 kullanmalısın.' }],
        },
        {
          id: 'm3-2-f3',
          cell: 'F3',
          description: 'Giyim toplamı SUMIF ile → 3400',
          expectedValue: 3400,
          requiredFunctions: ['SUMIF'],
          requiredRange: 'B2:B7',
          requiredPatterns: [{ pattern: '\\$?C\\$?2:\\$?C\\$?7', message: 'Toplam aralığı olarak C2:C7 kullanmalısın.' }],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Ölçütü `B2:B7` içinde ara, toplanacak sayıları `C2:C7` olarak 3. argümanda ver.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: '`=SUMIF(B2:B7; E2; C2:C7)` veya doğrudan `"Elektronik"` yazabilirsin.',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'F2: =SUMIF(B2:B7; E2; C2:C7)\nF3: =SUMIF(B2:B7; E3; C2:C7)',
        },
      ],
      sampleSolutions: {
        F2: '=SUMIF(B2:B7; E2; C2:C7)',
        F3: '=SUMIF(B2:B7; E3; C2:C7)',
      },
      alternativeSolutions: [
        {
          F2: '=SUMIF(B2:B7; "Elektronik"; C2:C7)',
          F3: '=SUMIF(B2:B7; "Giyim"; C2:C7)',
        },
      ],
    },
    {
      id: 'm3-3-averageif',
      moduleId: 'module-3',
      order: 3,
      title: 'AVERAGEIF ile Koşullu Ortalama',
      difficulty: 'Orta',
      functions: ['AVERAGEIF'],
      conceptSummary:
        '`AVERAGEIF`, bir kriteri karşılayan satırların ortalamasını alır. Örneğin departman bazlı ortalama maaş veya şube bazlı ortalama sepet tutarı hesaplamada kullanılır.',
      syntax: {
        english: '=AVERAGEIF(range; criteria; average_range)',
        turkish: '=EĞERORTALAMA(aralık; ölçüt; ortalama_aralığı)',
      },
      example: {
        formula: '=AVERAGEIF(B2:B7; "Yazılım"; C2:C7)',
        explanation: 'Yazılım departmanındaki çalışanların ortalama maaşını bulur.',
        output: '60000',
      },
      task:
        '1. F2 hücresine `"Yazılım"` departmanının ortalama maaşını hesapla.\n2. F3 hücresine `"Pazarlama"` departmanının ortalama maaşını hesapla.',
      initialGrid: [
        ['Çalışan', 'Departman', 'Maaş', null, 'Departman', 'Ortalama'],
        ['Ali', 'Yazılım', 55000, null, 'Yazılım', null],
        ['Veli', 'Pazarlama', 38000, null, 'Pazarlama', null],
        ['Deniz', 'Yazılım', 65000, null, null, null],
        ['Seda', 'Satış', 42000, null, null, null],
        ['Ozan', 'Pazarlama', 46000, null, null, null],
        ['İpek', 'Yazılım', 60000, null, null, null],
      ],
      cellFormats: {
        'C2:C7': 'currency',
        'F2:F3': 'currency',
      },
      lockedCells: [
        'A1', 'B1', 'C1', 'E1', 'F1',
        'A2', 'B2', 'C2', 'E2',
        'A3', 'B3', 'C3', 'E3',
        'A4', 'B4', 'C4',
        'A5', 'B5', 'C5',
        'A6', 'B6', 'C6',
        'A7', 'B7', 'C7',
      ],
      targetCells: ['F2', 'F3'],
      tests: [
        {
          id: 'm3-3-f2',
          cell: 'F2',
          description: 'Yazılım ortalama maaşı → 60000',
          expectedValue: 60000,
          requiredFunctions: ['AVERAGEIF'],
          requiredRange: 'B2:B7',
        },
        {
          id: 'm3-3-f3',
          cell: 'F3',
          description: 'Pazarlama ortalama maaşı → 42000',
          expectedValue: 42000,
          requiredFunctions: ['AVERAGEIF'],
          requiredRange: 'B2:B7',
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: '`SUMIF` ile birebir aynı argüman sırasını kullanır: ölçüt aralığı, ölçüt, ortalama alınacak aralık.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'F2: `=AVERAGEIF(B2:B7; "Yazılım"; C2:C7)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'F2: =AVERAGEIF(B2:B7; E2; C2:C7)\nF3: =AVERAGEIF(B2:B7; E3; C2:C7)',
        },
      ],
      sampleSolutions: {
        F2: '=AVERAGEIF(B2:B7; E2; C2:C7)',
        F3: '=AVERAGEIF(B2:B7; E3; C2:C7)',
      },
      alternativeSolutions: [
        {
          F2: '=AVERAGEIF(B2:B7; "Yazılım"; C2:C7)',
          F3: '=AVERAGEIF(B2:B7; "Pazarlama"; C2:C7)',
        },
      ],
    },
    {
      id: 'm3-4-countifs',
      moduleId: 'module-3',
      order: 4,
      title: 'COUNTIFS ile Çok Kriterli Sayma',
      difficulty: 'Orta',
      functions: ['COUNTIFS'],
      conceptSummary:
        '`COUNTIFS`, aynı anda birden fazla koşulu sağlayan kayıtları sayar. "Marmara bölgesinde TAMAMLANAN kaç sipariş var?" gibi çok boyutlu soruları çözer.',
      syntax: {
        english: '=COUNTIFS(range1; criteria1; range2; criteria2; ...)',
        turkish: '=ÇOKEĞERSAY(aralık1; ölçüt1; aralık2; ölçüt2; ...)',
      },
      example: {
        formula: '=COUNTIFS(B2:B7; "Marmara"; C2:C7; "Tamamlandı")',
        explanation: 'Hem Marmara hem Tamamlandı olan satırları sayar.',
        output: '2',
      },
      task:
        '1. F2 hücresine **Marmara** bölgesinde durumu **`Tamamlandı`** olan sipariş sayısını bul.\n2. F3 hücresine **Ege** bölgesinde tutarı **`>=2000`** olan sipariş sayısını bul.',
      initialGrid: [
        ['ID', 'Bölge', 'Durum', 'Tutar', 'Rapor', 'Adet'],
        [1, 'Marmara', 'Tamamlandı', 3000, 'Marmara + Tamamlandı', null],
        [2, 'Ege', 'Tamamlandı', 2500, 'Ege + >=2000', null],
        [3, 'Marmara', 'İptal', 1500, null, null],
        [4, 'Marmara', 'Tamamlandı', 4200, null, null],
        [5, 'Ege', 'Tamamlandı', 1200, null, null],
        [6, 'Ege', 'Bekliyor', 3100, null, null],
      ],
      lockedCells: [
        'A1', 'B1', 'C1', 'D1', 'E1', 'F1',
        'A2', 'B2', 'C2', 'D2', 'E2',
        'A3', 'B3', 'C3', 'D3', 'E3',
        'A4', 'B4', 'C4', 'D4',
        'A5', 'B5', 'C5', 'D5',
        'A6', 'B6', 'C6', 'D6',
        'A7', 'B7', 'C7', 'D7',
      ],
      targetCells: ['F2', 'F3'],
      tests: [
        {
          id: 'm3-4-f2',
          cell: 'F2',
          description: 'Marmara + Tamamlandı sayısı → 2',
          expectedValue: 2,
          requiredFunctions: ['COUNTIFS'],
        },
        {
          id: 'm3-4-f3',
          cell: 'F3',
          description: 'Ege + >=2000 sayısı → 2',
          expectedValue: 2,
          requiredFunctions: ['COUNTIFS'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Her koşul çifti `(aralık, ölçüt)` sırasıyla eklenir. Sayısal karşılaştırmayı tırnak içine almayı unutma (`">=2000"`).',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'F2: `=COUNTIFS(B2:B7; "Marmara"; C2:C7; "Tamamlandı")`\nF3: `=COUNTIFS(B2:B7; "Ege"; D2:D7; ">=2000")`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'F2: =COUNTIFS(B2:B7; "Marmara"; C2:C7; "Tamamlandı")\nF3: =COUNTIFS(B2:B7; "Ege"; D2:D7; ">=2000")',
        },
      ],
      sampleSolutions: {
        F2: '=COUNTIFS(B2:B7; "Marmara"; C2:C7; "Tamamlandı")',
        F3: '=COUNTIFS(B2:B7; "Ege"; D2:D7; ">=2000")',
      },
    },
    {
      id: 'm3-5-sumifs',
      moduleId: 'module-3',
      order: 5,
      title: 'SUMIFS ile Çok Kriterli Toplam',
      difficulty: 'Orta',
      functions: ['SUMIFS'],
      conceptSummary:
        'Çok dikkat edilen önemli fark: `SUMIF`’te toplam aralığı **sondadır**, ama **`SUMIFS`**’te toplam aralığı **EN BAŞTA** yazılır! Böylece ardına istediğin kadar ölçüt çifti ekleyebilirsin.',
      syntax: {
        english: '=SUMIFS(sum_range; range1; criteria1; range2; criteria2; ...)',
        turkish: '=ÇOKETOPLA(toplam_aralığı; aralık1; ölçüt1; aralık2; ölçüt2; ...)',
        note: 'İlk argüman her zaman toplanacak sayısal sütundur!',
      },
      example: {
        formula: '=SUMIFS(D2:D7; B2:B7; "Marmara"; C2:C7; "Tamamlandı")',
        explanation: 'D sütununda Marmara + Tamamlandı satırlarını toplar.',
        output: '7200',
      },
      task:
        '1. F2 hücresine **Marmara** bölgesinde **`Tamamlandı`** olan siparişlerin toplam tutarını hesapla.\n2. F3 hücresine **Ege** bölgesinde **`Tamamlandı`** olan siparişlerin toplam tutarını hesapla.',
      initialGrid: [
        ['ID', 'Bölge', 'Durum', 'Tutar', 'Özet', 'Toplam'],
        [1, 'Marmara', 'Tamamlandı', 3000, 'Marmara (Tamamlandı)', null],
        [2, 'Ege', 'Tamamlandı', 2500, 'Ege (Tamamlandı)', null],
        [3, 'Marmara', 'İptal', 1500, null, null],
        [4, 'Marmara', 'Tamamlandı', 4200, null, null],
        [5, 'Ege', 'Tamamlandı', 1200, null, null],
        [6, 'Ege', 'İptal', 3100, null, null],
      ],
      cellFormats: {
        'D2:D7': 'currency',
        'F2:F3': 'currency',
      },
      lockedCells: [
        'A1', 'B1', 'C1', 'D1', 'E1', 'F1',
        'A2', 'B2', 'C2', 'D2', 'E2',
        'A3', 'B3', 'C3', 'D3', 'E3',
        'A4', 'B4', 'C4', 'D4',
        'A5', 'B5', 'C5', 'D5',
        'A6', 'B6', 'C6', 'D6',
        'A7', 'B7', 'C7', 'D7',
      ],
      targetCells: ['F2', 'F3'],
      tests: [
        {
          id: 'm3-5-f2',
          cell: 'F2',
          description: 'Marmara + Tamamlandı toplamı → 7200',
          expectedValue: 7200,
          requiredFunctions: ['SUMIFS'],
          requiredRange: 'D2:D7',
        },
        {
          id: 'm3-5-f3',
          cell: 'F3',
          description: 'Ege + Tamamlandı toplamı → 3700',
          expectedValue: 3700,
          requiredFunctions: ['SUMIFS'],
          requiredRange: 'D2:D7',
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'İlk argüman toplanacak `D2:D7` sütunudur; ardından bölge (`B2:B7`) ve durum (`C2:C7`) kriter çiftlerini ekle.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'F2: `=SUMIFS(D2:D7; B2:B7; "Marmara"; C2:C7; "Tamamlandı")`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'F2: =SUMIFS(D2:D7; B2:B7; "Marmara"; C2:C7; "Tamamlandı")\nF3: =SUMIFS(D2:D7; B2:B7; "Ege"; C2:C7; "Tamamlandı")',
        },
      ],
      sampleSolutions: {
        F2: '=SUMIFS(D2:D7; B2:B7; "Marmara"; C2:C7; "Tamamlandı")',
        F3: '=SUMIFS(D2:D7; B2:B7; "Ege"; C2:C7; "Tamamlandı")',
      },
    },
    {
      id: 'm3-6-modul-sinavi',
      moduleId: 'module-3',
      order: 6,
      title: 'Modül 3 Geçiş Görevi: Çok Boyutlu Satış Analizi',
      difficulty: 'Orta',
      isModuleExam: true,
      functions: ['COUNTIF', 'SUMIF', 'AVERAGEIF', 'COUNTIFS', 'SUMIFS'],
      conceptSummary:
        '**Modül 4’ün kilidini açmak için** tüm koşullu sayma ve özetleme fonksiyonlarını (`COUNTIF`, `SUMIF`, `AVERAGEIF`, `COUNTIFS`, `SUMIFS`) tek bir yönetici tablosunda tamamla.',
      syntax: {
        english: '=COUNTIF(...) | =SUMIF(...) | =AVERAGEIF(...) | =COUNTIFS(...) | =SUMIFS(...)',
        turkish: 'EĞERSAY | ETOPLA | EĞERORTALAMA | ÇOKEĞERSAY | ÇOKETOPLA',
        note: 'Unutma: SUMIF’te toplam aralığı sonda, SUMIFS’te en baştadır!',
      },
      example: {
        formula: '=SUMIFS(D2:D6; B2:B6; "İstanbul"; C2:C6; "Tamamlandı")',
        explanation: 'İstanbul ve Tamamlandı kriterlerini sağlayan siparişleri toplar.',
        output: '10000',
      },
      task:
        'Sipariş verileri `A2:D6` aralığındadır:\n1. **F2**: İstanbul sipariş adedi (`COUNTIF`).\n2. **F3**: İstanbul toplam tutarı (`SUMIF`).\n3. **F4**: İstanbul ortalama tutarı (`AVERAGEIF`).\n4. **F5**: İstanbul + Tamamlandı sipariş adedi (`COUNTIFS`).\n5. **F6**: İstanbul + Tamamlandı toplam tutarı (`SUMIFS`).',
      initialGrid: [
        ['ID', 'Şehir', 'Durum', 'Tutar', 'Metrik', 'Sonuç'],
        [1, 'İstanbul', 'Tamamlandı', 5000, 'İstanbul Adet', null],
        [2, 'Ankara', 'Tamamlandı', 3000, 'İstanbul Toplam', null],
        [3, 'İstanbul', 'İptal', 2000, 'İstanbul Ortalama', null],
        [4, 'İstanbul', 'Tamamlandı', 5000, 'İst + Tamamlandı Adet', null],
        [5, 'Ankara', 'Bekliyor', 4000, 'İst + Tamamlandı Toplam', null],
      ],
      cellFormats: {
        'D2:D6': 'currency',
        'F3:F4': 'currency',
        F6: 'currency',
      },
      lockedCells: [
        'A1', 'B1', 'C1', 'D1', 'E1', 'F1',
        'A2', 'B2', 'C2', 'D2', 'E2',
        'A3', 'B3', 'C3', 'D3', 'E3',
        'A4', 'B4', 'C4', 'D4', 'E4',
        'A5', 'B5', 'C5', 'D5', 'E5',
        'A6', 'B6', 'C6', 'D6', 'E6',
      ],
      targetCells: ['F2', 'F3', 'F4', 'F5', 'F6'],
      tests: [
        { id: 'm3-6-f2', cell: 'F2', description: 'İstanbul adedi (COUNTIF) → 3', expectedValue: 3, requiredFunctions: ['COUNTIF'] },
        { id: 'm3-6-f3', cell: 'F3', description: 'İstanbul toplamı (SUMIF) → 12000', expectedValue: 12000, requiredFunctions: ['SUMIF'] },
        { id: 'm3-6-f4', cell: 'F4', description: 'İstanbul ortalaması (AVERAGEIF) → 4000', expectedValue: 4000, requiredFunctions: ['AVERAGEIF'] },
        { id: 'm3-6-f5', cell: 'F5', description: 'İstanbul + Tamamlandı adedi (COUNTIFS) → 2', expectedValue: 2, requiredFunctions: ['COUNTIFS'] },
        { id: 'm3-6-f6', cell: 'F6', description: 'İstanbul + Tamamlandı toplamı (SUMIFS) → 10000', expectedValue: 10000, requiredFunctions: ['SUMIFS'] },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Şehir sütunu `B2:B6`, durum `C2:C6`, tutar `D2:D6`’dır. `SUMIFS`’te `D2:D6` ilk argüman olmalı.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content:
            'F2: `=COUNTIF(B2:B6; "İstanbul")`\nF3: `=SUMIF(B2:B6; "İstanbul"; D2:D6)`\nF4: `=AVERAGEIF(B2:B6; "İstanbul"; D2:D6)`\nF5: `=COUNTIFS(B2:B6; "İstanbul"; C2:C6; "Tamamlandı")`\nF6: `=SUMIFS(D2:D6; B2:B6; "İstanbul"; C2:C6; "Tamamlandı")`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'F2: =COUNTIF(B2:B6; "İstanbul")\nF3: =SUMIF(B2:B6; "İstanbul"; D2:D6)\nF4: =AVERAGEIF(B2:B6; "İstanbul"; D2:D6)\nF5: =COUNTIFS(B2:B6; "İstanbul"; C2:C6; "Tamamlandı")\nF6: =SUMIFS(D2:D6; B2:B6; "İstanbul"; C2:C6; "Tamamlandı")',
        },
      ],
      sampleSolutions: {
        F2: '=COUNTIF(B2:B6; "İstanbul")',
        F3: '=SUMIF(B2:B6; "İstanbul"; D2:D6)',
        F4: '=AVERAGEIF(B2:B6; "İstanbul"; D2:D6)',
        F5: '=COUNTIFS(B2:B6; "İstanbul"; C2:C6; "Tamamlandı")',
        F6: '=SUMIFS(D2:D6; B2:B6; "İstanbul"; C2:C6; "Tamamlandı")',
      },
    },
  ],
};

import type { CurriculumModule } from '../../types/lesson';

export const module6: CurriculumModule = {
  id: 'module-6',
  order: 6,
  title: 'Tablo Arama ve Gerçek Hayat Projeleri',
  description:
    'Tablolar arası veri birleştirme sanatında ustalaş: VLOOKUP (tam ve yaklaşık eşleşme), MATCH, INDEX + MATCH ve Final Mini Projesi.',
  difficulty: 'İleri',
  lessons: [
    {
      id: 'm6-1-vlookup-exact',
      moduleId: 'module-6',
      order: 1,
      title: 'VLOOKUP (Tam Eşleşme)',
      difficulty: 'İleri',
      functions: ['VLOOKUP'],
      conceptSummary:
        '`VLOOKUP`, bir değerin tablonun **en sol sütununda** bulunup aynı satırdaki başka bir sütundan bilgi getirilmesini sağlar. Tam eşleşme için 4. argüman LibreOffice Calc’ta `0` (veya `FALSE`) olmalıdır.',
      syntax: {
        english: '=VLOOKUP(lookup_value; table_array; col_index_num; FALSE)',
        turkish: '=DÜŞEYARA(aranan_değer; tablo_aralığı; sütun_no; YANLIŞ)',
      },
      example: {
        formula: '=VLOOKUP(E2; A2:C6; 2; FALSE)',
        explanation: 'E2’deki ürün kodunu A2:C6’nın ilk sütununda arar ve 2. sütunu döndürür.',
        output: '27 inç Monitör',
      },
      task:
        'Ürün kataloğu `A2:C6` aralığındadır:\n1. G2 hücresine `E2` kodunun **Ürün Adı**nı (2. sütun) getir.\n2. G3 hücresine `E3` kodunun **Birim Fiyat**ını (3. sütun) getir.',
      initialGrid: [
        ['Ürün Kodu', 'Ürün Adı', 'Birim Fiyat', null, 'Aranan Kod', 'Hedef Alan', 'Sonuç'],
        ['P-101', 'Kablosuz Klavye', 1450, null, 'P-103', 'Ürün Adı', null],
        ['P-102', 'Oyuncu Mouse', 890, null, 'P-105', 'Birim Fiyat', null],
        ['P-103', '27 inç Monitör', 7200, null, null, null, null],
        ['P-104', 'USB-C Hub', 650, null, null, null, null],
        ['P-105', 'Mekanik Klavye', 2100, null, null, null, null],
      ],
      lockedCells: [
        'A1', 'B1', 'C1', 'E1', 'F1', 'G1',
        'A2', 'B2', 'C2', 'E2', 'F2',
        'A3', 'B3', 'C3', 'E3', 'F3',
        'A4', 'B4', 'C4',
        'A5', 'B5', 'C5',
        'A6', 'B6', 'C6',
      ],
      targetCells: ['G2', 'G3'],
      tests: [
        {
          id: 'm6-1-g2',
          cell: 'G2',
          description: 'P-103 ürün adı → "27 inç Monitör"',
          expectedValue: '27 inç Monitör',
          requiredFunctions: ['VLOOKUP'],
          requiredPatterns: [{ pattern: '\\$?E\\$?2', message: 'E2 hücresine referans vermelisin.' }],
        },
        {
          id: 'm6-1-g3',
          cell: 'G3',
          description: 'P-105 birim fiyat → 2100',
          expectedValue: 2100,
          requiredFunctions: ['VLOOKUP'],
          requiredPatterns: [{ pattern: '\\$?E\\$?3', message: 'E3 hücresine referans vermelisin.' }],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: '`A2:C6` tablosunda 2. sütun Ürün Adı, 3. sütun Birim Fiyat’tır. Tam eşleşme için son argümana `FALSE` yaz.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'G2: `=VLOOKUP(E2; A2:C6; 2; FALSE)`\nG3: `=VLOOKUP(E3; A2:C6; 3; FALSE)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'G2: =VLOOKUP(E2; A2:C6; 2; FALSE)\nG3: =VLOOKUP(E3; A2:C6; 3; FALSE)',
        },
      ],
      sampleSolutions: {
        G2: '=VLOOKUP(E2; A2:C6; 2; FALSE)',
        G3: '=VLOOKUP(E3; A2:C6; 3; FALSE)',
      },
      alternativeSolutions: [
        {
          G2: '=VLOOKUP(E2; A2:C6; 2; 0)',
          G3: '=VLOOKUP(E3; A2:C6; 3; 0)',
        },
      ],
    },
    {
      id: 'm6-2-vlookup-approx',
      moduleId: 'module-6',
      order: 2,
      title: 'VLOOKUP (Yaklaşık Eşleşme - İndirim Dilimi)',
      difficulty: 'İleri',
      functions: ['VLOOKUP'],
      conceptSummary:
        'Vergi dilimleri, kargo baremleri ve indirim kademelerinde tam sayı aranmaz; bir aralığın alt sınırını bulmak için 4. argüman **`1`** (veya `TRUE` — yaklaşık eşleşme) yapılır. İlk sütun **küçükten büyüğe sıralı** olmalıdır!',
      syntax: {
        english: '=VLOOKUP(value; sorted_table; col_index; TRUE)',
        turkish: '=DÜŞEYARA(değer; sıralı_tablo; sütun_no; DOĞRU)',
      },
      example: {
        formula: '=VLOOKUP(3500; $A$2:$B$5; 2; TRUE)',
        explanation: '3500 sayısı 2000 ile 5000 arasında olduğundan 2000 diliminin oranını (0.1) döndürür.',
        output: '0.1',
      },
      task:
        'İndirim barem tablosu `$A$2:$B$5` aralığındadır. Müşterilerin sepet tutarlarına (`E2:E4`) karşılık gelen indirim oranını `F2:F4` hücrelerine **yaklaşık eşleşmeli `VLOOKUP(...; TRUE)`** ile getir.',
      initialGrid: [
        ['Alt Sınır (TL)', 'İndirim Oranı', null, 'Müşteri', 'Sepet (TL)', 'Oran'],
        [0, 0, null, 'Berna', 750, null],
        [1000, 0.05, null, 'Kerem', 3500, null],
        [2000, 0.1, null, 'Tuna', 6200, null],
        [5000, 0.2, null, null, null, null],
      ],
      cellFormats: {
        'A2:A5': 'currency',
        'B2:B5': 'percent',
        'E2:E4': 'currency',
        'F2:F4': 'percent',
      },
      lockedCells: [
        'A1', 'B1', 'D1', 'E1', 'F1',
        'A2', 'B2', 'D2', 'E2',
        'A3', 'B3', 'D3', 'E3',
        'A4', 'B4', 'D4', 'E4',
        'A5', 'B5',
      ],
      targetCells: ['F2', 'F3', 'F4'],
      tests: [
        {
          id: 'm6-2-f2',
          cell: 'F2',
          description: '750 TL → 0 indirim',
          expectedValue: 0,
          requiredFunctions: ['VLOOKUP'],
          requiredPatterns: [{ pattern: '\\$?E\\$?2', message: 'E2 hücresine başvurmalısın.' }],
        },
        {
          id: 'm6-2-f3',
          cell: 'F3',
          description: '3500 TL → 0.10 (%10) indirim',
          expectedValue: 0.1,
          requiredFunctions: ['VLOOKUP'],
          requiredPatterns: [{ pattern: '\\$?E\\$?3', message: 'E3 hücresine başvurmalısın.' }],
        },
        {
          id: 'm6-2-f4',
          cell: 'F4',
          description: '6200 TL → 0.20 (%20) indirim',
          expectedValue: 0.2,
          requiredFunctions: ['VLOOKUP'],
          requiredPatterns: [{ pattern: '\\$?E\\$?4', message: 'E4 hücresine başvurmalısın.' }],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Barem tablosu (`$A$2:$B$5`) sabit kalsın, yaklaşık eşleşme için son argümana `TRUE` yaz.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: '`=VLOOKUP(E2; $A$2:$B$5; 2; TRUE)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'F2: =VLOOKUP(E2; $A$2:$B$5; 2; TRUE)\nF3: =VLOOKUP(E3; $A$2:$B$5; 2; TRUE)\nF4: =VLOOKUP(E4; $A$2:$B$5; 2; TRUE)',
        },
      ],
      sampleSolutions: {
        F2: '=VLOOKUP(E2; $A$2:$B$5; 2; TRUE)',
        F3: '=VLOOKUP(E3; $A$2:$B$5; 2; TRUE)',
        F4: '=VLOOKUP(E4; $A$2:$B$5; 2; TRUE)',
      },
      alternativeSolutions: [
        {
          F2: '=VLOOKUP(E2; $A$2:$B$5; 2; 1)',
          F3: '=VLOOKUP(E3; $A$2:$B$5; 2; 1)',
          F4: '=VLOOKUP(E4; $A$2:$B$5; 2; 1)',
        },
      ],
    },
    {
      id: 'm6-3-match',
      moduleId: 'module-6',
      order: 3,
      title: 'MATCH ile Sıra Numarası Bulma',
      difficulty: 'İleri',
      functions: ['MATCH'],
      conceptSummary:
        '`MATCH`, aranan bir değerin tek sütunluk (veya tek satırlık) bir aralıkta **kaçıncı sırada** yer aldığını sayısal olarak döndürür. `INDEX` ile birleştiğinde çok güçlü bir arama aracına dönüşür.',
      syntax: {
        english: '=MATCH(lookup_value; lookup_array; 0)',
        turkish: '=KAÇINCI(aranan_değer; arama_aralığı; 0)',
        note: '0 parametresi tam eşleşme sağlar.',
      },
      example: {
        formula: '=MATCH("İzmir"; A2:A6; 0)',
        explanation: '"İzmir" şehrinin A2:A6 içindeki sıra numarasını bulur.',
        output: '3',
      },
      task:
        'Şehir listesi `A2:A6` aralığındadır:\n1. D2 hücresinde `C2` (`"İzmir"`) şehrinin listedeki sırasını `MATCH` ile bul.\n2. D3 hücresinde `C3` (`"Antalya"`) şehrinin listedeki sırasını `MATCH` ile bul.',
      initialGrid: [
        ['Şehir Listesi', null, 'Aranan Şehir', 'Sıra No'],
        ['İstanbul', null, 'İzmir', null],
        ['Ankara', null, 'Antalya', null],
        ['İzmir', null, null, null],
        ['Bursa', null, null, null],
        ['Antalya', null, null, null],
      ],
      lockedCells: ['A1', 'C1', 'D1', 'A2', 'C2', 'A3', 'C3', 'A4', 'A5', 'A6'],
      targetCells: ['D2', 'D3'],
      tests: [
        {
          id: 'm6-3-d2',
          cell: 'D2',
          description: 'İzmir sıra numarası → 3',
          expectedValue: 3,
          requiredFunctions: ['MATCH'],
          requiredRange: 'A2:A6',
        },
        {
          id: 'm6-3-d3',
          cell: 'D3',
          description: 'Antalya sıra numarası → 5',
          expectedValue: 5,
          requiredFunctions: ['MATCH'],
          requiredRange: 'A2:A6',
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Aranan hücreyi (`C2` veya `C3`), arama aralığını (`A2:A6`) ve tam eşleşme için `0` değerini ver.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'D2: `=MATCH(C2; A2:A6; 0)` • D3: `=MATCH(C3; A2:A6; 0)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'D2: =MATCH(C2; A2:A6; 0)\nD3: =MATCH(C3; A2:A6; 0)',
        },
      ],
      sampleSolutions: {
        D2: '=MATCH(C2; A2:A6; 0)',
        D3: '=MATCH(C3; A2:A6; 0)',
      },
    },
    {
      id: 'm6-4-index-match',
      moduleId: 'module-6',
      order: 4,
      title: 'INDEX + MATCH ile Sola Doğru Arama',
      difficulty: 'İleri',
      functions: ['INDEX', 'MATCH'],
      conceptSummary:
        '`VLOOKUP`’ın en büyük kısıtı **sola doğru arayamamasıdır**. `INDEX` ve `MATCH` ikilisinde arama sütunu ve döndürülecek sütun bağımsızdır; soldaki bir sütunu da güvenle çekebilirsin.',
      syntax: {
        english: '=INDEX(return_range; MATCH(lookup_value; lookup_range; 0))',
        turkish: '=İNDİS(sonuç_sütunu; KAÇINCI(aranan; arama_sütunu; 0))',
      },
      example: {
        formula: '=INDEX(A2:A6; MATCH(E2; B2:B6; 0))',
        explanation: 'E2’deki ürün adını B sütununda bulur ve aynı satırdaki A sütunundan Ürün Kodu’nu getirir.',
        output: 'P-103',
      },
      task:
        'Ürün Adı **sağda** (`B2:B6`), Ürün Kodu ise **solda** (`A2:A6`) yer alıyor!\n1. F2 hücresine `E2` (`"Monitör"`) ürününün kodunu `INDEX` + `MATCH` ile getir.\n2. F3 hücresine `E3` (`"Webcam"`) ürününün kodunu `INDEX` + `MATCH` ile getir.',
      initialGrid: [
        ['Ürün Kodu', 'Ürün Adı', 'Fiyat', null, 'Aranan Ürün', 'Bulunan Kod'],
        ['P-101', 'Klavye', 1450, null, 'Monitör', null],
        ['P-102', 'Mouse', 890, null, 'Webcam', null],
        ['P-103', 'Monitör', 7200, null, null, null],
        ['P-104', 'Webcam', 1650, null, null, null],
        ['P-105', 'Kulaklık', 2100, null, null, null],
      ],
      lockedCells: [
        'A1', 'B1', 'C1', 'E1', 'F1',
        'A2', 'B2', 'C2', 'E2',
        'A3', 'B3', 'C3', 'E3',
        'A4', 'B4', 'C4',
        'A5', 'B5', 'C5',
        'A6', 'B6', 'C6',
      ],
      targetCells: ['F2', 'F3'],
      tests: [
        {
          id: 'm6-4-f2',
          cell: 'F2',
          description: 'Monitör ürün kodu → P-103',
          expectedValue: 'P-103',
          requiredFunctions: ['INDEX', 'MATCH'],
          requiredRange: 'A2:A6',
        },
        {
          id: 'm6-4-f3',
          cell: 'F3',
          description: 'Webcam ürün kodu → P-104',
          expectedValue: 'P-104',
          requiredFunctions: ['INDEX', 'MATCH'],
          requiredRange: 'A2:A6',
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Önce `MATCH` ile ürünün `B2:B6`’daki satır numarasını bul; ardından `INDEX` ile aynı satırı `A2:A6` sütunundan çek.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: '`=INDEX(A2:A6; MATCH(E2; B2:B6; 0))`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'F2: =INDEX(A2:A6; MATCH(E2; B2:B6; 0))\nF3: =INDEX(A2:A6; MATCH(E3; B2:B6; 0))',
        },
      ],
      sampleSolutions: {
        F2: '=INDEX(A2:A6; MATCH(E2; B2:B6; 0))',
        F3: '=INDEX(A2:A6; MATCH(E3; B2:B6; 0))',
      },
    },
    {
      id: 'm6-5-final-project',
      moduleId: 'module-6',
      order: 5,
      title: 'Final Mini Projesi: Satış ve Prim Raporu',
      difficulty: 'İleri',
      functions: ['SUMIFS', 'VLOOKUP', 'IFERROR'],
      conceptSummary:
        'Öğrendiğin güçlü fonksiyonları tek bir gerçek hayat raporunda birleştiriyoruz: `SUMIFS` ile koşullu ciro toplama, `VLOOKUP` + `IFERROR` ile güvenli prim oranı çekme ve prim tutarını hesaplama!',
      syntax: {
        english: 'SUMIFS(...)  +  IFERROR(VLOOKUP(...; FALSE); 0)  +  Satış * Oran',
        turkish: 'ÇOKETOPLA(...)  +  EĞERHATA(DÜŞEYARA(...; YANLIŞ); 0)  +  Satış * Oran',
      },
      example: {
        formula: '=IFERROR(VLOOKUP(E2; $A$9:$B$10; 2; FALSE); 0)',
        explanation: 'Temsilci prim tablosunda yoksa hata vermek yerine 0 prim oranı döndürür.',
        output: '0.1',
      },
      task:
        'Satış kayıtları `A2:C6`, prim oran tablosu ise `A9:B10` aralığındadır (Can prim tablosunda yok!):\n1. **F2:F4 (Tamamlanan Satış):** Her temsilcinin `"Tamamlandı"` satış toplamını `SUMIFS` ile hesapla.\n2. **G2:G4 (Prim Oranı):** Temsilcinin oranını `IFERROR(VLOOKUP(...); 0)` ile `$A$9:$B$10` tablosundan çek.\n3. **H2:H4 (Prim Tutarı):** `Satış * Oran` formülüyle hak edilen primi hesapla.',
      initialGrid: [
        ['Temsilci', 'Durum', 'Tutar', null, 'Temsilci', 'Tamamlanan Satış', 'Prim Oranı', 'Prim Tutarı'],
        ['Ayşe', 'Tamamlandı', 10000, null, 'Ayşe', null, null, null],
        ['Bora', 'Tamamlandı', 8000, null, 'Bora', null, null, null],
        ['Ayşe', 'İptal', 5000, null, 'Can', null, null, null],
        ['Ayşe', 'Tamamlandı', 15000, null, null, null, null, null],
        ['Can', 'Tamamlandı', 6000, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        ['Prim Tablosu', 'Oran', null, null, null, null, null, null],
        ['Ayşe', 0.1, null, null, null, null, null, null],
        ['Bora', 0.05, null, null, null, null, null, null],
      ],
      cellFormats: {
        'C2:C6': 'currency',
        'B9:B10': 'percent',
        'F2:F4': 'currency',
        'G2:G4': 'percent',
        'H2:H4': 'currency',
      },
      lockedCells: [
        'A1', 'B1', 'C1', 'E1', 'F1', 'G1', 'H1',
        'A2', 'B2', 'C2', 'E2',
        'A3', 'B3', 'C3', 'E3',
        'A4', 'B4', 'C4', 'E4',
        'A5', 'B5', 'C5',
        'A6', 'B6', 'C6',
        'A8', 'B8',
        'A9', 'B9',
        'A10', 'B10',
      ],
      targetCells: ['F2', 'F3', 'F4', 'G2', 'G3', 'G4', 'H2', 'H3', 'H4'],
      tests: [
        {
          id: 'm6-5-f2',
          cell: 'F2',
          description: 'Ayşe Tamamlanan Satış (SUMIFS) → 25000',
          expectedValue: 25000,
          requiredFunctions: ['SUMIFS'],
        },
        {
          id: 'm6-5-f3',
          cell: 'F3',
          description: 'Bora Tamamlanan Satış (SUMIFS) → 8000',
          expectedValue: 8000,
          requiredFunctions: ['SUMIFS'],
        },
        {
          id: 'm6-5-f4',
          cell: 'F4',
          description: 'Can Tamamlanan Satış (SUMIFS) → 6000',
          expectedValue: 6000,
          requiredFunctions: ['SUMIFS'],
        },
        {
          id: 'm6-5-g2',
          cell: 'G2',
          description: 'Ayşe prim oranı (IFERROR + VLOOKUP) → 0.1',
          expectedValue: 0.1,
          requiredFunctions: ['IFERROR', 'VLOOKUP'],
        },
        {
          id: 'm6-5-g3',
          cell: 'G3',
          description: 'Bora prim oranı (IFERROR + VLOOKUP) → 0.05',
          expectedValue: 0.05,
          requiredFunctions: ['IFERROR', 'VLOOKUP'],
        },
        {
          id: 'm6-5-g4',
          cell: 'G4',
          description: 'Can listede yok (IFERROR + VLOOKUP) → 0',
          expectedValue: 0,
          requiredFunctions: ['IFERROR', 'VLOOKUP'],
        },
        {
          id: 'm6-5-h2',
          cell: 'H2',
          description: 'Ayşe prim tutarı (F2*G2) → 2500',
          expectedValue: 2500,
          requiredPatterns: [
            { pattern: '\\$?F\\$?2', message: 'F2 hücresini kullanmalısın.' },
            { pattern: '\\$?G\\$?2', message: 'G2 hücresini kullanmalısın.' },
          ],
        },
        {
          id: 'm6-5-h3',
          cell: 'H3',
          description: 'Bora prim tutarı (F3*G3) → 400',
          expectedValue: 400,
          requiredPatterns: [
            { pattern: '\\$?F\\$?3', message: 'F3 hücresini kullanmalısın.' },
            { pattern: '\\$?G\\$?3', message: 'G3 hücresini kullanmalısın.' },
          ],
        },
        {
          id: 'm6-5-h4',
          cell: 'H4',
          description: 'Can prim tutarı (F4*G4) → 0',
          expectedValue: 0,
          requiredPatterns: [
            { pattern: '\\$?F\\$?4', message: 'F4 hücresini kullanmalısın.' },
            { pattern: '\\$?G\\$?4', message: 'G4 hücresini kullanmalısın.' },
          ],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'F sütununda `SUMIFS` ile `$C$2:$C$6` topla; G sütununda `IFERROR(VLOOKUP(E2; $A$9:$B$10; 2; FALSE); 0)` kullan; H sütununda `F*G` çarp.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content:
            'F2: `=SUMIFS($C$2:$C$6; $A$2:$A$6; E2; $B$2:$B$6; "Tamamlandı")`\nG2: `=IFERROR(VLOOKUP(E2; $A$9:$B$10; 2; FALSE); 0)`\nH2: `=F2*G2`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'F2: =SUMIFS($C$2:$C$6; $A$2:$A$6; E2; $B$2:$B$6; "Tamamlandı")\nF3: =SUMIFS($C$2:$C$6; $A$2:$A$6; E3; $B$2:$B$6; "Tamamlandı")\nF4: =SUMIFS($C$2:$C$6; $A$2:$A$6; E4; $B$2:$B$6; "Tamamlandı")\nG2: =IFERROR(VLOOKUP(E2; $A$9:$B$10; 2; FALSE); 0)\nG3: =IFERROR(VLOOKUP(E3; $A$9:$B$10; 2; FALSE); 0)\nG4: =IFERROR(VLOOKUP(E4; $A$9:$B$10; 2; FALSE); 0)\nH2: =F2*G2\nH3: =F3*G3\nH4: =F4*G4',
        },
      ],
      sampleSolutions: {
        F2: '=SUMIFS($C$2:$C$6; $A$2:$A$6; E2; $B$2:$B$6; "Tamamlandı")',
        F3: '=SUMIFS($C$2:$C$6; $A$2:$A$6; E3; $B$2:$B$6; "Tamamlandı")',
        F4: '=SUMIFS($C$2:$C$6; $A$2:$A$6; E4; $B$2:$B$6; "Tamamlandı")',
        G2: '=IFERROR(VLOOKUP(E2; $A$9:$B$10; 2; FALSE); 0)',
        G3: '=IFERROR(VLOOKUP(E3; $A$9:$B$10; 2; FALSE); 0)',
        G4: '=IFERROR(VLOOKUP(E4; $A$9:$B$10; 2; FALSE); 0)',
        H2: '=F2*G2',
        H3: '=F3*G3',
        H4: '=F4*G4',
      },
    },
    {
      id: 'm6-6-modul-sinavi',
      moduleId: 'module-6',
      order: 6,
      title: 'Modül 6 Geçiş Görevi: Kapsamlı Arama ve İndirim Raporu',
      difficulty: 'İleri',
      isModuleExam: true,
      functions: ['VLOOKUP', 'INDEX', 'MATCH'],
      conceptSummary:
        '**Modül 7’nin kilidini açmak için** tam eşleşmeli `VLOOKUP`, yaklaşık eşleşmeli `VLOOKUP` ve sola arama yapan `INDEX+MATCH` yöntemlerini aynı tabloda uygula.',
      syntax: {
        english: 'VLOOKUP(...; FALSE)  |  VLOOKUP(...; TRUE)  |  INDEX(...; MATCH(...; 0))',
        turkish: 'DÜŞEYARA (Tam / Yaklaşık)  |  İNDİS + KAÇINCI (Sola Arama)',
      },
      example: {
        formula: '=INDEX(A2:A4; MATCH(F4; B2:B4; 0))',
        explanation: 'Sağdaki ürün adını bularak soldaki ürün kodunu döndürür.',
        output: 'K-03',
      },
      task:
        'Katalog `A2:C4`, indirim baremleri `A7:B9` aralığındadır:\n1. **G2**: `F2` (`K-03`) ürününün fiyatını tam eşleşmeli `VLOOKUP(...; FALSE)` ile getir.\n2. **G3**: `F3` (`20000`) tutarına uygun indirim oranını yaklaşık eşleşmeli `VLOOKUP(...; TRUE)` ile `A7:B9` tablosundan getir.\n3. **G4**: `F4` (`Monitör`) ürününün soldaki kodunu `INDEX`+`MATCH` ile getir.',
      initialGrid: [
        ['Kod', 'Ürün', 'Fiyat', null, 'Görev', 'Aranan', 'Sonuç'],
        ['K-01', 'Laptop', 25000, null, 'Fiyat Bul', 'K-03', null],
        ['K-02', 'Tablet', 12000, null, 'İndirim Oranı', 20000, null],
        ['K-03', 'Monitör', 8000, null, 'Sola Kod Bul', 'Monitör', null],
        [null, null, null, null, null, null, null],
        ['Alt Sınır', 'Oran', null, null, null, null, null],
        [0, 0, null, null, null, null, null],
        [5000, 0.05, null, null, null, null, null],
        [15000, 0.15, null, null, null, null, null],
      ],
      cellFormats: {
        'C2:C4': 'currency',
        'A7:A9': 'currency',
        'B7:B9': 'percent',
        F3: 'currency',
        G2: 'currency',
        G3: 'percent',
      },
      lockedCells: [
        'A1', 'B1', 'C1', 'E1', 'F1', 'G1',
        'A2', 'B2', 'C2', 'E2', 'F2',
        'A3', 'B3', 'C3', 'E3', 'F3',
        'A4', 'B4', 'C4', 'E4', 'F4',
        'A6', 'B6', 'A7', 'B7', 'A8', 'B8', 'A9', 'B9',
      ],
      targetCells: ['G2', 'G3', 'G4'],
      tests: [
        { id: 'm6-6-g2', cell: 'G2', description: 'K-03 fiyatı (VLOOKUP tam) → 8000', expectedValue: 8000, requiredFunctions: ['VLOOKUP'] },
        { id: 'm6-6-g3', cell: 'G3', description: '20000 TL indirim (VLOOKUP yaklaşık) → 0.15', expectedValue: 0.15, requiredFunctions: ['VLOOKUP'] },
        { id: 'm6-6-g4', cell: 'G4', description: 'Monitör kodu (INDEX+MATCH) → K-03', expectedValue: 'K-03', requiredFunctions: ['INDEX', 'MATCH'] },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Tam eşleşme `FALSE`, barem/dilim araması `TRUE`, sola arama ise `INDEX(A2:A4, MATCH(..., B2:B4, 0))` kullanır.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'G2: `=VLOOKUP(F2; A2:C4; 3; FALSE)`\nG3: `=VLOOKUP(F3; A7:B9; 2; TRUE)`\nG4: `=INDEX(A2:A4; MATCH(F4; B2:B4; 0))`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'G2: =VLOOKUP(F2; A2:C4; 3; FALSE)\nG3: =VLOOKUP(F3; A7:B9; 2; TRUE)\nG4: =INDEX(A2:A4; MATCH(F4; B2:B4; 0))',
        },
      ],
      sampleSolutions: {
        G2: '=VLOOKUP(F2; A2:C4; 3; FALSE)',
        G3: '=VLOOKUP(F3; A7:B9; 2; TRUE)',
        G4: '=INDEX(A2:A4; MATCH(F4; B2:B4; 0))',
      },
    },
  ],
};

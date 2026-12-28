import type { CurriculumModule } from '../../types/lesson';

export const module4: CurriculumModule = {
  id: 'module-4',
  order: 4,
  title: 'Metin İşleme ve Veri Temizleme',
  description:
    'Dağınık verileri temizle ve parçala: LEFT, RIGHT, MID, LEN, TRIM, UPPER, LOWER, PROPER, CONCATENATE/& ve FIND/SEARCH.',
  difficulty: 'Orta',
  lessons: [
    {
      id: 'm4-1-left-right-mid',
      moduleId: 'module-4',
      order: 1,
      title: 'LEFT, RIGHT ve MID ile Metin Parçalama',
      difficulty: 'Orta',
      functions: ['LEFT', 'RIGHT', 'MID'],
      conceptSummary:
        'Stok kodları, fatura numaraları ve plakalar gibi yapısal metinlerden ülke kodu, yıl veya seri no ayıklamak için `LEFT`, `RIGHT` ve `MID` fonksiyonlarını kullanırız.',
      syntax: {
        english: '=LEFT(text; n)   |   =RIGHT(text; n)   |   =MID(text; start; n)',
        turkish: '=SOLDAN(metin; sayı)   |   =SAĞDAN(metin; sayı)   |   =PARÇAAL(metin; başlangıç; sayı)',
      },
      example: {
        formula: '=MID("TR-2026-481"; 4; 4)',
        explanation: '4. karakterden başlayarak 4 karakter alır.',
        output: '2026',
      },
      task:
        'A2 hücresinde `"TR-2026-481"` ürün kodu yer alıyor:\n1. B2 hücresine ilk 2 karakteri (`"TR"`) `LEFT` ile al.\n2. C2 hücresine 4. karakterden başlayan 4 karakteri (`"2026"`) `MID` ile al.\n3. D2 hücresine son 3 karakteri (`"481"`) `RIGHT` ile al.',
      initialGrid: [
        ['Ürün Kodu', 'Ülke', 'Yıl', 'Seri No'],
        ['TR-2026-481', null, null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'A2'],
      targetCells: ['B2', 'C2', 'D2'],
      tests: [
        {
          id: 'm4-1-b2',
          cell: 'B2',
          description: 'Ülke kodu LEFT ile → TR',
          expectedValue: 'TR',
          caseSensitive: true,
          requiredFunctions: ['LEFT'],
        },
        {
          id: 'm4-1-c2',
          cell: 'C2',
          description: 'Yıl MID ile → 2026',
          expectedValue: '2026',
          requiredFunctions: ['MID'],
        },
        {
          id: 'm4-1-d2',
          cell: 'D2',
          description: 'Seri no RIGHT ile → 481',
          expectedValue: '481',
          requiredFunctions: ['RIGHT'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Karakter sayımı 1’den başlar: `T(1) R(2) -(3) 2(4) 0(5) 2(6) 6(7) -(8) 4(9) 8(10) 1(11)`.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'B2: `=LEFT(A2; 2)` • C2: `=MID(A2; 4; 4)` • D2: `=RIGHT(A2; 3)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'B2: =LEFT(A2; 2)\nC2: =MID(A2; 4; 4)\nD2: =RIGHT(A2; 3)',
        },
      ],
      sampleSolutions: {
        B2: '=LEFT(A2; 2)',
        C2: '=MID(A2; 4; 4)',
        D2: '=RIGHT(A2; 3)',
      },
    },
    {
      id: 'm4-2-len-trim',
      moduleId: 'module-4',
      order: 2,
      title: 'LEN ve TRIM ile Boşluk Temizleme',
      difficulty: 'Orta',
      functions: ['LEN', 'TRIM'],
      conceptSummary:
        'Dışarıdan kopyalanan verilerde gizli baş/son boşluklar `VLOOKUP` ve filtrelerin bozulmasına yol açar. `TRIM` fazla boşlukları temizler, `LEN` ise karakter sayısını ölçer.',
      syntax: {
        english: '=TRIM(text)   |   =LEN(text)',
        turkish: '=KIRP(metin)   |   =UZUNLUK(metin)',
        note: 'TRIM baştaki/sondaki boşlukları siler, kelimeler arasındaki çoklu boşlukları teke indirir.',
      },
      example: {
        formula: '=TRIM("  Ali   Kaya  ")',
        explanation: 'Gereksiz boşlukları temizleyerek standart metin üretir.',
        output: 'Ali Kaya',
      },
      task:
        'A2 hücresinde fazla boşluklu `"  Ankara   Ofis  "` metni vardır:\n1. B2 hücresine `TRIM` ile temizlenmiş metni yaz.\n2. C2 hücresine ham metnin (`A2`) uzunluğunu `LEN` ile bul.\n3. D2 hücresine temizlenmiş metnin (`B2`) uzunluğunu `LEN` ile bul.',
      initialGrid: [
        ['Ham Metin', 'Temiz Metin', 'Ham Uzunluk', 'Temiz Uzunluk'],
        ['  Ankara   Ofis  ', null, null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'A2'],
      targetCells: ['B2', 'C2', 'D2'],
      tests: [
        {
          id: 'm4-2-b2',
          cell: 'B2',
          description: 'Temizlenmiş metin → "Ankara Ofis"',
          expectedValue: 'Ankara Ofis',
          caseSensitive: true,
          requiredFunctions: ['TRIM'],
        },
        {
          id: 'm4-2-c2',
          cell: 'C2',
          description: 'Ham uzunluk LEN(A2) → 17',
          expectedValue: 17,
          requiredFunctions: ['LEN'],
        },
        {
          id: 'm4-2-d2',
          cell: 'D2',
          description: 'Temiz uzunluk LEN(B2) → 11',
          expectedValue: 11,
          requiredFunctions: ['LEN'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Önce `B2` hücresinde `A2`’yi kırp (`TRIM`). Sonra `C2` ve `D2`’de karakter uzunluğunu (`LEN`) karşılaştır.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'B2: `=TRIM(A2)` • C2: `=LEN(A2)` • D2: `=LEN(B2)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'B2: =TRIM(A2)\nC2: =LEN(A2)\nD2: =LEN(B2)',
        },
      ],
      sampleSolutions: {
        B2: '=TRIM(A2)',
        C2: '=LEN(A2)',
        D2: '=LEN(B2)',
      },
    },
    {
      id: 'm4-3-upper-lower-proper',
      moduleId: 'module-4',
      order: 3,
      title: 'UPPER, LOWER ve PROPER ile Standardizasyon',
      difficulty: 'Orta',
      functions: ['UPPER', 'LOWER', 'PROPER'],
      conceptSummary:
        'Kullanıcı formlarından gelen şehir ve isimler bazen tamamen küçük ya da tamamen büyük yazılır. `UPPER`, `LOWER` ve `PROPER` tüm listeyi tek bir biçime sokar.',
      syntax: {
        english: '=UPPER(text)   |   =LOWER(text)   |   =PROPER(text)',
        turkish: '=BÜYÜKHARF(metin)   |   =KÜÇÜKHARF(metin)   |   =YAZIM.DÜZENİ(metin)',
      },
      example: {
        formula: '=PROPER("mehmet kaya")',
        explanation: 'Her kelimenin ilk harfini büyük yapar.',
        output: 'Mehmet Kaya',
      },
      task:
        '1. B2 hücresindeki `"ankara"` metnini C2 hücresinde `UPPER` ile **büyük harfe** (`"ANKARA"`) çevir.\n2. B3 hücresindeki `"BURSA"` metnini C3 hücresinde `LOWER` ile **küçük harfe** (`"bursa"`) çevir.\n3. B4 hücresindeki `"mehmet kaya"` metnini C4 hücresinde `PROPER` ile **Baş Harfleri Büyük** (`"Mehmet Kaya"`) yap.',
      initialGrid: [
        ['Hedef', 'Ham Veri', 'Sonuç'],
        ['Tümü Büyük', 'ankara', null],
        ['Tümü Küçük', 'BURSA', null],
        ['Baş Harfler Büyük', 'mehmet kaya', null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'A2', 'B2', 'A3', 'B3', 'A4', 'B4'],
      targetCells: ['C2', 'C3', 'C4'],
      tests: [
        {
          id: 'm4-3-c2',
          cell: 'C2',
          description: 'UPPER(B2) → "ANKARA"',
          expectedValue: 'ANKARA',
          caseSensitive: true,
          requiredFunctions: ['UPPER'],
        },
        {
          id: 'm4-3-c3',
          cell: 'C3',
          description: 'LOWER(B3) → "bursa"',
          expectedValue: 'bursa',
          caseSensitive: true,
          requiredFunctions: ['LOWER'],
        },
        {
          id: 'm4-3-c4',
          cell: 'C4',
          description: 'PROPER(B4) → "Mehmet Kaya"',
          expectedValue: 'Mehmet Kaya',
          caseSensitive: true,
          requiredFunctions: ['PROPER'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Her satır için B sütunundaki hücreyi (`B2`, `B3`, `B4`) ilgili harf dönüşüm fonksiyonuna ver.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'C2: `=UPPER(B2)` • C3: `=LOWER(B3)` • C4: `=PROPER(B4)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'C2: =UPPER(B2)\nC3: =LOWER(B3)\nC4: =PROPER(B4)',
        },
      ],
      sampleSolutions: {
        C2: '=UPPER(B2)',
        C3: '=LOWER(B3)',
        C4: '=PROPER(B4)',
      },
    },
    {
      id: 'm4-4-concatenate',
      moduleId: 'module-4',
      order: 4,
      title: 'CONCATENATE (veya &) ile Birleştirme',
      difficulty: 'Orta',
      functions: ['CONCATENATE', '&'],
      conceptSummary:
        'Ayrı sütunlardaki ad ve soyadı birleştirip tam ad oluşturmak ya da otomatik e-posta adresi üretmek için `CONCATENATE` fonksiyonu veya kısaca `&` operatörü kullanılır.',
      syntax: {
        english: '=CONCATENATE(text1; " "; text2)   |   =A2 & " " & B2',
        turkish: '=BİRLEŞTİR(metin1; " "; metin2)   |   =A2 & " " & B2',
      },
      example: {
        formula: '=A2 & " " & B2',
        explanation: 'A2 ve B2 arasına bir boşluk koyarak birleştirir.',
        output: 'Ali Kaya',
      },
      task:
        '1. C2 hücresine `A2` ve `B2`’yi arada **boşluk** olacak şekilde birleştir (`"Ali Kaya"`).\n2. D2 hücresine `A2` + `"."` + `B2` + `"@firma.com"` şeklinde küçük harfli e-posta adresi (`"ali.kaya@firma.com"`) üret (İpucu: `LOWER` ile sarabilirsin).',
      initialGrid: [
        ['Ad', 'Soyad', 'Ad Soyad', 'E-posta'],
        ['Ali', 'Kaya', null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'A2', 'B2'],
      targetCells: ['C2', 'D2'],
      tests: [
        {
          id: 'm4-4-c2',
          cell: 'C2',
          description: 'Ad Soyad birleştirme → "Ali Kaya"',
          expectedValue: 'Ali Kaya',
          caseSensitive: true,
          requiredPatterns: [
            { pattern: 'CONCATENATE|&', message: 'Birleştirme için CONCATENATE fonksiyonunu veya & operatörünü kullanmalısın.' },
          ],
        },
        {
          id: 'm4-4-d2',
          cell: 'D2',
          description: 'Kurumsal e-posta → "ali.kaya@firma.com"',
          expectedValue: 'ali.kaya@firma.com',
          caseSensitive: true,
          requiredPatterns: [
            { pattern: 'CONCATENATE|&', message: 'Birleştirme için CONCATENATE fonksiyonunu veya & operatörünü kullanmalısın.' },
          ],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Ad ve soyad arasında boşluk (`" "`), e-postada ise nokta (`"."`) ve `"@firma.com"` sabit metinlerini birleştir.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'C2: `=CONCATENATE(A2; " "; B2)` veya `=A2 & " " & B2`\nD2: `=LOWER(A2 & "." & B2 & "@firma.com")`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'C2: =CONCATENATE(A2; " "; B2)\nD2: =LOWER(CONCATENATE(A2; "."; B2; "@firma.com"))',
        },
      ],
      sampleSolutions: {
        C2: '=CONCATENATE(A2; " "; B2)',
        D2: '=LOWER(CONCATENATE(A2; "."; B2; "@firma.com"))',
      },
      alternativeSolutions: [
        {
          C2: '=A2 & " " & B2',
          D2: '=LOWER(A2 & "." & B2 & "@firma.com")',
        },
      ],
    },
    {
      id: 'm4-5-find-search',
      moduleId: 'module-4',
      order: 5,
      title: 'FIND / SEARCH ile Dinamik Metin Ayıklama',
      difficulty: 'Orta',
      functions: ['FIND', 'SEARCH', 'LEFT'],
      conceptSummary:
        'Kullanıcı adları farklı uzunluklarda olduğundan sabit karakter sayısı (`LEFT(A2, 5)`) işe yaramaz. `FIND` (büyük/küçük harf duyarlı) veya `SEARCH` (duyarsız) ile `@` işaretinin konumunu dinamik bulup öncesini keseriz.',
      syntax: {
        english: '=FIND("@"; A2)   |   =LEFT(A2; FIND("@"; A2)-1)',
        turkish: '=BUL("@"; A2)   |   =SOLDAN(A2; BUL("@"; A2)-1)',
      },
      example: {
        formula: '=LEFT("ayse.can@ornek.org"; FIND("@"; "ayse.can@ornek.org")-1)',
        explanation: '@ işaretinden bir önceki karaktere kadar keser.',
        output: 'ayse.can',
      },
      task:
        '1. B2 ve B3 hücrelerinde `@` işaretinin konumunu `FIND` veya `SEARCH` ile bul.\n2. C2 ve C3 hücrelerinde `LEFT` + `FIND`/`SEARCH` kullanarak `@` öncesindeki kullanıcı adlarını dinamik olarak ayıkla.',
      initialGrid: [
        ['E-posta', '@ Konumu', 'Kullanıcı Adı'],
        ['ali.kaya@firma.com', null, null],
        ['ayse@ornek.org', null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'A2', 'A3'],
      targetCells: ['B2', 'B3', 'C2', 'C3'],
      tests: [
        {
          id: 'm4-5-b2',
          cell: 'B2',
          description: 'ali.kaya@firma.com içinde @ konumu → 9',
          expectedValue: 9,
          anyOfFunctions: [['FIND'], ['SEARCH']],
        },
        {
          id: 'm4-5-b3',
          cell: 'B3',
          description: 'ayse@ornek.org içinde @ konumu → 5',
          expectedValue: 5,
          anyOfFunctions: [['FIND'], ['SEARCH']],
        },
        {
          id: 'm4-5-c2',
          cell: 'C2',
          description: 'Dinamik kullanıcı adı → "ali.kaya"',
          expectedValue: 'ali.kaya',
          anyOfFunctions: [['LEFT', 'FIND'], ['LEFT', 'SEARCH']],
        },
        {
          id: 'm4-5-c3',
          cell: 'C3',
          description: 'Dinamik kullanıcı adı → "ayse"',
          expectedValue: 'ayse',
          anyOfFunctions: [['LEFT', 'FIND'], ['LEFT', 'SEARCH']],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: '`@` karakteri 9. sıradaysa, kullanıcı adı `@` hariç ilk `9 - 1 = 8` karakterdir.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'B2: `=FIND("@"; A2)` • C2: `=LEFT(A2; FIND("@"; A2)-1)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'B2: =FIND("@"; A2)\nB3: =FIND("@"; A3)\nC2: =LEFT(A2; FIND("@"; A2)-1)\nC3: =LEFT(A3; FIND("@"; A3)-1)',
        },
      ],
      sampleSolutions: {
        B2: '=FIND("@"; A2)',
        B3: '=FIND("@"; A3)',
        C2: '=LEFT(A2; FIND("@"; A2)-1)',
        C3: '=LEFT(A3; FIND("@"; A3)-1)',
      },
      alternativeSolutions: [
        {
          B2: '=SEARCH("@"; A2)',
          B3: '=SEARCH("@"; A3)',
          C2: '=LEFT(A2; SEARCH("@"; A2)-1)',
          C3: '=LEFT(A3; SEARCH("@"; A3)-1)',
        },
      ],
    },
    {
      id: 'm4-6-modul-sinavi',
      moduleId: 'module-4',
      order: 6,
      title: 'Modül 4 Geçiş Görevi: Veri Temizleme ve Kod Üretme',
      difficulty: 'Orta',
      isModuleExam: true,
      functions: ['PROPER', 'TRIM', 'LEFT', 'FIND', 'UPPER', 'CONCATENATE', 'LEN'],
      conceptSummary:
        '**Modül 5’in kilidini açmak için** metin temizleme, parçalama, birleştirme ve uzunluk ölçme fonksiyonlarını tek bir müşteri kayıt hattında birleştir.',
      syntax: {
        english: '=PROPER(TRIM(A2))  |  =LEFT(B2; FIND("@"; B2)-1)  |  =UPPER(LEFT(C2;3)) & "-" & D2',
        turkish: 'YAZIM.DÜZENİ(KIRP)  |  SOLDAN(BUL)  |  BÜYÜKHARF + BİRLEŞTİR',
      },
      example: {
        formula: '=PROPER(TRIM("  ali   kaya  "))',
        explanation: 'Önce fazla boşlukları temizler, ardından baş harfleri büyütür.',
        output: 'Ali Kaya',
      },
      task:
        '1. **C2:C3**: `PROPER(TRIM(...))` ile isimleri temizle (`"Ali Kaya"`, `"Selma Demir"`).\n2. **D2:D3**: `LEFT` + `FIND`/`SEARCH` ile e-posta kullanıcı adlarını çıkar (`"ali.kaya"`, `"selma"`).\n3. **E2**: `UPPER(LEFT(C2, 3))` ile `D2`’yi arasına `"-"` koyarak birleştir (`"ALI-ali.kaya"`).\n4. **F2**: Temiz ismin (`C2`) karakter uzunluğunu `LEN` ile bul (`8`).',
      initialGrid: [
        ['Ham Ad', 'E-posta', 'Temiz Ad', 'Kullanıcı', 'Kod', 'Uzunluk'],
        ['  ali   kaya  ', 'ali.kaya@firma.com', null, null, null, null],
        ['  selma  demir ', 'selma@ornek.org', null, null, null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'A2', 'B2', 'A3', 'B3', 'E3', 'F3'],
      targetCells: ['C2', 'C3', 'D2', 'D3', 'E2', 'F2'],
      tests: [
        { id: 'm4-6-c2', cell: 'C2', description: 'C2 temiz ad → "Ali Kaya"', expectedValue: 'Ali Kaya', caseSensitive: true, requiredFunctions: ['PROPER', 'TRIM'] },
        { id: 'm4-6-c3', cell: 'C3', description: 'C3 temiz ad → "Selma Demir"', expectedValue: 'Selma Demir', caseSensitive: true, requiredFunctions: ['PROPER', 'TRIM'] },
        { id: 'm4-6-d2', cell: 'D2', description: 'D2 kullanıcı → "ali.kaya"', expectedValue: 'ali.kaya', anyOfFunctions: [['LEFT', 'FIND'], ['LEFT', 'SEARCH']] },
        { id: 'm4-6-d3', cell: 'D3', description: 'D3 kullanıcı → "selma"', expectedValue: 'selma', anyOfFunctions: [['LEFT', 'FIND'], ['LEFT', 'SEARCH']] },
        {
          id: 'm4-6-e2',
          cell: 'E2',
          description: 'E2 kod → "ALI-ali.kaya"',
          expectedValue: 'ALI-ali.kaya',
          caseSensitive: true,
          requiredFunctions: ['UPPER', 'LEFT'],
          requiredPatterns: [{ pattern: 'CONCATENATE|&', message: 'Birleştirme için CONCATENATE veya & kullanmalısın.' }],
        },
        { id: 'm4-6-f2', cell: 'F2', description: 'F2 uzunluk LEN(C2) → 8', expectedValue: 8, requiredFunctions: ['LEN'] },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'İç içe fonksiyonlar içeriden dışarıya çalışır: önce `TRIM(A2)`, sonra dışına `PROPER(...)` yaz. Kod için `UPPER(LEFT(C2, 3))` ile `"-"` ve `D2`’yi birleştir.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'C2: `=PROPER(TRIM(A2))`\nD2: `=LEFT(B2; FIND("@"; B2)-1)`\nE2: `=UPPER(LEFT(C2; 3)) & "-" & D2`\nF2: `=LEN(C2)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'C2: =PROPER(TRIM(A2))\nC3: =PROPER(TRIM(A3))\nD2: =LEFT(B2; FIND("@"; B2)-1)\nD3: =LEFT(B3; FIND("@"; B3)-1)\nE2: =UPPER(LEFT(C2; 3)) & "-" & D2\nF2: =LEN(C2)',
        },
      ],
      sampleSolutions: {
        C2: '=PROPER(TRIM(A2))',
        C3: '=PROPER(TRIM(A3))',
        D2: '=LEFT(B2; FIND("@"; B2)-1)',
        D3: '=LEFT(B3; FIND("@"; B3)-1)',
        E2: '=UPPER(LEFT(C2; 3)) & "-" & D2',
        F2: '=LEN(C2)',
      },
      alternativeSolutions: [
        {
          C2: '=PROPER(TRIM(A2))',
          C3: '=PROPER(TRIM(A3))',
          D2: '=LEFT(B2; SEARCH("@"; B2)-1)',
          D3: '=LEFT(B3; SEARCH("@"; B3)-1)',
          E2: '=CONCATENATE(UPPER(LEFT(C2; 3)); "-"; D2)',
          F2: '=LEN(C2)',
        },
      ],
    },
  ],
};

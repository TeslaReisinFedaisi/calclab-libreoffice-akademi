import type { CurriculumModule } from '../../types/lesson';

export const module2: CurriculumModule = {
  id: 'module-2',
  order: 2,
  title: 'Mantıksal Fonksiyonlar ve Karar Verme',
  description:
    'Tablolarının otomatik karar vermesini sağla: IF, AND, OR, iç içe IF, IFS ve hataları güvenle yönetmek için IFERROR kullan.',
  difficulty: 'Başlangıç',
  lessons: [
    {
      id: 'm2-1-if',
      moduleId: 'module-2',
      order: 1,
      title: 'IF ile Temel Koşul (Geçti / Kaldı)',
      difficulty: 'Başlangıç',
      functions: ['IF'],
      conceptSummary:
        '`IF` fonksiyonu bir koşulu test eder; koşul doğruysa ilk sonucu, yanlışsa ikinci sonucu döndürür. Sınıflandırma, onay kontrolü ve durum etiketlemede her gün kullanılır.',
      syntax: {
        english: '=IF(logical_test; value_if_true; value_if_false)',
        turkish: '=EĞER(koşul; doğruysa_değer; yanlışsa_değer)',
        note: 'Metin sonuçlarını mutlaka çift tırnak ("") içine al.',
      },
      example: {
        formula: '=IF(B2>=60; "Geçti"; "Kaldı")',
        explanation: 'B2’deki not 60 veya daha yüksekse "Geçti", değilse "Kaldı" döndürür.',
        output: 'Geçti',
      },
      task:
        'Geçme notu 60 ve üzeridir (60 dahil). C2:C6 hücrelerine `IF` fonksiyonunu kullanarak öğrencilerin "Geçti" veya "Kaldı" durumunu yazdır.',
      initialGrid: [
        ['Öğrenci', 'Not', 'Durum'],
        ['Ayşe', 75, null],
        ['Mehmet', 45, null],
        ['Zeynep', 60, null],
        ['Can', 59, null],
        ['Elif', 92, null],
      ],
      lockedCells: [
        'A1', 'B1', 'C1',
        'A2', 'B2',
        'A3', 'B3',
        'A4', 'B4',
        'A5', 'B5',
        'A6', 'B6',
      ],
      targetCells: ['C2', 'C3', 'C4', 'C5', 'C6'],
      tests: [
        {
          id: 'm2-1-c2',
          cell: 'C2',
          description: 'Ayşe (75) → Geçti',
          expectedValue: 'Geçti',
          requiredFunctions: ['IF'],
          requiredPatterns: [{ pattern: '\\$?B\\$?2', message: 'B2 hücresine başvurmalısın.' }],
        },
        {
          id: 'm2-1-c3',
          cell: 'C3',
          description: 'Mehmet (45) → Kaldı',
          expectedValue: 'Kaldı',
          requiredFunctions: ['IF'],
          requiredPatterns: [{ pattern: '\\$?B\\$?3', message: 'B3 hücresine başvurmalısın.' }],
        },
        {
          id: 'm2-1-c4',
          cell: 'C4',
          description: 'Zeynep (60 - sınır değer) → Geçti',
          expectedValue: 'Geçti',
          requiredFunctions: ['IF'],
          requiredPatterns: [{ pattern: '\\$?B\\$?4', message: 'B4 hücresine başvurmalısın.' }],
        },
        {
          id: 'm2-1-c5',
          cell: 'C5',
          description: 'Can (59) → Kaldı',
          expectedValue: 'Kaldı',
          requiredFunctions: ['IF'],
          requiredPatterns: [{ pattern: '\\$?B\\$?5', message: 'B5 hücresine başvurmalısın.' }],
        },
        {
          id: 'm2-1-c6',
          cell: 'C6',
          description: 'Elif (92) → Geçti',
          expectedValue: 'Geçti',
          requiredFunctions: ['IF'],
          requiredPatterns: [{ pattern: '\\$?B\\$?6', message: 'B6 hücresine başvurmalısın.' }],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: '60 notu da geçer sayıldığı için `>` yerine büyük eşit (`>=`) operatörünü kullanmalısın.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: '`=IF(B2>=60; "Geçti"; "Kaldı")` yapısını her öğrenci satırı için uygula.',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'C2: =IF(B2>=60; "Geçti"; "Kaldı")\nC3: =IF(B3>=60; "Geçti"; "Kaldı")\nC4: =IF(B4>=60; "Geçti"; "Kaldı")\nC5: =IF(B5>=60; "Geçti"; "Kaldı")\nC6: =IF(B6>=60; "Geçti"; "Kaldı")',
        },
      ],
      sampleSolutions: {
        C2: '=IF(B2>=60; "Geçti"; "Kaldı")',
        C3: '=IF(B3>=60; "Geçti"; "Kaldı")',
        C4: '=IF(B4>=60; "Geçti"; "Kaldı")',
        C5: '=IF(B5>=60; "Geçti"; "Kaldı")',
        C6: '=IF(B6>=60; "Geçti"; "Kaldı")',
      },
    },
    {
      id: 'm2-2-and-or',
      moduleId: 'module-2',
      order: 2,
      title: 'AND ve OR ile Çoklu Koşul',
      difficulty: 'Başlangıç',
      functions: ['IF', 'AND', 'OR'],
      conceptSummary:
        'Gerçek kararlar genelde birden fazla şarta bağlıdır. `AND` tüm şartların aynı anda doğru olmasını ister; `OR` ise en az bir şartın doğru olmasını yeterli görür.',
      syntax: {
        english: '=IF(AND(cond1; cond2); "Evet"; "Hayır")   |   =IF(OR(cond1; cond2); "Evet"; "Hayır")',
        turkish: '=EĞER(VE(koşul1; koşul2); "Evet"; "Hayır")   |   =EĞER(YADA(koşul1; koşul2); "Evet"; "Hayır")',
      },
      example: {
        formula: '=IF(AND(B2>=70; C2>=80); "Uygun"; "Değil")',
        explanation: 'Hem sınav puanı 70+ hem devam oranı 80+ ise "Uygun" döner.',
        output: 'Uygun',
      },
      task:
        'Aday değerlendirme tablosunda:\n- **Sertifika (`D2:D4`):** Hem Puan >= 70 **VE** Devam >= 80 ise `"Uygun"`, değilse `"Değil"` (`IF` + `AND`).\n- **Telafi (`E2:E4`):** Puan < 70 **VEYA** Devam < 80 ise `"Gerekli"`, değilse `"Gerekmez"` (`IF` + `OR`).',
      initialGrid: [
        ['Aday', 'Puan', 'Devam (%)', 'Sertifika', 'Telafi'],
        ['Ece', 82, 90, null, null],
        ['Kaan', 75, 65, null, null],
        ['Nil', 60, 85, null, null],
      ],
      lockedCells: [
        'A1', 'B1', 'C1', 'D1', 'E1',
        'A2', 'B2', 'C2',
        'A3', 'B3', 'C3',
        'A4', 'B4', 'C4',
      ],
      targetCells: ['D2', 'D3', 'D4', 'E2', 'E3', 'E4'],
      tests: [
        {
          id: 'm2-2-d2',
          cell: 'D2',
          description: 'Ece (82, 90) sertifika: Uygun',
          expectedValue: 'Uygun',
          requiredFunctions: ['IF', 'AND'],
        },
        {
          id: 'm2-2-d3',
          cell: 'D3',
          description: 'Kaan (75, 65) sertifika: Değil',
          expectedValue: 'Değil',
          requiredFunctions: ['IF', 'AND'],
        },
        {
          id: 'm2-2-d4',
          cell: 'D4',
          description: 'Nil (60, 85) sertifika: Değil',
          expectedValue: 'Değil',
          requiredFunctions: ['IF', 'AND'],
        },
        {
          id: 'm2-2-e2',
          cell: 'E2',
          description: 'Ece telafi: Gerekmez',
          expectedValue: 'Gerekmez',
          requiredFunctions: ['IF', 'OR'],
        },
        {
          id: 'm2-2-e3',
          cell: 'E3',
          description: 'Kaan telafi: Gerekli',
          expectedValue: 'Gerekli',
          requiredFunctions: ['IF', 'OR'],
        },
        {
          id: 'm2-2-e4',
          cell: 'E4',
          description: 'Nil telafi: Gerekli',
          expectedValue: 'Gerekli',
          requiredFunctions: ['IF', 'OR'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'D sütununda iki koşulun ikisi de sağlanmalı (`AND`), E sütununda ise herhangi biri düşükse telafi gerekir (`OR`).',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'D2: `=IF(AND(B2>=70; C2>=80); "Uygun"; "Değil")`\nE2: `=IF(OR(B2<70; C2<80); "Gerekli"; "Gerekmez")`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'D2: =IF(AND(B2>=70; C2>=80); "Uygun"; "Değil")\nD3: =IF(AND(B3>=70; C3>=80); "Uygun"; "Değil")\nD4: =IF(AND(B4>=70; C4>=80); "Uygun"; "Değil")\nE2: =IF(OR(B2<70; C2<80); "Gerekli"; "Gerekmez")\nE3: =IF(OR(B3<70; C3<80); "Gerekli"; "Gerekmez")\nE4: =IF(OR(B4<70; C4<80); "Gerekli"; "Gerekmez")',
        },
      ],
      sampleSolutions: {
        D2: '=IF(AND(B2>=70; C2>=80); "Uygun"; "Değil")',
        D3: '=IF(AND(B3>=70; C3>=80); "Uygun"; "Değil")',
        D4: '=IF(AND(B4>=70; C4>=80); "Uygun"; "Değil")',
        E2: '=IF(OR(B2<70; C2<80); "Gerekli"; "Gerekmez")',
        E3: '=IF(OR(B3<70; C3<80); "Gerekli"; "Gerekmez")',
        E4: '=IF(OR(B4<70; C4<80); "Gerekli"; "Gerekmez")',
      },
    },
    {
      id: 'm2-3-nested-if',
      moduleId: 'module-2',
      order: 3,
      title: 'İç İçe IF ile Harf Notu',
      difficulty: 'Başlangıç',
      functions: ['IF'],
      conceptSummary:
        'İkiden fazla olasılık olduğunda bir `IF` fonksiyonunun yanlış kısmına ikinci bir `IF` yerleştirebiliriz. Koşullar her zaman en yüksek (veya en düşük) sınırdan sırayla kontrol edilmelidir.',
      syntax: {
        english: '=IF(B2>=85; "A"; IF(B2>=70; "B"; "C"))',
        turkish: '=EĞER(B2>=85; "A"; EĞER(B2>=70; "B"; "C"))',
        note: 'Açılan her parantezi sonunda kapatmayı unutma.',
      },
      example: {
        formula: '=IF(B2>=85; "A"; IF(B2>=70; "B"; "C"))',
        explanation: '85 ve üzeri "A", 70-84 arası "B", diğerleri "C" döndürür.',
        output: 'A',
      },
      task:
        'C2:C5 hücrelerine **iç içe `IF`** kullanarak harf notu ver:\n- 85 ve üzeri → `"A"`\n- 70 ve üzeri → `"B"`\n- 70 altı → `"C"`',
      initialGrid: [
        ['Öğrenci', 'Puan', 'Harf'],
        ['Arda', 92, null],
        ['Buse', 74, null],
        ['Cihan', 69, null],
        ['Dilan', 85, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'A2', 'B2', 'A3', 'B3', 'A4', 'B4', 'A5', 'B5'],
      targetCells: ['C2', 'C3', 'C4', 'C5'],
      tests: [
        {
          id: 'm2-3-c2',
          cell: 'C2',
          description: 'Arda (92) → A',
          expectedValue: 'A',
          requiredFunctions: ['IF'],
          requiredPatterns: [{ pattern: 'IF\\s*\\(.*IF\\s*\\(', message: 'İç içe IF (iki tane IF) kullanmalısın.' }],
        },
        {
          id: 'm2-3-c3',
          cell: 'C3',
          description: 'Buse (74) → B',
          expectedValue: 'B',
          requiredFunctions: ['IF'],
          requiredPatterns: [{ pattern: 'IF\\s*\\(.*IF\\s*\\(', message: 'İç içe IF (iki tane IF) kullanmalısın.' }],
        },
        {
          id: 'm2-3-c4',
          cell: 'C4',
          description: 'Cihan (69) → C',
          expectedValue: 'C',
          requiredFunctions: ['IF'],
          requiredPatterns: [{ pattern: 'IF\\s*\\(.*IF\\s*\\(', message: 'İç içe IF (iki tane IF) kullanmalısın.' }],
        },
        {
          id: 'm2-3-c5',
          cell: 'C5',
          description: 'Dilan (85 - sınır değer) → A',
          expectedValue: 'A',
          requiredFunctions: ['IF'],
          requiredPatterns: [{ pattern: 'IF\\s*\\(.*IF\\s*\\(', message: 'İç içe IF (iki tane IF) kullanmalısın.' }],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Önce en yüksek eşiği (`>=85`) kontrol et. Değilse ikinci `IF` içinde `>=70` kontrolü yap; o da yanlışsa `"C"` döndür.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: '`=IF(B2>=85; "A"; IF(B2>=70; "B"; "C"))`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'C2: =IF(B2>=85; "A"; IF(B2>=70; "B"; "C"))\nC3: =IF(B3>=85; "A"; IF(B3>=70; "B"; "C"))\nC4: =IF(B4>=85; "A"; IF(B4>=70; "B"; "C"))\nC5: =IF(B5>=85; "A"; IF(B5>=70; "B"; "C"))',
        },
      ],
      sampleSolutions: {
        C2: '=IF(B2>=85; "A"; IF(B2>=70; "B"; "C"))',
        C3: '=IF(B3>=85; "A"; IF(B3>=70; "B"; "C"))',
        C4: '=IF(B4>=85; "A"; IF(B4>=70; "B"; "C"))',
        C5: '=IF(B5>=85; "A"; IF(B5>=70; "B"; "C"))',
      },
    },
    {
      id: 'm2-4-ifs',
      moduleId: 'module-2',
      order: 4,
      title: 'IFS ile Temiz Çoklu Koşul',
      difficulty: 'Orta',
      functions: ['IFS'],
      conceptSummary:
        'Çok sayıda iç içe `IF` yazmak parantez karmaşası yaratır. `IFS` tüm koşul-sonuç çiftlerini düz ve okunaklı biçimde sırayla değerlendirir; son koşula `TRUE` yazarak varsayılan sonucu tanımlayabilirsin.',
      syntax: {
        english: '=IFS(cond1; val1; cond2; val2; TRUE; default_val)',
        turkish: '=ÇOKEĞER(koşul1; değer1; koşul2; değer2; DOĞRU; varsayılan)',
      },
      example: {
        formula: '=IFS(B2>=100000; "Altın"; B2>=50000; "Gümüş"; TRUE; "Bronz")',
        explanation: 'İlk sağlanan koşulun değerini döndürür.',
        output: 'Altın',
      },
      task:
        'Satış temsilcilerinin yıllık cirosuna göre C2:C5 hücrelerine `IFS` ile prim kademesi ata:\n- 100000 ve üzeri → `"Altın"`\n- 50000 ve üzeri → `"Gümüş"`\n- Diğer tüm durumlar (`TRUE`) → `"Bronz"`',
      initialGrid: [
        ['Temsilci', 'Yıllık Ciro', 'Kademe'],
        ['Selim', 120000, null],
        ['Aylin', 65000, null],
        ['Tarik', 32000, null],
        ['Gamze', 50000, null],
      ],
      cellFormats: {
        'B2:B5': 'currency',
      },
      lockedCells: ['A1', 'B1', 'C1', 'A2', 'B2', 'A3', 'B3', 'A4', 'B4', 'A5', 'B5'],
      targetCells: ['C2', 'C3', 'C4', 'C5'],
      tests: [
        {
          id: 'm2-4-c2',
          cell: 'C2',
          description: 'Selim (120000) → Altın',
          expectedValue: 'Altın',
          requiredFunctions: ['IFS'],
        },
        {
          id: 'm2-4-c3',
          cell: 'C3',
          description: 'Aylin (65000) → Gümüş',
          expectedValue: 'Gümüş',
          requiredFunctions: ['IFS'],
        },
        {
          id: 'm2-4-c4',
          cell: 'C4',
          description: 'Tarik (32000) → Bronz',
          expectedValue: 'Bronz',
          requiredFunctions: ['IFS'],
        },
        {
          id: 'm2-4-c5',
          cell: 'C5',
          description: 'Gamze (50000 - sınır değer) → Gümüş',
          expectedValue: 'Gümüş',
          requiredFunctions: ['IFS'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Koşul ve sonuçları sırayla yaz: önce `>=100000`, sonra `>=50000`, en son varsayılan için `TRUE`.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: '`=IFS(B2>=100000; "Altın"; B2>=50000; "Gümüş"; TRUE; "Bronz")`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'C2: =IFS(B2>=100000; "Altın"; B2>=50000; "Gümüş"; TRUE; "Bronz")\nC3: =IFS(B3>=100000; "Altın"; B3>=50000; "Gümüş"; TRUE; "Bronz")\nC4: =IFS(B4>=100000; "Altın"; B4>=50000; "Gümüş"; TRUE; "Bronz")\nC5: =IFS(B5>=100000; "Altın"; B5>=50000; "Gümüş"; TRUE; "Bronz")',
        },
      ],
      sampleSolutions: {
        C2: '=IFS(B2>=100000; "Altın"; B2>=50000; "Gümüş"; TRUE; "Bronz")',
        C3: '=IFS(B3>=100000; "Altın"; B3>=50000; "Gümüş"; TRUE; "Bronz")',
        C4: '=IFS(B4>=100000; "Altın"; B4>=50000; "Gümüş"; TRUE; "Bronz")',
        C5: '=IFS(B5>=100000; "Altın"; B5>=50000; "Gümüş"; TRUE; "Bronz")',
      },
    },
    {
      id: 'm2-5-iferror',
      moduleId: 'module-2',
      order: 5,
      title: 'IFERROR ile Hata Yönetimi',
      difficulty: 'Orta',
      functions: ['IFERROR', 'VLOOKUP'],
      conceptSummary:
        'Profesyonel raporlarda `#DIV/0!` veya `#N/A` gibi çirkin hata kodları gösterilmez. `IFERROR`, formül hata verirse temiz bir alternatif değer (örneğin `0` veya `"Bulunamadı"`) döndürür.',
      syntax: {
        english: '=IFERROR(value; value_if_error)',
        turkish: '=EĞERHATA(değer; hata_varsa_değer)',
      },
      example: {
        formula: '=IFERROR(B2/C2; 0)',
        explanation: 'Bölme işlemi #DIV/0! verirse hata yerine 0 döndürür.',
        output: '0',
      },
      task:
        '1. D2 ve D3 hücrelerinde Birim Gelir (`B2/C2`, `B3/C3`) hesapla; sıfıra bölünme hatasını `IFERROR` ile `0` yap.\n2. G2 hücresinde `F2` ürün kodunu `F5:G6` listesinde `VLOOKUP` ile ara; bulunamazsa `IFERROR` ile `"Bulunamadı"` döndür.',
      initialGrid: [
        ['Ay', 'Gelir', 'Adet', 'Birim Gelir', null, 'Aranan Kod', 'Sonuç'],
        ['Ocak', 5000, 10, null, null, 'P-999', null],
        ['Şubat', 4000, 0, null, null, null, null],
        [null, null, null, null, null, null, null],
        [null, null, null, null, null, 'Kod', 'Ürün'],
        [null, null, null, null, null, 'P-101', 'Mouse'],
        [null, null, null, null, null, 'P-102', 'Klavye'],
      ],
      lockedCells: [
        'A1', 'B1', 'C1', 'D1', 'F1', 'G1',
        'A2', 'B2', 'C2', 'F2',
        'A3', 'B3', 'C3',
        'F5', 'G5', 'F6', 'G6', 'F7', 'G7',
      ],
      targetCells: ['D2', 'D3', 'G2'],
      tests: [
        {
          id: 'm2-5-d2',
          cell: 'D2',
          description: 'Ocak birim gelir (IFERROR ile B2/C2) → 500',
          expectedValue: 500,
          requiredFunctions: ['IFERROR'],
        },
        {
          id: 'm2-5-d3',
          cell: 'D3',
          description: 'Şubat birim gelir sıfıra bölme → 0',
          expectedValue: 0,
          requiredFunctions: ['IFERROR'],
        },
        {
          id: 'm2-5-g2',
          cell: 'G2',
          description: 'Bulunamayan P-999 için → Bulunamadı',
          expectedValue: 'Bulunamadı',
          requiredFunctions: ['IFERROR', 'VLOOKUP'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Normal formülünü (`B2/C2` veya `VLOOKUP(...)`) `IFERROR(...; yedek_değer)` içine sar.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'D2: `=IFERROR(B2/C2; 0)`\nG2: `=IFERROR(VLOOKUP(F2; F6:G7; 2; FALSE); "Bulunamadı")`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'D2: =IFERROR(B2/C2; 0)\nD3: =IFERROR(B3/C3; 0)\nG2: =IFERROR(VLOOKUP(F2; F6:G7; 2; FALSE); "Bulunamadı")',
        },
      ],
      sampleSolutions: {
        D2: '=IFERROR(B2/C2; 0)',
        D3: '=IFERROR(B3/C3; 0)',
        G2: '=IFERROR(VLOOKUP(F2; F6:G7; 2; FALSE); "Bulunamadı")',
      },
    },
    {
      id: 'm2-6-modul-sinavi',
      moduleId: 'module-2',
      order: 6,
      title: 'Modül 2 Geçiş Görevi: Performans ve Prim Değerlendirme',
      difficulty: 'Orta',
      isModuleExam: true,
      functions: ['IFS', 'IF', 'AND', 'OR', 'IFERROR'],
      conceptSummary:
        '**Modül 3’ün kilidini açmak için** bu modüldeki tüm mantıksal araçları (`IFS`, `IF+AND`, `IF+OR` ve `IFERROR`) tek bir çalışan performans raporunda uygula.',
      syntax: {
        english: '=IFS(...)  |  =IF(AND(...))  |  =IF(OR(...))  |  =IFERROR(...; 0)',
        turkish: 'ÇOKEĞER  |  EĞER(VE(...))  |  EĞER(YADA(...))  |  EĞERHATA',
        note: 'Bu görevi geçtiğinde Modül 3 açılır.',
      },
      example: {
        formula: '=IFERROR(B2/D2; 0)',
        explanation: 'Adet 0 olduğunda #DIV/0! yerine güvenli biçimde 0 döndürür.',
        output: '0',
      },
      task:
        '1. **E2:E4 (Kademe):** `IFS` ile satış >= 80000 → `"A"`, >= 50000 → `"B"`, diğerleri → `"C"`.\n2. **F2:F4 (Bonus):** `IF`+`AND` ile Satış >= Hedef **VE** Adet >= 20 ise `"Evet"`, değilse `"Hayır"`.\n3. **G2:G4 (Birim Ciro):** `IFERROR` ile `B/D` (hata varsa `0`).\n4. **B6 (Can Uyarısı):** `IF`+`OR` ile `B4<C4` **VEYA** `D4=0` ise `"İncele"`, değilse `"Normal"`.',
      initialGrid: [
        ['Temsilci', 'Satış', 'Hedef', 'Adet', 'Kademe', 'Bonus', 'Birim Ciro'],
        ['Ayşe', 90000, 80000, 30, null, null, null],
        ['Bora', 60000, 70000, 20, null, null, null],
        ['Can', 30000, 50000, 0, null, null, null],
        [null, null, null, null, null, null, null],
        ['Can Durum', null, null, null, null, null, null],
      ],
      cellFormats: {
        'B2:C4': 'currency',
        'G2:G4': 'currency',
      },
      lockedCells: [
        'A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'G1',
        'A2', 'B2', 'C2', 'D2',
        'A3', 'B3', 'C3', 'D3',
        'A4', 'B4', 'C4', 'D4',
        'A6',
      ],
      targetCells: ['E2', 'E3', 'E4', 'F2', 'F3', 'F4', 'G2', 'G3', 'G4', 'B6'],
      tests: [
        { id: 'm2-6-e2', cell: 'E2', description: 'Ayşe kademe (IFS) → A', expectedValue: 'A', requiredFunctions: ['IFS'] },
        { id: 'm2-6-e3', cell: 'E3', description: 'Bora kademe (IFS) → B', expectedValue: 'B', requiredFunctions: ['IFS'] },
        { id: 'm2-6-e4', cell: 'E4', description: 'Can kademe (IFS) → C', expectedValue: 'C', requiredFunctions: ['IFS'] },
        { id: 'm2-6-f2', cell: 'F2', description: 'Ayşe bonus (IF+AND) → Evet', expectedValue: 'Evet', requiredFunctions: ['IF', 'AND'] },
        { id: 'm2-6-f3', cell: 'F3', description: 'Bora bonus (IF+AND) → Hayır', expectedValue: 'Hayır', requiredFunctions: ['IF', 'AND'] },
        { id: 'm2-6-f4', cell: 'F4', description: 'Can bonus (IF+AND) → Hayır', expectedValue: 'Hayır', requiredFunctions: ['IF', 'AND'] },
        { id: 'm2-6-g2', cell: 'G2', description: 'Ayşe birim ciro (IFERROR) → 3000', expectedValue: 3000, requiredFunctions: ['IFERROR'] },
        { id: 'm2-6-g3', cell: 'G3', description: 'Bora birim ciro (IFERROR) → 3000', expectedValue: 3000, requiredFunctions: ['IFERROR'] },
        { id: 'm2-6-g4', cell: 'G4', description: 'Can sıfıra bölme (IFERROR) → 0', expectedValue: 0, requiredFunctions: ['IFERROR'] },
        { id: 'm2-6-b6', cell: 'B6', description: 'Can uyarı durumu (IF+OR) → İncele', expectedValue: 'İncele', requiredFunctions: ['IF', 'OR'] },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'E2, F2, G2 hücrelerine formülleri yazıp yeşil tutamaçla 4. satıra kadar sürükleyebilirsin. B6 için `IF(OR(B4<C4; D4=0); ...)` kullan.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content:
            'E2: `=IFS(B2>=80000; "A"; B2>=50000; "B"; TRUE; "C")`\nF2: `=IF(AND(B2>=C2; D2>=20); "Evet"; "Hayır")`\nG2: `=IFERROR(B2/D2; 0)`\nB6: `=IF(OR(B4<C4; D4=0); "İncele"; "Normal")`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content:
            'E2:E4 → =IFS(B2>=80000; "A"; B2>=50000; "B"; TRUE; "C")\nF2:F4 → =IF(AND(B2>=C2; D2>=20); "Evet"; "Hayır")\nG2:G4 → =IFERROR(B2/D2; 0)\nB6 → =IF(OR(B4<C4; D4=0); "İncele"; "Normal")',
        },
      ],
      sampleSolutions: {
        E2: '=IFS(B2>=80000; "A"; B2>=50000; "B"; TRUE; "C")',
        E3: '=IFS(B3>=80000; "A"; B3>=50000; "B"; TRUE; "C")',
        E4: '=IFS(B4>=80000; "A"; B4>=50000; "B"; TRUE; "C")',
        F2: '=IF(AND(B2>=C2; D2>=20); "Evet"; "Hayır")',
        F3: '=IF(AND(B3>=C3; D3>=20); "Evet"; "Hayır")',
        F4: '=IF(AND(B4>=C4; D4>=20); "Evet"; "Hayır")',
        G2: '=IFERROR(B2/D2; 0)',
        G3: '=IFERROR(B3/D3; 0)',
        G4: '=IFERROR(B4/D4; 0)',
        B6: '=IF(OR(B4<C4; D4=0); "İncele"; "Normal")',
      },
    },
  ],
};

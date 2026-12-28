import type { CurriculumModule } from '../../types/lesson';

export const module5: CurriculumModule = {
  id: 'module-5',
  order: 5,
  title: 'Tarih Hesaplamaları',
  description:
    'Tarihlerden yıl/ay/gün ayır, DATE ile tarih oluştur, EOMONTH ile ay sonu vade hesapla ve NETWORKDAYS ile iş günlerini bul.',
  difficulty: 'Orta',
  lessons: [
    {
      id: 'm5-1-year-month-day',
      moduleId: 'module-5',
      order: 1,
      title: 'YEAR, MONTH ve DAY ile Tarih Ayırma',
      difficulty: 'Orta',
      functions: ['YEAR', 'MONTH', 'DAY'],
      conceptSummary:
        'Aylık veya yıllık rapor kırılımları için tarih sütunundan yıl, ay ve gün sayılarını ayrı sütunlara çıkarmak çok yaygın bir ihtiyaçtır.',
      syntax: {
        english: '=YEAR(date)   |   =MONTH(date)   |   =DAY(date)',
        turkish: '=YIL(tarih)   |   =AY(tarih)   |   =GÜN(tarih)',
      },
      example: {
        formula: '=MONTH("2026-03-15")',
        explanation: 'Tarihin ay bileşenini sayı olarak döndürür.',
        output: '3',
      },
      task:
        'A2 hücresinde `2026-03-15` tarihi bulunuyor:\n1. B2 hücresine yılı (`YEAR`).\n2. C2 hücresine ayı (`MONTH`).\n3. D2 hücresine günü (`DAY`) çıkar.',
      initialGrid: [
        ['Tarih', 'Yıl', 'Ay', 'Gün'],
        ['2026-03-15', null, null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'A2'],
      targetCells: ['B2', 'C2', 'D2'],
      tests: [
        {
          id: 'm5-1-b2',
          cell: 'B2',
          description: 'Yıl YEAR(A2) → 2026',
          expectedValue: 2026,
          requiredFunctions: ['YEAR'],
        },
        {
          id: 'm5-1-c2',
          cell: 'C2',
          description: 'Ay MONTH(A2) → 3',
          expectedValue: 3,
          requiredFunctions: ['MONTH'],
        },
        {
          id: 'm5-1-d2',
          cell: 'D2',
          description: 'Gün DAY(A2) → 15',
          expectedValue: 15,
          requiredFunctions: ['DAY'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Üç fonksiyon da tek argüman olarak tarih hücresi `A2`’yi alır.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'B2: `=YEAR(A2)` • C2: `=MONTH(A2)` • D2: `=DAY(A2)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'B2: =YEAR(A2)\nC2: =MONTH(A2)\nD2: =DAY(A2)',
        },
      ],
      sampleSolutions: {
        B2: '=YEAR(A2)',
        C2: '=MONTH(A2)',
        D2: '=DAY(A2)',
      },
    },
    {
      id: 'm5-2-date-diff',
      moduleId: 'module-5',
      order: 2,
      title: 'DATE Oluşturma ve Gün Farkı',
      difficulty: 'Orta',
      functions: ['DATE'],
      conceptSummary:
        'Ayrı sütunlarda tutulan yıl, ay ve gün sayılarını `DATE` ile gerçek bir tarih değerine birleştiririz. Calc tarihleri sayısal olarak sakladığı için iki tarihi birbirinden çıkarmak doğrudan **gün farkını** verir.',
      syntax: {
        english: '=DATE(year; month; day)   |   =BitişTarihi - BaşlangıçTarihi',
        turkish: '=TARİH(yıl; ay; gün)   |   =Bitiş - Başlangıç',
      },
      example: {
        formula: '=DATE(2026; 3; 15)',
        explanation: 'Verilen yıl, ay ve gün sayılarından gerçek bir tarih üretir.',
        output: '2026-03-15',
      },
      task:
        '1. D2 hücresinde `A2, B2, C2` değerlerini `DATE` ile birleştirip Başlangıç tarihini (`2026-03-01`) oluştur.\n2. D3 hücresinde `A3, B3, C3` değerlerini `DATE` ile birleştirip Bitiş tarihini (`2026-03-21`) oluştur.\n3. E3 hücresinde iki tarih arasındaki gün farkını (`=D3-D2`) hesapla.',
      initialGrid: [
        ['Yıl', 'Ay', 'Gün', 'Tarih', 'Gün Farkı'],
        [2026, 3, 1, null, null],
        [2026, 3, 21, null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'E1', 'A2', 'B2', 'C2', 'A3', 'B3', 'C3', 'E2'],
      targetCells: ['D2', 'D3', 'E3'],
      tests: [
        {
          id: 'm5-2-d2',
          cell: 'D2',
          description: 'Başlangıç tarihi DATE ile → 2026-03-01',
          expectedValue: '2026-03-01',
          requiredFunctions: ['DATE'],
        },
        {
          id: 'm5-2-d3',
          cell: 'D3',
          description: 'Bitiş tarihi DATE ile → 2026-03-21',
          expectedValue: '2026-03-21',
          requiredFunctions: ['DATE'],
        },
        {
          id: 'm5-2-e3',
          cell: 'E3',
          description: 'İki tarih arası gün farkı (D3-D2) → 20',
          expectedValue: 20,
          requiredPatterns: [
            { pattern: '\\$?D\\$?3', message: 'Bitiş tarihi olan D3 hücresini kullanmalısın.' },
            { pattern: '\\$?D\\$?2', message: 'Başlangıç tarihi olan D2 hücresini kullanmalısın.' },
          ],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Önce D2 ve D3 hücrelerinde tarihleri `DATE(yıl, ay, gün)` ile oluştur; ardından E3’te `D3-D2` çıkar.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'D2: `=DATE(A2; B2; C2)` • D3: `=DATE(A3; B3; C3)` • E3: `=D3-D2`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'D2: =DATE(A2; B2; C2)\nD3: =DATE(A3; B3; C3)\nE3: =D3-D2',
        },
      ],
      sampleSolutions: {
        D2: '=DATE(A2; B2; C2)',
        D3: '=DATE(A3; B3; C3)',
        E3: '=D3-D2',
      },
    },
    {
      id: 'm5-3-eomonth',
      moduleId: 'module-5',
      order: 3,
      title: 'EOMONTH ile Ay Sonu ve Vade Tarihi',
      difficulty: 'Orta',
      functions: ['EOMONTH'],
      conceptSummary:
        'Ayların 28, 30 veya 31 çekmesi fatura ve ödeme vadelerinde elle hesaplama yapmayı zorlaştırır. `EOMONTH`, verilen tarihten `n` ay sonraki ayın **son gününü** hatasız bulur.',
      syntax: {
        english: '=EOMONTH(start_date; months)',
        turkish: '=SERİAY(başlangıç_tarihi; ay_sayısı)',
        note: '0 = aynı ayın son günü, 1 = gelecek ayın son günü.',
      },
      example: {
        formula: '=EOMONTH("2026-02-10"; 0)',
        explanation: 'Şubat 2026’nın son gününü döndürür.',
        output: '2026-02-28',
      },
      task:
        'A2 hücresinde fatura tarihi `2026-03-15` yer alıyor:\n1. B2 hücresine **aynı ayın son gününü** (`months = 0`) `EOMONTH` ile hesapla.\n2. C2 hücresine **bir sonraki ayın son gününü** (`months = 1`) `EOMONTH` ile hesapla.',
      initialGrid: [
        ['Fatura Tarihi', 'Ay Sonu', 'Sonraki Ay Sonu'],
        ['2026-03-15', null, null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'A2'],
      targetCells: ['B2', 'C2'],
      tests: [
        {
          id: 'm5-3-b2',
          cell: 'B2',
          description: 'Aynı ay sonu → 2026-03-31',
          expectedValue: '2026-03-31',
          requiredFunctions: ['EOMONTH'],
        },
        {
          id: 'm5-3-c2',
          cell: 'C2',
          description: 'Sonraki ay sonu → 2026-04-30',
          expectedValue: '2026-04-30',
          requiredFunctions: ['EOMONTH'],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'İkinci parametre `0` ise aynı ayın sonunu, `1` ise bir sonraki ayın sonunu döndürür.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'B2: `=EOMONTH(A2; 0)` • C2: `=EOMONTH(A2; 1)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'B2: =EOMONTH(A2; 0)\nC2: =EOMONTH(A2; 1)',
        },
      ],
      sampleSolutions: {
        B2: '=EOMONTH(A2; 0)',
        C2: '=EOMONTH(A2; 1)',
      },
    },
    {
      id: 'm5-4-networkdays',
      moduleId: 'module-5',
      order: 4,
      title: 'NETWORKDAYS ile İş Günü Hesaplama',
      difficulty: 'Orta',
      functions: ['NETWORKDAYS'],
      conceptSummary:
        'Proje planlamada ve izin/bordro hesabında hafta sonlarını hariç tutarak kaç **iş günü** olduğunu bilmemiz gerekir. `NETWORKDAYS`, Cumartesi-Pazar günlerini ve isteğe bağlı resmi tatil aralığını otomatik düşer.',
      syntax: {
        english: '=NETWORKDAYS(start_date; end_date; [holidays])',
        turkish: '=TAMİŞGÜNÜ(başlangıç; bitiş; [tatiller])',
      },
      example: {
        formula: '=NETWORKDAYS(A2; B2)',
        explanation: 'A2 ile B2 arasındaki hafta içi iş günlerini (dahil) sayar.',
        output: '10',
      },
      task:
        'Başlangıç `2026-04-20` (`A2`), bitiş `2026-05-01` (`B2`), resmi tatiller ise `E2:E3` (`2026-04-23` ve `2026-05-01`) hücrelerindedir:\n1. C2 hücresine tatiller hariç **standart iş gününü** hesapla.\n2. D2 hücresine **resmi tatilleri (`E2:E3`) düşerek** net iş gününü hesapla.',
      initialGrid: [
        ['Başlangıç', 'Bitiş', 'İş Günü', 'Tatil Düşülmüş', 'Resmi Tatiller'],
        ['2026-04-20', '2026-05-01', null, null, '2026-04-23'],
        [null, null, null, null, '2026-05-01'],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'E1', 'A2', 'B2', 'E2', 'E3'],
      targetCells: ['C2', 'D2'],
      tests: [
        {
          id: 'm5-4-c2',
          cell: 'C2',
          description: 'Standart iş günü sayısı → 10',
          expectedValue: 10,
          requiredFunctions: ['NETWORKDAYS'],
        },
        {
          id: 'm5-4-d2',
          cell: 'D2',
          description: 'Resmi tatiller düşülmüş net iş günü → 8',
          expectedValue: 8,
          requiredFunctions: ['NETWORKDAYS'],
          requiredRange: 'E2:E3',
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'C2’de sadece `A2, B2` ver. D2’de 3. argüman olarak resmi tatil listesi `E2:E3`’ü ekle.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'C2: `=NETWORKDAYS(A2; B2)` • D2: `=NETWORKDAYS(A2; B2; E2:E3)`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'C2: =NETWORKDAYS(A2; B2)\nD2: =NETWORKDAYS(A2; B2; E2:E3)',
        },
      ],
      sampleSolutions: {
        C2: '=NETWORKDAYS(A2; B2)',
        D2: '=NETWORKDAYS(A2; B2; E2:E3)',
      },
    },
    {
      id: 'm5-5-modul-sinavi',
      moduleId: 'module-5',
      order: 5,
      title: 'Modül 5 Geçiş Görevi: Proje Takvimi ve Vade Raporu',
      difficulty: 'Orta',
      isModuleExam: true,
      functions: ['DATE', 'EOMONTH', 'NETWORKDAYS', 'YEAR'],
      conceptSummary:
        '**Modül 6’nın kilidini açmak için** tarih oluşturma (`DATE`), ay sonu vade (`EOMONTH`), iş günü (`NETWORKDAYS`), yıl ayırma (`YEAR`) ve gün farkı hesabını birlikte kullan.',
      syntax: {
        english: '=DATE(A2;B2;C2) | =EOMONTH(D2;0) | =NETWORKDAYS(D2;F2) | =YEAR(D2)',
        turkish: 'TARİH | SERİAY | TAMİŞGÜNÜ | YIL',
      },
      example: {
        formula: '=NETWORKDAYS(D2; F2)',
        explanation: 'İki tarih arasındaki hafta içi iş günlerini sayar.',
        output: '10',
      },
      task:
        '1. **D2**: `A2, B2, C2`’den başlangıç tarihini `DATE` ile oluştur (`2026-03-02`).\n2. **E2**: Başlangıç tarihinin ay sonunu `EOMONTH` ile bul (`2026-03-31`).\n3. **G2**: Başlangıç (`D2`) ile Bitiş (`F2`) arası **iş günü** sayısını `NETWORKDAYS` ile bul (`10`).\n4. **E3**: Başlangıç tarihinin yılını `YEAR` ile al (`2026`).\n5. **G3**: İki tarih arası toplam **takvim günü farkını** (`=F2-D2`) hesapla (`11`).',
      initialGrid: [
        ['Yıl', 'Ay', 'Gün', 'Başlangıç', 'Ay Sonu / Yıl', 'Bitiş', 'Süre'],
        [2026, 3, 2, null, null, '2026-03-13', null],
        [null, null, null, 'Yıl Bilgisi', null, 'Gün Farkı', null],
      ],
      lockedCells: ['A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'G1', 'A2', 'B2', 'C2', 'F2', 'D3', 'F3'],
      targetCells: ['D2', 'E2', 'G2', 'E3', 'G3'],
      tests: [
        { id: 'm5-5-d2', cell: 'D2', description: 'Başlangıç DATE(A2,B2,C2) → 2026-03-02', expectedValue: '2026-03-02', requiredFunctions: ['DATE'] },
        { id: 'm5-5-e2', cell: 'E2', description: 'Ay sonu EOMONTH(D2,0) → 2026-03-31', expectedValue: '2026-03-31', requiredFunctions: ['EOMONTH'] },
        { id: 'm5-5-g2', cell: 'G2', description: 'İş günü NETWORKDAYS(D2,F2) → 10', expectedValue: 10, requiredFunctions: ['NETWORKDAYS'] },
        { id: 'm5-5-e3', cell: 'E3', description: 'Yıl YEAR(D2) → 2026', expectedValue: 2026, requiredFunctions: ['YEAR'] },
        {
          id: 'm5-5-g3',
          cell: 'G3',
          description: 'Takvim günü farkı (F2-D2) → 11',
          expectedValue: 11,
          requiredPatterns: [
            { pattern: '\\$?F\\$?2', message: 'F2 bitiş tarihine başvurmalısın.' },
            { pattern: '\\$?D\\$?2', message: 'D2 başlangıç tarihine başvurmalısın.' },
          ],
        },
      ],
      hints: [
        {
          level: 1,
          label: 'Mantıksal Yönlendirme',
          content: 'Önce `D2`’de tarihi oluştur; diğer tüm formüller `D2`’yi referans alacaktır.',
        },
        {
          level: 2,
          label: 'Fonksiyon Sözdizimi',
          content: 'D2: `=DATE(A2; B2; C2)` • E2: `=EOMONTH(D2; 0)` • G2: `=NETWORKDAYS(D2; F2)` • E3: `=YEAR(D2)` • G3: `=F2-D2`',
        },
        {
          level: 3,
          label: 'Tam Çözüm',
          content: 'D2: =DATE(A2; B2; C2)\nE2: =EOMONTH(D2; 0)\nG2: =NETWORKDAYS(D2; F2)\nE3: =YEAR(D2)\nG3: =F2-D2',
        },
      ],
      sampleSolutions: {
        D2: '=DATE(A2; B2; C2)',
        E2: '=EOMONTH(D2; 0)',
        G2: '=NETWORKDAYS(D2; F2)',
        E3: '=YEAR(D2)',
        G3: '=F2-D2',
      },
    },
  ],
};

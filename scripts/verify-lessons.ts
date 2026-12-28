import { ALL_LESSONS, CURRICULUM_MODULES } from '../src/data/curriculum';
import { parseA1 } from '../src/engine/cellAddress';
import { SpreadsheetEngine } from '../src/engine/spreadsheetEngine';
import { validateLesson } from '../src/engine/validator';

let failures = 0;

function assert(condition: boolean, message: string): void {
  if (!condition) {
    console.error(`  ✗ FAIL: ${message}`);
    failures++;
  }
}

console.log('CalcLab Müfredat Doğrulama Scripti (HyperFormula 3.5.0 — LibreOffice Calc ";" modu)');
console.log('========================================================\n');

assert(CURRICULUM_MODULES.length === 7, `Beklenen modül sayısı 7, bulunan: ${CURRICULUM_MODULES.length}`);
assert(ALL_LESSONS.length === 44, `Beklenen ders sayısı 44, bulunan: ${ALL_LESSONS.length}`);

for (const mod of CURRICULUM_MODULES) {
  console.log(`Modül ${mod.order}: ${mod.title} (${mod.lessons.length} ders)`);
  const lastLesson = mod.lessons[mod.lessons.length - 1];
  assert(
    Boolean(lastLesson?.isModuleExam),
    `[${mod.id}] son dersi bir Modül Geçiş Görevi (isModuleExam: true) olmalı`
  );

  for (const lesson of mod.lessons) {
    // 1. Metadata completeness
    assert(lesson.conceptSummary.trim().length > 10, `[${lesson.id}] conceptSummary eksik`);
    assert(lesson.syntax.english.trim().length > 0, `[${lesson.id}] syntax.english eksik`);
    if (lesson.syntax.turkish !== undefined) {
      assert(lesson.syntax.turkish.trim().length > 0, `[${lesson.id}] syntax.turkish boş olamaz`);
    }
    assert(lesson.example.formula.trim().length > 0, `[${lesson.id}] example.formula eksik`);
    assert(lesson.task.trim().length > 10, `[${lesson.id}] task eksik`);
    assert(lesson.hints.length === 3, `[${lesson.id}] 3 aşamalı ipucu olmalı, bulunan: ${lesson.hints.length}`);

    const lockedSet = new Set(lesson.lockedCells.map((c) => c.toUpperCase()));
    const engine = new SpreadsheetEngine(lesson.initialGrid, 12, 8, lesson.cellFormats);

    // 2. Target cells must be unlocked and empty initially
    for (const target of lesson.targetCells) {
      const { row, col } = parseA1(target);
      assert(!lockedSet.has(target.toUpperCase()), `[${lesson.id}] Hedef hücre ${target} kilitli olamaz`);
      const initialEval = engine.getEvaluatedCell(row, col);
      assert(initialEval.rawValue === null, `[${lesson.id}] Hedef hücre ${target} başlangıçta boş olmalı (bulunan: ${initialEval.display})`);
    }

    // 3. Apply sampleSolutions (verify semicolon syntax — no stray commas outside strings) and validate ALL rules
    for (const [cell, formula] of Object.entries(lesson.sampleSolutions)) {
      if (formula.startsWith('=')) {
        const stripped = formula.replace(/"(?:""|[^"])*"/g, '""');
        assert(
          !stripped.includes(','),
          `[${lesson.id}] sampleSolutions.${cell} içinde virgül (,) kaldı, noktalı virgül (;) kullanılmalı: ${formula}`
        );
      }
      const { row, col } = parseA1(cell);
      engine.setCell(row, col, formula);
    }

    const results = validateLesson(engine, lesson);
    const failedRules = results.filter((r) => !r.passed);
    if (failedRules.length > 0) {
      console.error(`  ✗ ${lesson.id} (${lesson.title})`);
      for (const fr of failedRules) {
        console.error(`      -> [${fr.cell}] ${fr.message}`);
        failures++;
      }
    } else {
      console.log(`  ✓ ${lesson.id}: ${lesson.title} (${results.length}/${results.length} test geçti)`);
    }

    // Check zero HyperFormula errors in target cells
    for (const target of lesson.targetCells) {
      const { row, col } = parseA1(target);
      const cellEval = engine.getEvaluatedCell(row, col);
      assert(!cellEval.isError, `[${lesson.id}] Hedef hücre ${target} HyperFormula hatası döndürdü: ${cellEval.errorCode}`);
    }

    engine.destroy();

    // 4. Test alternativeSolutions if any
    if (lesson.alternativeSolutions) {
      lesson.alternativeSolutions.forEach((altSol, altIdx) => {
        const altEngine = new SpreadsheetEngine(lesson.initialGrid);
        for (const [cell, formula] of Object.entries(altSol)) {
          if (formula.startsWith('=')) {
            const stripped = formula.replace(/"(?:""|[^"])*"/g, '""');
            assert(
              !stripped.includes(','),
              `[${lesson.id}] alternativeSolutions.${cell} içinde virgül (,) kaldı, noktalı virgül (;) kullanılmalı: ${formula}`
            );
          }
          const { row, col } = parseA1(cell);
          altEngine.setCell(row, col, formula);
        }
        const altResults = validateLesson(altEngine, lesson);
        const altFailed = altResults.filter((r) => !r.passed);
        if (altFailed.length > 0) {
          console.error(`  ✗ ${lesson.id} [alternatif #${altIdx + 1}]`);
          for (const fr of altFailed) {
            console.error(`      -> [${fr.cell}] ${fr.message}`);
            failures++;
          }
        }
        altEngine.destroy();
      });
    }

    // 5. Anti-hardcoding verification on first formula-requiring test rule
    const firstFormulaRule = lesson.tests.find((t) => t.requireFormula !== false);
    if (firstFormulaRule) {
      const hcEngine = new SpreadsheetEngine(lesson.initialGrid);
      const { row, col } = parseA1(firstFormulaRule.cell);
      hcEngine.setCell(row, col, String(firstFormulaRule.expectedValue));
      const hcResults = validateLesson(hcEngine, lesson);
      const hcRuleRes = hcResults.find((r) => r.ruleId === firstFormulaRule.id);
      assert(
        Boolean(hcRuleRes && !hcRuleRes.passed),
        `[${lesson.id}] Anti-hardcoding kontrolü ${firstFormulaRule.cell} için başarısız olmalıydı`
      );
      hcEngine.destroy();
    }
  }
  console.log('');
}

if (failures > 0) {
  console.error(`\nSONUÇ: ${failures} hata bulundu!`);
  process.exit(1);
} else {
  console.log(`\nSONUÇ: ${CURRICULUM_MODULES.length} modül, ${ALL_LESSONS.length} dersin tamamı doğrulandı! (0 hata)`);
}

import { describe, expect, it } from 'vitest';
import {
  ALL_LESSONS,
  CURRICULUM_MODULES,
  getLessonById,
  isLessonUnlocked,
  isModuleCompleted,
  isModuleUnlocked,
} from '../data/curriculum';
import { parseA1 } from './cellAddress';
import {
  extractFormulaReferences,
  getActiveFunctionCall,
  getAutocompleteToken,
} from './formulaReferences';
import { SpreadsheetEngine } from './spreadsheetEngine';
import { extractUsedFunctions, validateLesson } from './validator';

function setByA1(engine: SpreadsheetEngine, a1: string, value: string | number | boolean | null) {
  const { row, col } = parseA1(a1);
  engine.setCell(row, col, value);
}

describe('extractUsedFunctions', () => {
  it('extracts uppercase function names while ignoring string literals', () => {
    const fns = extractUsedFunctions('=IF(B2>=60; "SUM(B2:B6)"; AVERAGE(B2:B6))');
    expect(fns.has('IF')).toBe(true);
    expect(fns.has('AVERAGE')).toBe(true);
    expect(fns.has('SUM')).toBe(false);
  });
});

describe('CalcLab 7-module curriculum (44 lessons incl. 7 module exams)', () => {
  it('contains 7 modules and 44 complete lessons, each ending with a module exam', () => {
    expect(CURRICULUM_MODULES).toHaveLength(7);
    expect(ALL_LESSONS).toHaveLength(44);
    for (const mod of CURRICULUM_MODULES) {
      expect(mod.lessons[mod.lessons.length - 1].isModuleExam).toBe(true);
    }
    for (const lesson of ALL_LESSONS) {
      expect(lesson.hints).toHaveLength(3);
      expect(lesson.syntax.english.length).toBeGreaterThan(0);
      if (lesson.syntax.turkish !== undefined) {
        expect(lesson.syntax.turkish.length).toBeGreaterThan(0);
      }
    }
  });

  it('passes every lesson with its sampleSolutions and alternativeSolutions', () => {
    for (const lesson of ALL_LESSONS) {
      const engine = new SpreadsheetEngine(lesson.initialGrid);
      for (const [cell, formula] of Object.entries(lesson.sampleSolutions)) {
        setByA1(engine, cell, formula);
      }
      const results = validateLesson(engine, lesson);
      const failed = results.filter((r) => !r.passed);
      expect(failed, `${lesson.id}: ${failed.map((f) => `${f.cell}=${f.message}`).join(' | ')}`).toHaveLength(0);
      engine.destroy();

      if (lesson.alternativeSolutions) {
        for (const alt of lesson.alternativeSolutions) {
          const altEngine = new SpreadsheetEngine(lesson.initialGrid);
          for (const [cell, formula] of Object.entries(alt)) {
            setByA1(altEngine, cell, formula);
          }
          const altResults = validateLesson(altEngine, lesson);
          expect(altResults.every((r) => r.passed), `${lesson.id} alternative failed`).toBe(true);
          altEngine.destroy();
        }
      }
    }
  });

  it('accepts direct values without formula in Lesson 1.1', () => {
    const lesson = getLessonById('m1-1-hucre-satir-sutun')!;
    const engine = new SpreadsheetEngine(lesson.initialGrid);
    setByA1(engine, 'B2', 'Calc');
    setByA1(engine, 'C3', '42');
    const results = validateLesson(engine, lesson);
    expect(results.every((r) => r.passed)).toBe(true);
    engine.destroy();
  });

  it('rejects hardcoded 30 and passes formulas in Lesson 1.2', () => {
    const lesson = getLessonById('m1-2-esittir-ilk-hesaplama')!;
    const hcEngine = new SpreadsheetEngine(lesson.initialGrid);
    setByA1(hcEngine, 'D2', '30');
    const hcResults = validateLesson(hcEngine, lesson);
    expect(hcResults.find((r) => r.cell === 'D2')!.passed).toBe(false);
    expect(hcResults.find((r) => r.cell === 'D2')!.message).toContain('formül kullanmadın');
    hcEngine.destroy();

    const engine = new SpreadsheetEngine(lesson.initialGrid);
    setByA1(engine, 'D2', '=10+20');
    setByA1(engine, 'D3', '=B3+C3');
    const results = validateLesson(engine, lesson);
    expect(results.every((r) => r.passed)).toBe(true);
    engine.destroy();
  });

  it('rejects hardcoded value in Module 1 SUM lesson', () => {
    const lesson = getLessonById('m1-4-sum')!;
    const engine = new SpreadsheetEngine(lesson.initialGrid);
    setByA1(engine, 'B7', '25000');
    const results = validateLesson(engine, lesson);
    const b7 = results.find((r) => r.cell === 'B7')!;
    expect(b7.passed).toBe(false);
    expect(b7.message).toContain('Sonuç doğru ama formül kullanmadın');
    engine.destroy();
  });

  it('enforces caseSensitive matching for UPPER/LOWER/PROPER lesson', () => {
    const lesson = getLessonById('m4-3-upper-lower-proper')!;
    const engine = new SpreadsheetEngine(lesson.initialGrid);
    setByA1(engine, 'C2', '=LOWER(B2)');
    const results = validateLesson(engine, lesson);
    const c2 = results.find((r) => r.cell === 'C2')!;
    expect(c2.passed).toBe(false);
    engine.destroy();
  });

  it('formats dates cleanly as YYYY-MM-DD in EOMONTH lesson', () => {
    const lesson = getLessonById('m5-3-eomonth')!;
    const engine = new SpreadsheetEngine(lesson.initialGrid);
    setByA1(engine, 'B2', '=EOMONTH(A2; 0)');
    const { row, col } = parseA1('B2');
    const evaluated = engine.getEvaluatedCell(row, col);
    expect(evaluated.isDate).toBe(true);
    expect(evaluated.display).toBe('2026-03-31');
    engine.destroy();
  });

  it('supports Fill Handle (copy/paste) shifting relative refs while keeping $ absolute', () => {
    const lesson = getLessonById('m1-7-mutlak-referans')!;
    const engine = new SpreadsheetEngine(lesson.initialGrid, 12, 8, lesson.cellFormats);
    setByA1(engine, 'C2', '=B2*(1+$E$2)');
    engine.fillRange(parseA1('C2'), [parseA1('C3'), parseA1('C4'), parseA1('C5')]);
    const results = validateLesson(engine, lesson);
    expect(results.every((r) => r.passed)).toBe(true);
    expect(engine.getEvaluatedCell(1, 2).display).toBe('24.000 ₺');
    expect(engine.getEvaluatedCell(1, 4).display).toBe('%20');
    engine.destroy();
  });

  it('extracts formula references and live parameter context accurately (Calc ";" mode)', () => {
    const refs = extractFormulaReferences('=SUMIF(B2:B7; "Elektronik"; C2:C7)');
    expect(refs.map((r) => r.ref)).toEqual(['B2:B7', 'C2:C7']);

    const call = getActiveFunctionCall('=VLOOKUP(E2; A2:C6; ');
    expect(call).toEqual({ fnName: 'VLOOKUP', paramIndex: 2 });

    const token = getAutocompleteToken('=TOPL');
    expect(token).toEqual({ token: 'TOPL', start: 1, end: 5 });
  });

  it('enforces sequential module unlocking requiring the module transition exam', () => {
    expect(isModuleUnlocked('module-1', [])).toBe(true);
    expect(isModuleUnlocked('module-2', [])).toBe(false);
    expect(isLessonUnlocked('m2-1-if', [])).toBe(false);

    const mod1 = CURRICULUM_MODULES[0];
    const mod1WithoutExam = mod1.lessons.slice(0, -1).map((l) => l.id);
    expect(isModuleCompleted('module-1', mod1WithoutExam)).toBe(false);
    expect(isModuleUnlocked('module-2', mod1WithoutExam)).toBe(false);

    const mod1Complete = mod1.lessons.map((l) => l.id);
    expect(isModuleCompleted('module-1', mod1Complete)).toBe(true);
    expect(isModuleUnlocked('module-2', mod1Complete)).toBe(true);
    expect(isLessonUnlocked('m2-1-if', mod1Complete)).toBe(true);
    expect(isModuleUnlocked('module-3', mod1Complete)).toBe(false);
  });

  it('explains #NAME?, #DIV/0!, #N/A, and #VALUE! in Turkish', () => {
    const l1 = getLessonById('m1-4-sum')!;
    const e1 = new SpreadsheetEngine(l1.initialGrid);
    setByA1(e1, 'B7', '=TOPLA(B2:B6)');
    setByA1(e1, 'C7', '=1/0');
    const r1 = validateLesson(e1, l1);
    expect(r1[0].errorCode).toBe('#NAME?');
    expect(r1[0].message).toContain('İngilizce');
    expect(r1[1].errorCode).toBe('#DIV/0!');
    expect(r1[1].message).toContain('Sıfıra');
    e1.destroy();

    const l6 = getLessonById('m6-1-vlookup-exact')!;
    const e6 = new SpreadsheetEngine(l6.initialGrid);
    setByA1(e6, 'G2', '=VLOOKUP("YOK"; A2:C6; 2; FALSE)');
    setByA1(e6, 'G3', '=1+"metin"');
    const r6 = validateLesson(e6, l6);
    expect(r6[0].errorCode).toBe('#N/A');
    expect(r6[0].message).toContain('bulunamadı');
    expect(r6[1].errorCode).toBe('#VALUE!');
    expect(r6[1].message).toContain('veri tipi');
    e6.destroy();
  });

  it('maps Err:502/Err:503 to #NUM! and explains semicolon syntax on #ERROR!', () => {
    const l1 = getLessonById('m1-4-sum')!;
    const e = new SpreadsheetEngine(l1.initialGrid);
    setByA1(e, 'B7', '=1/0');
    setByA1(e, 'C7', '=SUM(B2:B6, C2:C6)');
    const r = validateLesson(e, l1);
    expect(r[0].errorCode).toBe('#DIV/0!');
    expect(r[0].message).toContain('Sıfıra');
    expect(r[0].message).not.toContain('Err:503');
    expect(r[1].errorCode).toBe('#ERROR!');
    expect(r[1].message).toContain('noktalı virgül (;)');

    setByA1(e, 'B7', '=SQRT(-1)');
    const rNum = validateLesson(e, l1);
    expect(rNum[0].errorCode).toBe('#NUM!');
    expect(rNum[0].message).toContain('Err:503');
    e.destroy();
  });
});

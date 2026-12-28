import type { EvaluatedCell, Lesson, TestResult, TestRule } from '../types/lesson';
import { parseA1 } from './cellAddress';
import { getTurkishErrorExplanation } from './errorMessages';
import type { SpreadsheetEngine } from './spreadsheetEngine';

export function extractUsedFunctions(formula: string): Set<string> {
  // Remove string literals so text inside quotes (e.g. "SUM(A1)") is ignored
  const withoutStrings = formula.replace(/"(?:""|[^"])*"/g, '""');
  const matches = withoutStrings.matchAll(/([A-Z][A-Z0-9._]*)\s*\(/gi);
  const functions = new Set<string>();
  for (const match of matches) {
    functions.add(match[1].toUpperCase());
  }
  return functions;
}

function valuesMatch(
  evaluated: EvaluatedCell,
  expected: string | number | boolean,
  tolerance = 0.01,
  caseSensitive = false
): boolean {
  const actual = evaluated.rawValue;
  if (actual === null || typeof actual === 'object') {
    return false;
  }
  if (evaluated.isDate && typeof expected === 'string') {
    return evaluated.display.trim() === expected.trim();
  }
  if (typeof expected === 'number') {
    return typeof actual === 'number' && Math.abs(actual - expected) <= tolerance;
  }
  if (typeof expected === 'boolean') {
    return actual === expected;
  }
  if (caseSensitive) {
    return String(actual).trim() === expected.trim();
  }
  return (
    String(actual).trim().toLocaleLowerCase('tr-TR') ===
    expected.trim().toLocaleLowerCase('tr-TR')
  );
}

function evaluateRule(engine: SpreadsheetEngine, rule: TestRule): TestResult {
  const { row, col } = parseA1(rule.cell);
  const evaluated = engine.getEvaluatedCell(row, col);
  const formula = engine.getFormula(row, col);
  const requireFormula = rule.requireFormula !== false;

  // 1. Empty cell check
  if (evaluated.rawValue === null && !formula) {
    return {
      ruleId: rule.id,
      cell: rule.cell,
      description: rule.description,
      passed: false,
      message:
        rule.customMessages?.empty ??
        `${rule.cell} hücresi henüz boş. İlgili formülü bu hücreye yazmalısın.`,
    };
  }

  // 2. Excel error check
  if (evaluated.isError && evaluated.errorCode) {
    return {
      ruleId: rule.id,
      cell: rule.cell,
      description: rule.description,
      passed: false,
      errorCode: evaluated.errorCode,
      message: `${evaluated.errorCode} — ${getTurkishErrorExplanation(evaluated.errorCode)}`,
    };
  }

  const matched = valuesMatch(
    evaluated,
    rule.expectedValue,
    rule.tolerance ?? 0.01,
    rule.caseSensitive ?? false
  );

  // 3. Anti-hardcoding check
  if (requireFormula && !formula) {
    if (matched) {
      return {
        ruleId: rule.id,
        cell: rule.cell,
        description: rule.description,
        passed: false,
        message:
          rule.customMessages?.hardcoded ??
          "Sonuç doğru ama formül kullanmadın! Değeri elle yazmak yerine '=' ile başlayan bir Calc formülü yazmalısın.",
      };
    }
    return {
      ruleId: rule.id,
      cell: rule.cell,
      description: rule.description,
      passed: false,
      message: `Formül kullanmadın ve değer de beklenenle uyuşmuyor. Beklenen: ${rule.expectedValue}, girilen: ${evaluated.display}.`,
    };
  }

  if (formula) {
    const usedFunctions = extractUsedFunctions(formula);

    // 4a. requiredFunctions (all must exist)
    if (rule.requiredFunctions && rule.requiredFunctions.length > 0) {
      const missing = rule.requiredFunctions.filter(
        (fn) => !usedFunctions.has(fn.toUpperCase())
      );
      if (missing.length > 0) {
        return {
          ruleId: rule.id,
          cell: rule.cell,
          description: rule.description,
          passed: false,
          message:
            rule.customMessages?.missingFunction ??
            `Bu hücrede ${missing.join(', ')} fonksiyonu kullanılmalı. Mevcut formül: ${formula}`,
        };
      }
    }

    // 4b. anyOfFunctions (at least one group must be satisfied completely)
    if (rule.anyOfFunctions && rule.anyOfFunctions.length > 0) {
      const satisfied = rule.anyOfFunctions.some((group) =>
        group.every((fn) => usedFunctions.has(fn.toUpperCase()))
      );
      if (!satisfied) {
        const readable = rule.anyOfFunctions.map((g) => g.join(' + ')).join(' veya ');
        return {
          ruleId: rule.id,
          cell: rule.cell,
          description: rule.description,
          passed: false,
          message:
            rule.customMessages?.missingFunction ??
            `Bu hücrede ${readable} kullanılmalı. Mevcut formül: ${formula}`,
        };
      }
    }

    // 5. requiredRange (case-insensitive, ignores $)
    if (rule.requiredRange) {
      const normalizedFormula = formula.toUpperCase().replace(/\$/g, '');
      const normalizedRange = rule.requiredRange.toUpperCase().replace(/\$/g, '');
      if (!normalizedFormula.includes(normalizedRange)) {
        return {
          ruleId: rule.id,
          cell: rule.cell,
          description: rule.description,
          passed: false,
          message: `Formülde ${rule.requiredRange} aralığı kullanılmalı. Mevcut formül: ${formula}`,
        };
      }
    }

    // 6. requiredPatterns (preserves $ for absolute reference checks)
    if (rule.requiredPatterns && rule.requiredPatterns.length > 0) {
      for (const patternRule of rule.requiredPatterns) {
        const regex = new RegExp(patternRule.pattern, 'i');
        if (!regex.test(formula)) {
          return {
            ruleId: rule.id,
            cell: rule.cell,
            description: rule.description,
            passed: false,
            message: patternRule.message,
          };
        }
      }
    }
  }

  // 7. Final value comparison
  if (!matched) {
    return {
      ruleId: rule.id,
      cell: rule.cell,
      description: rule.description,
      passed: false,
      message:
        rule.customMessages?.wrongValue ??
        `Beklenen sonuç "${rule.expectedValue}", ancak hesaplanan sonuç "${evaluated.display}".`,
    };
  }

  return {
    ruleId: rule.id,
    cell: rule.cell,
    description: rule.description,
    passed: true,
    message: `Doğru! Hesaplanan değer: ${evaluated.display}`,
  };
}

export function validateLesson(engine: SpreadsheetEngine, lesson: Lesson): TestResult[] {
  return lesson.tests.map((rule) => evaluateRule(engine, rule));
}

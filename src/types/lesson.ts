export type CellFormatType = 'currency' | 'percent' | 'number';

export type CellValue = string | number | boolean | null;
export type GridData = CellValue[][];

export interface CellCoord {
  row: number;
  col: number;
}

export interface FormulaPatternRule {
  pattern: string;
  message: string;
}

export interface TestRule {
  id: string;
  cell: string;
  description: string;
  expectedValue: number | string | boolean;
  tolerance?: number;
  caseSensitive?: boolean;
  requireFormula?: boolean;
  requiredFunctions?: string[];
  anyOfFunctions?: string[][];
  requiredRange?: string;
  requiredPatterns?: FormulaPatternRule[];
  customMessages?: {
    empty?: string;
    hardcoded?: string;
    missingFunction?: string;
    wrongValue?: string;
  };
}

export interface HintItem {
  level: 1 | 2 | 3;
  label: string;
  content: string;
}

export interface SyntaxBox {
  english: string;
  turkish?: string;
  note?: string;
}

export interface LessonExample {
  formula: string;
  explanation: string;
  output: string;
}

export type Difficulty = 'Başlangıç' | 'Orta' | 'İleri';

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  difficulty: Difficulty;
  isModuleExam?: boolean;
  functions: string[];
  conceptSummary: string;
  syntax: SyntaxBox;
  example: LessonExample;
  task: string;
  initialGrid: GridData;
  cellFormats?: Record<string, CellFormatType>;
  lockedCells: string[];
  targetCells: string[];
  tests: TestRule[];
  hints: HintItem[];
  sampleSolutions: Record<string, string>;
  alternativeSolutions?: Record<string, string>[];
}

export interface CurriculumModule {
  id: string;
  order: number;
  title: string;
  description: string;
  difficulty: Difficulty;
  lessons: Lesson[];
}

export interface TestResult {
  ruleId: string;
  cell: string;
  description: string;
  passed: boolean;
  message: string;
  errorCode?: string;
}

export interface EvaluatedCell {
  display: string;
  rawValue: CellValue | { type: string; value: string };
  isError: boolean;
  errorCode?: string;
  errorExplanation?: string;
  isNumber: boolean;
  isDate?: boolean;
}

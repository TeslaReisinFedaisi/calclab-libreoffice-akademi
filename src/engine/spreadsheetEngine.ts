import HyperFormula, { DetailedCellError } from 'hyperformula';
import type {
  CellCoord,
  CellFormatType,
  CellValue,
  EvaluatedCell,
  GridData,
} from '../types/lesson';
import { normalizeCellInput, padGrid, parseA1 } from './cellAddress';
import { getTurkishErrorExplanation } from './errorMessages';

function formatNumber(val: number): string {
  if (!Number.isFinite(val)) {
    return String(val);
  }
  const rounded = Number(val.toFixed(6));
  if (Number.isInteger(rounded)) {
    return String(rounded);
  }
  return rounded.toString();
}

function formatWithType(val: number, fmt: CellFormatType): string {
  if (!Number.isFinite(val)) {
    return String(val);
  }
  if (fmt === 'percent') {
    const pct = Number((val * 100).toFixed(2));
    return `%${new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 }).format(pct)}`;
  }
  const rounded = Number(val.toFixed(2));
  const formatted = new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 2,
  }).format(rounded);
  if (fmt === 'currency') {
    return `${formatted} ₺`;
  }
  return formatted;
}

function expandFormatMap(
  cellFormats?: Record<string, CellFormatType>
): Map<string, CellFormatType> {
  const map = new Map<string, CellFormatType>();
  if (!cellFormats) return map;

  for (const [key, fmt] of Object.entries(cellFormats)) {
    const parts = key.split(':');
    try {
      const start = parseA1(parts[0]);
      const end = parts[1] ? parseA1(parts[1]) : start;
      const minR = Math.min(start.row, end.row);
      const maxR = Math.max(start.row, end.row);
      const minC = Math.min(start.col, end.col);
      const maxC = Math.max(start.col, end.col);
      for (let r = minR; r <= maxR; r++) {
        for (let c = minC; c <= maxC; c++) {
          map.set(`${r},${c}`, fmt);
        }
      }
    } catch {
      // Ignore malformed format key
    }
  }
  return map;
}

export class SpreadsheetEngine {
  private hf: HyperFormula;
  private sheetId = 0;
  private formatMap: Map<string, CellFormatType>;
  public readonly rowCount: number;
  public readonly colCount: number;

  constructor(
    initialGrid: GridData,
    minRows = 12,
    minCols = 8,
    cellFormats?: Record<string, CellFormatType>
  ) {
    const padded = padGrid(initialGrid, minRows, minCols);
    this.rowCount = padded.length;
    this.colCount = padded[0]?.length ?? minCols;
    this.formatMap = expandFormatMap(cellFormats);

    this.hf = HyperFormula.buildFromArray(padded, {
      licenseKey: 'gpl-v3',
      functionArgSeparator: ';',
      decimalSeparator: '.',
      dateFormats: ['YYYY-MM-DD', 'DD.MM.YYYY', 'DD/MM/YYYY'],
    });

    // HyperFormula 3.x treats bare TRUE/FALSE in formulas as named expressions
    // rather than boolean literals; register them so standard Excel syntax
    // like =VLOOKUP(E2, A2:C6, 2, FALSE) works seamlessly.
    this.hf.addNamedExpression('TRUE', '=TRUE()');
    this.hf.addNamedExpression('FALSE', '=FALSE()');
  }

  public setCell(row: number, col: number, rawInput: string | CellValue): void {
    const value = typeof rawInput === 'string' ? normalizeCellInput(rawInput) : rawInput;
    this.hf.setCellContents({ sheet: this.sheetId, row, col }, [[value === '' ? null : value]]);
  }

  /**
   * Copies a source cell to target cells using HyperFormula's native copy/paste,
   * shifting relative references while keeping $ absolute/mixed references intact.
   */
  public fillRange(source: CellCoord, targets: CellCoord[]): void {
    if (targets.length === 0) return;
    this.hf.copy({
      start: { sheet: this.sheetId, row: source.row, col: source.col },
      end: { sheet: this.sheetId, row: source.row, col: source.col },
    });
    for (const target of targets) {
      this.hf.paste({ sheet: this.sheetId, row: target.row, col: target.col });
    }
  }

  public getFormula(row: number, col: number): string | undefined {
    const formula = this.hf.getCellFormula({ sheet: this.sheetId, row, col });
    return formula ?? undefined;
  }

  public getRawValue(row: number, col: number): string {
    const formula = this.getFormula(row, col);
    if (formula !== undefined) {
      return formula;
    }
    const serialized = this.hf.getCellSerialized({ sheet: this.sheetId, row, col });
    if (serialized === null || serialized === undefined) {
      return '';
    }
    if (typeof serialized === 'boolean') {
      return serialized ? 'TRUE' : 'FALSE';
    }
    return String(serialized);
  }

  public getEvaluatedCell(row: number, col: number): EvaluatedCell {
    const val = this.hf.getCellValue({ sheet: this.sheetId, row, col });

    if (val instanceof DetailedCellError) {
      const errorCode = val.value;
      return {
        display: errorCode,
        rawValue: { type: val.type, value: val.value },
        isError: true,
        errorCode,
        errorExplanation: getTurkishErrorExplanation(errorCode),
        isNumber: false,
      };
    }

    if (val === null || val === undefined) {
      return {
        display: '',
        rawValue: null,
        isError: false,
        isNumber: false,
      };
    }

    if (typeof val === 'number') {
      const detailedType = this.hf.getCellValueDetailedType({
        sheet: this.sheetId,
        row,
        col,
      });
      if (detailedType === 'NUMBER_DATE') {
        const d = this.hf.numberToDate(val) as { year: number; month: number; day: number };
        const formattedDate = `${String(d.year).padStart(4, '0')}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}`;
        return {
          display: formattedDate,
          rawValue: val,
          isError: false,
          isNumber: false,
          isDate: true,
        };
      }
      const fmt = this.formatMap.get(`${row},${col}`);
      return {
        display: fmt ? formatWithType(val, fmt) : formatNumber(val),
        rawValue: val,
        isError: false,
        isNumber: true,
      };
    }

    if (typeof val === 'boolean') {
      return {
        display: val ? 'TRUE' : 'FALSE',
        rawValue: val,
        isError: false,
        isNumber: false,
      };
    }

    return {
      display: String(val),
      rawValue: String(val),
      isError: false,
      isNumber: false,
    };
  }

  public exportGrid(): GridData {
    const grid: GridData = [];
    for (let r = 0; r < this.rowCount; r++) {
      const row: CellValue[] = [];
      for (let c = 0; c < this.colCount; c++) {
        const serialized = this.hf.getCellSerialized({ sheet: this.sheetId, row: r, col: c });
        if (serialized === null || serialized === undefined || serialized === '') {
          row.push(null);
        } else if (
          typeof serialized === 'string' ||
          typeof serialized === 'number' ||
          typeof serialized === 'boolean'
        ) {
          row.push(serialized);
        } else {
          row.push(String(serialized));
        }
      }
      grid.push(row);
    }
    return grid;
  }

  public destroy(): void {
    this.hf.destroy();
  }
}

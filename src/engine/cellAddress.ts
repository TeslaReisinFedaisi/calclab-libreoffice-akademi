import type { CellCoord, CellValue, GridData } from '../types/lesson';

export function colIndexToLetter(col: number): string {
  let index = col;
  let result = '';
  while (index >= 0) {
    result = String.fromCharCode((index % 26) + 65) + result;
    index = Math.floor(index / 26) - 1;
  }
  return result;
}

export function letterToColIndex(letters: string): number {
  const upper = letters.toUpperCase();
  let col = 0;
  for (let i = 0; i < upper.length; i++) {
    col = col * 26 + (upper.charCodeAt(i) - 64);
  }
  return col - 1;
}

export function toA1(row: number, col: number): string {
  return `${colIndexToLetter(col)}${row + 1}`;
}

export function parseA1(a1: string): CellCoord {
  const match = a1.trim().toUpperCase().match(/^\$?([A-Z]+)\$?(\d+)$/);
  if (!match) {
    throw new Error(`Geçersiz hücre adresi: ${a1}`);
  }
  const col = letterToColIndex(match[1]);
  const row = Number.parseInt(match[2], 10) - 1;
  return { row, col };
}

export function normalizeCellInput(raw: string): CellValue {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return null;
  }
  if (trimmed.startsWith('=')) {
    return trimmed;
  }
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return Number(trimmed);
  }
  if (trimmed.toUpperCase() === 'TRUE') {
    return true;
  }
  if (trimmed.toUpperCase() === 'FALSE') {
    return false;
  }
  return raw;
}

export function padGrid(initialGrid: GridData, minRows = 12, minCols = 8): GridData {
  const rowCount = Math.max(minRows, initialGrid.length);
  const maxInitialCols = initialGrid.reduce((max, row) => Math.max(max, row.length), 0);
  const colCount = Math.max(minCols, maxInitialCols);

  const result: GridData = [];
  for (let r = 0; r < rowCount; r++) {
    const sourceRow = initialGrid[r] ?? [];
    const newRow: CellValue[] = [];
    for (let c = 0; c < colCount; c++) {
      const value = sourceRow[c];
      newRow.push(value === undefined || value === '' ? null : value);
    }
    result.push(newRow);
  }
  return result;
}

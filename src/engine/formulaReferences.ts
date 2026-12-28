import { parseA1 } from './cellAddress';

export interface FormulaRefHighlight {
  ref: string;
  startRow: number;
  endRow: number;
  startCol: number;
  endCol: number;
  colorIndex: number;
}

export interface ActiveFunctionCall {
  fnName: string;
  paramIndex: number;
}

export interface AutocompleteToken {
  token: string;
  start: number;
  end: number;
}

const REF_REGEX = /\$?[A-Z]+\$?\d+(?::\$?[A-Z]+\$?\d+)?/gi;

/**
 * Extracts all A1 references and ranges from a formula string (ignoring quoted literals)
 * so the grid can highlight them in matching accent colors while editing.
 */
export function extractFormulaReferences(formula: string): FormulaRefHighlight[] {
  if (!formula.startsWith('=')) return [];

  // Mask string literals with spaces to preserve positions while avoiding false matches
  const masked = formula.replace(/"(?:""|[^"])*"/g, (m) => ' '.repeat(m.length));
  const seen = new Map<string, number>();
  const highlights: FormulaRefHighlight[] = [];
  let nextColor = 0;

  for (const match of masked.matchAll(REF_REGEX)) {
    const rawRef = match[0];
    const startIdx = match.index ?? 0;
    const prevChar = startIdx > 0 ? masked[startIdx - 1] : '';
    const nextChar = startIdx + rawRef.length < masked.length ? masked[startIdx + rawRef.length] : '';

    // Skip matches embedded inside identifiers like "LOG10(" or "FUNC2"
    if (/[A-Za-z0-9_.]/.test(prevChar) || /[A-Za-z0-9_(]/.test(nextChar)) {
      continue;
    }

    const parts = rawRef.split(':');
    try {
      const first = parseA1(parts[0]);
      const second = parts[1] ? parseA1(parts[1]) : first;

      const key = rawRef.toUpperCase();
      if (!seen.has(key)) {
        seen.set(key, nextColor % 5);
        nextColor++;
      }

      highlights.push({
        ref: key,
        startRow: Math.min(first.row, second.row),
        endRow: Math.max(first.row, second.row),
        startCol: Math.min(first.col, second.col),
        endCol: Math.max(first.col, second.col),
        colorIndex: seen.get(key)!,
      });
    } catch {
      // Ignore malformed ref
    }
  }

  return highlights;
}

/**
 * Finds the innermost unclosed function call and active parameter index (0-based)
 * for live syntax tooltip assistance.
 */
export function getActiveFunctionCall(formula: string): ActiveFunctionCall | null {
  if (!formula.startsWith('=')) return null;

  const stack: { fnName: string; paramIndex: number }[] = [];
  let inString = false;

  for (let i = 1; i < formula.length; i++) {
    const ch = formula[i];
    if (ch === '"') {
      if (inString && formula[i + 1] === '"') {
        i++;
      } else {
        inString = !inString;
      }
      continue;
    }
    if (inString) continue;

    if (ch === '(') {
      const before = formula.slice(0, i);
      const fnMatch = before.match(/([A-Z][A-Z0-9._]*)\s*$/i);
      stack.push({
        fnName: fnMatch ? fnMatch[1].toUpperCase() : '',
        paramIndex: 0,
      });
    } else if (ch === ';') {
      if (stack.length > 0) {
        stack[stack.length - 1].paramIndex += 1;
      }
    } else if (ch === ')') {
      stack.pop();
    }
  }

  for (let i = stack.length - 1; i >= 0; i--) {
    if (stack[i].fnName) {
      return stack[i];
    }
  }
  return null;
}

/**
 * Returns the trailing identifier token being typed inside a formula (for autocomplete).
 * Ignores tokens that are already followed by '(' or inside a string literal.
 */
export function getAutocompleteToken(formula: string): AutocompleteToken | null {
  if (!formula.startsWith('=')) return null;

  // Check if currently inside an unclosed double-quoted string
  let inString = false;
  for (let i = 1; i < formula.length; i++) {
    if (formula[i] === '"') {
      if (inString && formula[i + 1] === '"') {
        i++;
      } else {
        inString = !inString;
      }
    }
  }
  if (inString) return null;

  const match = formula.match(/([A-ZÇĞİÖŞÜ][A-ZÇĞİÖŞÜ0-9._]*)$/i);
  if (!match || match.index === undefined) return null;

  const token = match[1];
  const prevChar = match.index > 0 ? formula[match.index - 1] : '';
  // Don't suggest right after '$' (typing absolute ref like $E$2)
  if (prevChar === '$') return null;

  return {
    token,
    start: match.index,
    end: match.index + token.length,
  };
}

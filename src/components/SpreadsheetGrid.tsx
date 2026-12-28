import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { Lock } from 'lucide-react';
import { colIndexToLetter, toA1 } from '../engine/cellAddress';
import { extractFormulaReferences } from '../engine/formulaReferences';
import type { SpreadsheetEngine } from '../engine/spreadsheetEngine';
import type { CellCoord } from '../types/lesson';

interface SpreadsheetGridProps {
  engine: SpreadsheetEngine;
  revision: number;
  selected: CellCoord;
  isEditing: boolean;
  editValue: string;
  lockedSet: Set<string>;
  targetSet: Set<string>;
  passedCellSet: Set<string>;
  failedCellSet: Set<string>;
  onSelectCell: (coord: CellCoord) => void;
  onStartEdit: (initialValue?: string) => void;
  onEditChange: (value: string) => void;
  onCommitEdit: (moveDelta?: { dRow: number; dCol: number }) => void;
  onCancelEdit: () => void;
  onClearCell: (coord: CellCoord) => void;
  onInsertReference: (a1: string) => void;
  onFillRange?: (source: CellCoord, targets: CellCoord[]) => void;
}

const REFERENCE_TRIGGER_REGEX = /[=(;,:+\-*/<>&]\s*$/;

const REF_COLOR_CLASSES = [
  'ring-2 ring-inset ring-sky-500 bg-sky-50/70 dark:bg-sky-950/35',
  'ring-2 ring-inset ring-violet-500 bg-violet-50/70 dark:bg-violet-950/35',
  'ring-2 ring-inset ring-amber-500 bg-amber-50/70 dark:bg-amber-950/35',
  'ring-2 ring-inset ring-rose-500 bg-rose-50/70 dark:bg-rose-950/35',
  'ring-2 ring-inset ring-teal-500 bg-teal-50/70 dark:bg-teal-950/35',
];

function computeFillTargets(source: CellCoord, end: CellCoord): CellCoord[] {
  const dRow = end.row - source.row;
  const dCol = end.col - source.col;
  if (dRow === 0 && dCol === 0) return [];

  const targets: CellCoord[] = [];
  if (Math.abs(dRow) >= Math.abs(dCol)) {
    const step = dRow > 0 ? 1 : -1;
    for (let r = source.row + step; step > 0 ? r <= end.row : r >= end.row; r += step) {
      targets.push({ row: r, col: source.col });
    }
  } else {
    const step = dCol > 0 ? 1 : -1;
    for (let c = source.col + step; step > 0 ? c <= end.col : c >= end.col; c += step) {
      targets.push({ row: source.row, col: c });
    }
  }
  return targets;
}

export function SpreadsheetGrid({
  engine,
  revision,
  selected,
  isEditing,
  editValue,
  lockedSet,
  targetSet,
  passedCellSet,
  failedCellSet,
  onSelectCell,
  onStartEdit,
  onEditChange,
  onCommitEdit,
  onCancelEdit,
  onClearCell,
  onInsertReference,
  onFillRange,
}: SpreadsheetGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inlineInputRef = useRef<HTMLInputElement>(null);
  const triggerKeyRef = useRef<string | null>(null);
  const triggerKeyTimerRef = useRef<number | null>(null);

  const [fillDragging, setFillDragging] = useState(false);
  const [fillEnd, setFillEnd] = useState<CellCoord | null>(null);

  const clearTriggerKey = () => {
    triggerKeyRef.current = null;
    if (triggerKeyTimerRef.current !== null) {
      window.clearTimeout(triggerKeyTimerRef.current);
      triggerKeyTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (triggerKeyTimerRef.current !== null) {
        window.clearTimeout(triggerKeyTimerRef.current);
      }
    };
  }, []);

  void revision;

  // Compute live reference highlights while editing a formula
  const refHighlights = useMemo(
    () => (isEditing && editValue.startsWith('=') ? extractFormulaReferences(editValue) : []),
    [isEditing, editValue]
  );

  const fillTargetKeys = useMemo(() => {
    const s = new Set<string>();
    if (fillDragging && fillEnd) {
      for (const t of computeFillTargets(selected, fillEnd)) {
        const addr = toA1(t.row, t.col);
        if (!lockedSet.has(addr)) {
          s.add(`${t.row},${t.col}`);
        }
      }
    }
    return s;
  }, [fillDragging, fillEnd, selected, lockedSet]);

  useEffect(() => {
    if (!fillDragging) return;
    const handleWindowMouseUp = () => {
      if (fillEnd && onFillRange) {
        const targets = computeFillTargets(selected, fillEnd).filter(
          (t) => !lockedSet.has(toA1(t.row, t.col))
        );
        if (targets.length > 0) {
          onFillRange(selected, targets);
        }
      }
      setFillDragging(false);
      setFillEnd(null);
    };
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => window.removeEventListener('mouseup', handleWindowMouseUp);
  }, [fillDragging, fillEnd, lockedSet, onFillRange, selected]);

  useLayoutEffect(() => {
    if (isEditing) {
      const active = document.activeElement;
      const isFormulaBarFocused =
        active?.getAttribute('aria-label') === 'Formül çubuğu';
      if (!isFormulaBarFocused && inlineInputRef.current) {
        const input = inlineInputRef.current;
        input.focus();
        const len = input.value.length;
        input.setSelectionRange(len, len);
      }
    } else if (
      document.activeElement?.getAttribute('aria-label') !== 'Formül çubuğu'
    ) {
      containerRef.current?.focus();
    }
  }, [isEditing, selected.row, selected.col]);

  const rows = Array.from({ length: engine.rowCount }, (_, i) => i);
  const cols = Array.from({ length: engine.colCount }, (_, i) => i);

  const moveSelection = (dRow: number, dCol: number) => {
    const nextRow = Math.max(0, Math.min(engine.rowCount - 1, selected.row + dRow));
    const nextCol = Math.max(0, Math.min(engine.colCount - 1, selected.col + dCol));
    onSelectCell({ row: nextRow, col: nextCol });
  };

  const handleGridKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (
      isEditing ||
      e.target instanceof HTMLInputElement ||
      e.target instanceof HTMLTextAreaElement
    ) {
      return;
    }

    const addr = toA1(selected.row, selected.col);
    const isLocked = lockedSet.has(addr);

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveSelection(-1, 0);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveSelection(1, 0);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      moveSelection(0, -1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      moveSelection(0, 1);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      moveSelection(0, e.shiftKey ? -1 : 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (isLocked) {
        moveSelection(e.shiftKey ? -1 : 1, 0);
      } else {
        onStartEdit();
      }
    } else if (e.key === 'F2') {
      e.preventDefault();
      if (!isLocked) onStartEdit();
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      if (!isLocked) onClearCell(selected);
    } else if (
      e.key.length === 1 &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      !isLocked
    ) {
      e.preventDefault();
      e.stopPropagation();
      // Guard against environments (e.g. IME/automated input) that still dispatch
      // a text-insertion event for the trigger key right after focusing the inline input.
      triggerKeyRef.current = e.key;
      if (triggerKeyTimerRef.current !== null) {
        window.clearTimeout(triggerKeyTimerRef.current);
      }
      triggerKeyTimerRef.current = window.setTimeout(clearTriggerKey, 80);
      onStartEdit(e.key);
    }
  };

  const handleInlineKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (e.key === 'Enter') {
      e.preventDefault();
      clearTriggerKey();
      onCommitEdit({ dRow: e.shiftKey ? -1 : 1, dCol: 0 });
    } else if (e.key === 'Tab') {
      e.preventDefault();
      clearTriggerKey();
      onCommitEdit({ dRow: 0, dCol: e.shiftKey ? -1 : 1 });
    } else if (e.key === 'Escape') {
      e.preventDefault();
      clearTriggerKey();
      onCancelEdit();
    } else if (triggerKeyRef.current !== null) {
      // Any subsequent keydown means the trigger key event has already passed.
      clearTriggerKey();
    }
  };

  const handleInlineChange = (nextValue: string) => {
    const triggerKey = triggerKeyRef.current;
    if (triggerKey !== null) {
      clearTriggerKey();
      if (nextValue === triggerKey + triggerKey) {
        onEditChange(triggerKey);
        return;
      }
    }
    onEditChange(nextValue);
  };

  const handleCellMouseDown = (
    e: MouseEvent<HTMLTableCellElement>,
    row: number,
    col: number
  ) => {
    const addr = toA1(row, col);

    if (
      isEditing &&
      editValue.startsWith('=') &&
      REFERENCE_TRIGGER_REGEX.test(editValue) &&
      !(row === selected.row && col === selected.col)
    ) {
      e.preventDefault();
      onInsertReference(addr);
      return;
    }

    if (row === selected.row && col === selected.col) {
      return;
    }

    if (isEditing) {
      onCommitEdit();
    }
    onSelectCell({ row, col });
  };

  const getRefColorClass = (row: number, col: number): string | null => {
    for (const h of refHighlights) {
      if (row >= h.startRow && row <= h.endRow && col >= h.startCol && col <= h.endCol) {
        return REF_COLOR_CLASSES[h.colorIndex];
      }
    }
    return null;
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 min-w-0">
      <div
        ref={containerRef}
        tabIndex={0}
        onKeyDown={handleGridKeyDown}
        className="flex-1 overflow-auto bg-slate-100 dark:bg-slate-950 focus:outline-none select-none min-h-0"
      >
        <table className="border-collapse table-fixed w-max min-w-full bg-white dark:bg-slate-900">
          <thead>
            <tr>
              <th className="sticky top-0 left-0 z-20 w-11 min-w-[44px] h-8 bg-slate-100 dark:bg-slate-800 border-b border-r border-slate-200 dark:border-slate-700" />
              {cols.map((col) => {
                const isActiveCol = selected.col === col;
                return (
                  <th
                    key={col}
                    className={`sticky top-0 z-10 min-w-[128px] h-8 px-2 text-xs font-semibold border-b border-r border-slate-200 dark:border-slate-700 transition-colors ${
                      isActiveCol
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {colIndexToLetter(col)}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const isActiveRow = selected.row === row;
              return (
                <tr key={row}>
                  <th
                    className={`sticky left-0 z-10 w-11 min-w-[44px] h-9 text-xs font-semibold border-b border-r border-slate-200 dark:border-slate-700 transition-colors ${
                      isActiveRow
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {row + 1}
                  </th>
                  {cols.map((col) => {
                    const addr = toA1(row, col);
                    const isSelected = selected.row === row && selected.col === col;
                    const isLocked = lockedSet.has(addr);
                    const isTarget = targetSet.has(addr);
                    const isPassed = passedCellSet.has(addr);
                    const isFailed = failedCellSet.has(addr);
                    const isFillPreview = fillTargetKeys.has(`${row},${col}`);
                    const refHighlightClass = !isSelected ? getRefColorClass(row, col) : null;
                    const cell = engine.getEvaluatedCell(row, col);
                    const isHeaderRow = row === 0 && isLocked && cell.display !== '';
                    const cellEditing = isSelected && isEditing;

                    let bgClass = 'bg-white dark:bg-slate-900';
                    if (isHeaderRow) {
                      bgClass = 'bg-slate-50 dark:bg-slate-800/80 font-semibold';
                    } else if (isLocked) {
                      bgClass = 'bg-slate-50/70 dark:bg-slate-900/60';
                    } else if (isTarget && isPassed) {
                      bgClass = 'bg-emerald-50/80 dark:bg-emerald-950/35';
                    } else if (isTarget && isFailed) {
                      bgClass = 'bg-rose-50/80 dark:bg-rose-950/35';
                    } else if (isTarget) {
                      bgClass = 'bg-amber-50/75 dark:bg-amber-950/25';
                    }

                    let borderClass =
                      'border-b border-r border-slate-200 dark:border-slate-800';
                    if (isFillPreview) {
                      borderClass =
                        'border-2 border-dashed border-emerald-500 bg-emerald-100/40 dark:bg-emerald-900/30';
                    } else if (isTarget && !isSelected && !refHighlightClass) {
                      if (isPassed) {
                        borderClass =
                          'border border-emerald-500/80 dark:border-emerald-500/70';
                      } else if (isFailed) {
                        borderClass =
                          'border border-rose-400 dark:border-rose-500/80';
                      } else {
                        borderClass =
                          'border border-dashed border-amber-400 dark:border-amber-500/80';
                      }
                    }

                    const showFillHandle =
                      isSelected && !isEditing && !isLocked && Boolean(onFillRange);

                    return (
                      <td
                        key={col}
                        data-cell={addr}
                        title={cell.isError ? cell.errorExplanation : undefined}
                        onMouseDown={(e) => handleCellMouseDown(e, row, col)}
                        onMouseEnter={() => {
                          if (fillDragging) {
                            setFillEnd({ row, col });
                          }
                        }}
                        onDoubleClick={() => {
                          if (!isLocked) {
                            onSelectCell({ row, col });
                            onStartEdit();
                          }
                        }}
                        className={`group relative h-9 px-2 text-xs transition-colors ${bgClass} ${borderClass} ${
                          isSelected
                            ? 'ring-2 ring-inset ring-emerald-500 z-[6]'
                            : refHighlightClass
                              ? `${refHighlightClass} z-[4]`
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                        } ${isLocked ? 'cursor-default' : 'cursor-cell'}`}
                      >
                        {cellEditing ? (
                          <input
                            ref={inlineInputRef}
                            type="text"
                            value={editValue}
                            onChange={(e) => handleInlineChange(e.target.value)}
                            onKeyDown={handleInlineKeyDown}
                            onKeyUp={clearTriggerKey}
                            aria-label={`${addr} hücresini düzenle`}
                            className="w-full h-full bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-xs outline-none px-0.5"
                          />
                        ) : (
                          <div
                            className={`flex items-center h-full overflow-hidden whitespace-nowrap text-ellipsis ${
                              cell.isError
                                ? 'text-rose-600 dark:text-rose-400 font-semibold font-mono'
                                : cell.isNumber
                                  ? 'justify-end font-mono text-slate-800 dark:text-slate-100 tabular-nums'
                                  : cell.isDate
                                    ? 'justify-center font-mono text-sky-700 dark:text-sky-300 tabular-nums'
                                    : isHeaderRow
                                      ? 'text-slate-900 dark:text-white'
                                      : 'text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            <span className="truncate">{cell.display}</span>
                            {isLocked && (
                              <Lock className="w-2.5 h-2.5 text-slate-400/70 opacity-0 group-hover:opacity-100 transition-opacity absolute top-1 right-1 pointer-events-none" />
                            )}
                          </div>
                        )}

                        {/* Fill handle square for dragging formulas */}
                        {showFillHandle && (
                          <div
                            title="Sürükleyerek formülü çoğalt (Fill Handle)"
                            data-fill-handle={addr}
                            onMouseDown={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                              setFillDragging(true);
                              setFillEnd({ row, col });
                            }}
                            className="w-2.5 h-2.5 bg-emerald-600 border border-white dark:border-slate-900 rounded-[1px] absolute -bottom-[4px] -right-[4px] cursor-crosshair z-10 hover:scale-125 transition-transform"
                          />
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legend bar */}
      <div className="shrink-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-3 py-1.5 flex items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400 flex-wrap">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs border border-dashed border-amber-500 bg-amber-50 dark:bg-amber-950/50" />
          Hedef
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs border border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50" />
          Başarılı
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Lock className="w-3 h-3 text-slate-400" />
          Kilitli
        </span>
        {onFillRange && (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-emerald-600 rounded-[1px]" />
            Sürükle-Doldur
          </span>
        )}
        <span className="hidden md:inline ml-auto">
          Gezinme: Ok tuşları, Tab, Enter • Düzenle: Çift tık / F2 • İptal: Esc
        </span>
      </div>
    </div>
  );
}

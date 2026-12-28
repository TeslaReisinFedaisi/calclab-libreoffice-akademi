import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, FileSpreadsheet, Trash2, Upload, X } from 'lucide-react';
import { FormulaAssistant } from '../components/FormulaAssistant';
import { FormulaBar } from '../components/FormulaBar';
import { SpreadsheetGrid } from '../components/SpreadsheetGrid';
import { normalizeCellInput, toA1 } from '../engine/cellAddress';
import { SpreadsheetEngine } from '../engine/spreadsheetEngine';
import type { CellCoord, GridData } from '../types/lesson';

const SANDBOX_KEY = 'calclab_sandbox_grid';
const SANDBOX_ROWS = 16;
const SANDBOX_COLS = 10;

interface SandboxTemplate {
  id: string;
  label: string;
  grid: GridData;
}

const TEMPLATES: SandboxTemplate[] = [
  {
    id: 'empty',
    label: 'Boş Tablo',
    grid: [],
  },
  {
    id: 'budget',
    label: 'Aylık Bütçe',
    grid: [
      ['Kalem', 'Kategori', 'Planlanan', 'Gerçekleşen', 'Fark'],
      ['Kira', 'Sabit', 18000, 18000, '=C2-D2'],
      ['Market', 'Değişken', 8500, 9200, '=C3-D3'],
      ['Faturalar', 'Sabit', 3200, 2950, '=C4-D4'],
      ['Ulaşım', 'Değişken', 2500, 2100, '=C5-D5'],
      ['Toplam', null, '=SUM(C2:C5)', '=SUM(D2:D5)', '=SUM(E2:E5)'],
    ],
  },
  {
    id: 'sales',
    label: 'Satış & Prim',
    grid: [
      ['Temsilci', 'Bölge', 'Satış', 'Prim Oranı', 'Prim Tutarı'],
      ['Ayşe', 'Marmara', 45000, 0.1, '=C2*D2'],
      ['Bora', 'Ege', 32000, 0.08, '=C3*D3'],
      ['Can', 'İç Anadolu', 28000, 0.05, '=C4*D4'],
      ['Toplam', null, '=SUM(C2:C4)', '=AVERAGE(D2:D4)', '=SUM(E2:E4)'],
    ],
  },
  {
    id: 'grades',
    label: 'Not Çizelgesi',
    grid: [
      ['Öğrenci', 'Vize', 'Final', 'Ortalama', 'Durum'],
      ['Deniz', 70, 85, '=B2*0.4+C2*0.6', '=IF(D2>=60; "Geçti"; "Kaldı")'],
      ['Mert', 45, 50, '=B3*0.4+C3*0.6', '=IF(D3>=60; "Geçti"; "Kaldı")'],
      ['Selin', 88, 92, '=B4*0.4+C4*0.6', '=IF(D4>=60; "Geçti"; "Kaldı")'],
      ['Sınıf Ort.', '=AVERAGE(B2:B4)', '=AVERAGE(C2:C4)', '=AVERAGE(D2:D4)', null],
    ],
  },
];

function readSavedSandbox(): GridData {
  try {
    const raw = window.localStorage.getItem(SANDBOX_KEY);
    if (!raw) return TEMPLATES[1].grid;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GridData) : TEMPLATES[1].grid;
  } catch {
    return TEMPLATES[1].grid;
  }
}

function saveSandbox(grid: GridData): void {
  try {
    window.localStorage.setItem(SANDBOX_KEY, JSON.stringify(grid));
  } catch {
    // Ignore storage errors
  }
}

function parseCsvText(text: string): GridData {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter((line) => line.length > 0);
  if (lines.length === 0) return [];

  // Detect delimiter: tab > semicolon > comma
  const sample = lines[0];
  const delimiter = sample.includes('\t')
    ? '\t'
    : sample.includes(';')
      ? ';'
      : ',';

  return lines.map((line) =>
    line.split(delimiter).map((cell) => normalizeCellInput(cell.trim().replace(/^"|"$/g, '')))
  );
}

export function SandboxPage() {
  const engineRef = useRef<SpreadsheetEngine | null>(null);
  const [engineVersion, setEngineVersion] = useState(0);
  const [revision, setRevision] = useState(0);
  const [selected, setSelected] = useState<CellCoord>({ row: 0, col: 0 });
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const [showCsvModal, setShowCsvModal] = useState(false);
  const [csvText, setCsvText] = useState('');

  const emptySet = useMemo(() => new Set<string>(), []);

  if (!engineRef.current) {
    engineRef.current = new SpreadsheetEngine(
      readSavedSandbox(),
      SANDBOX_ROWS,
      SANDBOX_COLS
    );
  }

  useEffect(() => {
    return () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, []);

  const bumpRevision = useCallback(() => setRevision((v) => v + 1), []);

  const persist = useCallback(() => {
    if (engineRef.current) {
      saveSandbox(engineRef.current.exportGrid());
    }
  }, []);

  const loadGrid = useCallback(
    (grid: GridData) => {
      engineRef.current?.destroy();
      engineRef.current = new SpreadsheetEngine(grid, SANDBOX_ROWS, SANDBOX_COLS);
      saveSandbox(engineRef.current.exportGrid());
      setEngineVersion((v) => v + 1);
      setSelected({ row: 0, col: 0 });
      setIsEditing(false);
      setEditValue('');
      bumpRevision();
    },
    [bumpRevision]
  );

  const handleStartEdit = useCallback(
    (initialOverride?: string) => {
      if (!engineRef.current) return;
      setEditValue(
        initialOverride !== undefined
          ? initialOverride
          : engineRef.current.getRawValue(selected.row, selected.col)
      );
      setIsEditing(true);
    },
    [selected.col, selected.row]
  );

  const handleCommitEdit = useCallback(
    (moveDelta?: { dRow: number; dCol: number }) => {
      const engine = engineRef.current;
      if (!engine) return;
      engine.setCell(selected.row, selected.col, editValue);
      persist();
      bumpRevision();
      setIsEditing(false);
      setEditValue('');
      if (moveDelta) {
        setSelected((prev) => ({
          row: Math.max(0, Math.min(engine.rowCount - 1, prev.row + moveDelta.dRow)),
          col: Math.max(0, Math.min(engine.colCount - 1, prev.col + moveDelta.dCol)),
        }));
      }
    },
    [bumpRevision, editValue, persist, selected]
  );

  const handleCancelEdit = useCallback(() => {
    setIsEditing(false);
    setEditValue('');
  }, []);

  const handleClearCell = useCallback(
    (coord: CellCoord) => {
      const engine = engineRef.current;
      if (!engine) return;
      engine.setCell(coord.row, coord.col, null);
      persist();
      bumpRevision();
    },
    [bumpRevision, persist]
  );

  const handleInsertReference = useCallback((a1: string) => {
    setEditValue((prev) => prev + a1);
  }, []);

  const handlePickFunction = useCallback(
    (fnName: string, tokenStart: number, tokenEnd: number) => {
      setEditValue(
        (prev) => `${prev.slice(0, tokenStart)}${fnName}(${prev.slice(tokenEnd)}`
      );
    },
    []
  );

  const handleFillRange = useCallback(
    (source: CellCoord, targets: CellCoord[]) => {
      const engine = engineRef.current;
      if (!engine) return;
      engine.fillRange(source, targets);
      persist();
      bumpRevision();
    },
    [bumpRevision, persist]
  );

  const handleExportCsv = () => {
    const engine = engineRef.current;
    if (!engine) return;
    const rows: string[] = [];
    for (let r = 0; r < engine.rowCount; r++) {
      const cells: string[] = [];
      let hasAny = false;
      for (let c = 0; c < engine.colCount; c++) {
        const val = engine.getEvaluatedCell(r, c).display;
        if (val !== '') hasAny = true;
        const escaped = val.includes(',') || val.includes('"') || val.includes(';')
          ? `"${val.replace(/"/g, '""')}"`
          : val;
        cells.push(escaped);
      }
      if (hasAny) {
        rows.push(cells.join(';'));
      }
    }
    // UTF-8 BOM so Turkish characters open cleanly in Excel/Calc
    const csvContent = '\uFEFF' + rows.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'calclab-calisma.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleApplyCsv = () => {
    const parsed = parseCsvText(csvText);
    if (parsed.length > 0) {
      loadGrid(parsed);
    }
    setCsvText('');
    setShowCsvModal(false);
  };

  const activeAddress = toA1(selected.row, selected.col);
  const activeRawValue = engineRef.current
    ? engineRef.current.getRawValue(selected.row, selected.col)
    : '';

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
      {/* Toolbar */}
      <div className="shrink-0 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 px-4 py-2 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h1 className="text-sm font-bold text-slate-900 dark:text-white">
            Serbest Çalışma Alanı
          </h1>
          <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400">
            Görev sınırı olmadan dilediğin formülü dene (otomatik kaydedilir)
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1">
            {TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => loadGrid(tpl.grid)}
                className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:border-emerald-400 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
              >
                {tpl.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowCsvModal(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>CSV Yapıştır</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV İndir</span>
          </button>

          <button
            type="button"
            onClick={() => loadGrid([])}
            title="Tabloyu temizle"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-[11px] font-semibold text-rose-700 dark:text-rose-300 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Temizle</span>
          </button>
        </div>
      </div>

      {/* Formula bar + Assistant + Grid */}
      <FormulaBar
        activeAddress={activeAddress}
        value={isEditing ? editValue : activeRawValue}
        isLocked={false}
        isTarget={false}
        isEditing={isEditing}
        onFocusEdit={() => handleStartEdit()}
        onChange={setEditValue}
        onCommit={() => handleCommitEdit({ dRow: 1, dCol: 0 })}
        onCancel={handleCancelEdit}
      />

      <FormulaAssistant
        isEditing={isEditing}
        editValue={editValue}
        onPickFunction={handlePickFunction}
      />

      <SpreadsheetGrid
        key={engineVersion}
        engine={engineRef.current}
        revision={revision}
        selected={selected}
        isEditing={isEditing}
        editValue={editValue}
        lockedSet={emptySet}
        targetSet={emptySet}
        passedCellSet={emptySet}
        failedCellSet={emptySet}
        onSelectCell={setSelected}
        onStartEdit={handleStartEdit}
        onEditChange={setEditValue}
        onCommitEdit={handleCommitEdit}
        onCancelEdit={handleCancelEdit}
        onClearCell={handleClearCell}
        onInsertReference={handleInsertReference}
        onFillRange={handleFillRange}
      />

      {/* CSV Paste Modal */}
      {showCsvModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowCsvModal(false)}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]"
          />
          <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                CSV / Tablo Verisi Yapıştır
              </h2>
              <button
                type="button"
                onClick={() => setShowCsvModal(false)}
                className="w-7 h-7 rounded-md flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              LibreOffice Calc’tan kopyaladığın hücreleri veya noktalı virgülle ayrılmış CSV satırlarını aşağıya yapıştır.
            </p>
            <textarea
              autoFocus
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              rows={8}
              placeholder={'Ürün;Fiyat;Adet\nKlavye;1500;2\nMouse;500;4'}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCsvModal(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                İptal
              </button>
              <button
                type="button"
                onClick={handleApplyCsv}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
              >
                Tabloya Aktar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useMemo, useState } from 'react';
import { BookMarked, Check, Copy, Search, X } from 'lucide-react';
import { FUNCTION_CATALOG, type FunctionDoc } from '../data/functionCatalog';

interface FunctionGlossaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES = [
  'Tümü',
  'Temel',
  'Mantıksal',
  'Koşullu',
  'Metin',
  'Tarih',
  'Arama',
  'İş Hayatı',
] as const;

export function FunctionGlossaryDrawer({
  isOpen,
  onClose,
}: FunctionGlossaryDrawerProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Tümü');
  const [copiedEn, setCopiedEn] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    return FUNCTION_CATALOG.filter((fn) => {
      if (category !== 'Tümü' && fn.category !== category) return false;
      if (!q) return true;
      return (
        fn.en.toLowerCase().includes(q) ||
        fn.tr.toLocaleLowerCase('tr-TR').includes(q) ||
        fn.summary.toLocaleLowerCase('tr-TR').includes(q)
      );
    });
  }, [query, category]);

  if (!isOpen) return null;

  const handleCopy = async (fn: FunctionDoc) => {
    try {
      await navigator.clipboard.writeText(fn.example);
      setCopiedEn(fn.en);
      setTimeout(() => setCopiedEn((prev) => (prev === fn.en ? null : prev)), 1500);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-label="Türkçe İngilizce Fonksiyon Sözlüğü"
        className="relative w-full max-w-md h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col"
      >
        <div className="shrink-0 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookMarked className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Fonksiyon Sözlüğü (TR ↔ EN)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {FUNCTION_CATALOG.length} Calc fonksiyonu • Noktalı virgül (;) sözdizimi
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sözlüğü kapat"
            className="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & category filters */}
        <div className="shrink-0 px-4 py-3 border-b border-slate-200 dark:border-slate-800 space-y-2.5 bg-slate-50/70 dark:bg-slate-950/40">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Örn: EĞER, DÜŞEYARA, SUMIFS..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="flex items-center gap-1 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Function list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {filtered.length === 0 ? (
            <p className="text-xs text-center text-slate-500 dark:text-slate-400 py-8">
              Aramanla eşleşen fonksiyon bulunamadı.
            </p>
          ) : (
            filtered.map((fn) => (
              <div
                key={fn.en}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      {fn.en}
                    </span>
                    <span className="text-slate-400 text-xs">↔</span>
                    <span className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                      {fn.tr}
                    </span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                    {fn.category}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {fn.summary}
                </p>

                <code className="block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  ={fn.syntax}
                </code>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <code className="font-mono text-[11px] px-2 py-1 rounded bg-slate-900 dark:bg-slate-950 text-emerald-300 truncate max-w-[290px]">
                    {fn.example}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(fn)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEn === fn.en ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-500" />
                        <span>Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Kopyala</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

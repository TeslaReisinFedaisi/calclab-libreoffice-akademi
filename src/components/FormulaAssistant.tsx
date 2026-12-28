import { useMemo } from 'react';
import { Sparkles } from 'lucide-react';
import { FUNCTION_CATALOG, FUNCTION_MAP } from '../data/functionCatalog';
import {
  getActiveFunctionCall,
  getAutocompleteToken,
} from '../engine/formulaReferences';

interface FormulaAssistantProps {
  isEditing: boolean;
  editValue: string;
  onPickFunction: (fnName: string, tokenStart: number, tokenEnd: number) => void;
}

export function FormulaAssistant({
  isEditing,
  editValue,
  onPickFunction,
}: FormulaAssistantProps) {
  const tokenInfo = useMemo(
    () => (isEditing && editValue.startsWith('=') ? getAutocompleteToken(editValue) : null),
    [isEditing, editValue]
  );

  const suggestions = useMemo(() => {
    if (!tokenInfo || tokenInfo.token.length === 0) return [];
    const upper = tokenInfo.token.toLocaleUpperCase('tr-TR');
    const enUpper = tokenInfo.token.toUpperCase();
    // Avoid showing dropdown for exact cell references like B2, E10
    if (/^[A-Z]+\d+$/.test(enUpper)) return [];

    return FUNCTION_CATALOG.filter((fn) => {
      if (fn.en === 'XLOOKUP') return false; // info-only in glossary
      return (
        fn.en.toUpperCase().startsWith(enUpper) ||
        fn.tr.toLocaleUpperCase('tr-TR').startsWith(upper)
      );
    }).slice(0, 6);
  }, [tokenInfo]);

  const activeCall = useMemo(
    () => (isEditing && editValue.startsWith('=') ? getActiveFunctionCall(editValue) : null),
    [isEditing, editValue]
  );

  const activeDoc = activeCall ? FUNCTION_MAP.get(activeCall.fnName) : undefined;

  if (!isEditing || (!suggestions.length && !activeDoc)) {
    return null;
  }

  return (
    <div className="shrink-0 border-b border-slate-200 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 px-3 py-2 space-y-2 z-20">
      {/* Live active parameter tooltip */}
      {activeDoc && activeCall && (
        <div className="flex items-center gap-2 flex-wrap text-[11px]">
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 font-mono font-bold">
            <Sparkles className="w-3 h-3" />
            {activeDoc.en}
            <span className="font-sans font-medium opacity-75">({activeDoc.tr})</span>
          </span>
          <code className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
            (
            {activeDoc.params.map((param, idx) => {
              const isActiveParam = idx === Math.min(activeCall.paramIndex, activeDoc.params.length - 1);
              return (
                <span key={`${activeDoc.en}-${idx}`}>
                  {idx > 0 && <span className="text-slate-400">; </span>}
                  <span
                    className={
                      isActiveParam
                        ? 'font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-900/60 px-1 rounded'
                        : 'text-slate-500 dark:text-slate-400'
                    }
                  >
                    {param}
                  </span>
                </span>
              );
            })}
            )
          </code>
          <span className="text-slate-500 dark:text-slate-400 hidden md:inline truncate">
            — {activeDoc.summary}
          </span>
        </div>
      )}

      {/* Autocomplete suggestions (EN & TR prefix match) */}
      {suggestions.length > 0 && tokenInfo && (
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
            Öneri:
          </span>
          {suggestions.map((fn) => (
            <button
              key={fn.en}
              type="button"
              onMouseDown={(e) => {
                // Keep focus on the editing input
                e.preventDefault();
                onPickFunction(fn.en, tokenInfo.start, tokenInfo.end);
              }}
              title={fn.summary}
              className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-xs transition-colors cursor-pointer"
            >
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
                {fn.en}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                ({fn.tr})
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

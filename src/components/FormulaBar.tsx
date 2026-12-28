import { Lock, Target } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface FormulaBarProps {
  activeAddress: string;
  value: string;
  isLocked: boolean;
  isTarget: boolean;
  isEditing: boolean;
  onFocusEdit: () => void;
  onChange: (value: string) => void;
  onCommit: () => void;
  onCancel: () => void;
}

export function FormulaBar({
  activeAddress,
  value,
  isLocked,
  isTarget,
  isEditing,
  onFocusEdit,
  onChange,
  onCommit,
  onCancel,
}: FormulaBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isEditing && document.activeElement === inputRef.current) {
      inputRef.current?.blur();
    }
  }, [isEditing]);

  return (
    <div className="shrink-0 h-11 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 flex items-center gap-2">
      {/* Cell coordinate box */}
      <div className="flex items-center gap-1.5 shrink-0">
        <div className="min-w-[52px] h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center justify-center font-mono text-xs font-bold text-slate-800 dark:text-slate-100">
          {activeAddress}
        </div>
        {isTarget && (
          <span
            title="Bu görevde düzenlenmesi gereken hedef hücre"
            className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-300/70 dark:border-amber-800"
          >
            <Target className="w-3 h-3" />
            Hedef
          </span>
        )}
        {isLocked && (
          <span
            title="Veri hücresi (salt okunur)"
            className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
          >
            <Lock className="w-3 h-3" />
            Kilitli
          </span>
        )}
      </div>

      <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 shrink-0" />

      {/* fx symbol */}
      <span className="font-mono text-xs italic font-bold text-emerald-600 dark:text-emerald-400 select-none shrink-0 px-1">
        fx
      </span>

      {/* Formula input */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        disabled={isLocked}
        onFocus={() => {
          if (!isLocked) onFocusEdit();
        }}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            onCommit();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            onCancel();
          }
        }}
        placeholder={
          isLocked
            ? 'Bu hücre kilitli (salt okunur)'
            : 'Değer veya = ile başlayan bir Calc formülü yaz...'
        }
        aria-label="Formül çubuğu"
        className={`flex-1 min-w-0 h-7 px-2.5 rounded-md font-mono text-xs border transition-colors focus:outline-none ${
          isLocked
            ? 'bg-slate-100 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed'
            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
        }`}
      />
    </div>
  );
}

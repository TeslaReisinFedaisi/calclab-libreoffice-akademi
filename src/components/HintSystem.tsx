import { useEffect, useState } from 'react';
import { Code2, EyeOff, KeyRound, Lightbulb } from 'lucide-react';
import type { HintItem } from '../types/lesson';

interface HintSystemProps {
  lessonId: string;
  hints: HintItem[];
}

export function HintSystem({ lessonId, hints }: HintSystemProps) {
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    setRevealedCount(0);
  }, [lessonId]);

  const total = hints.length;
  const visibleHints = hints.slice(0, revealedCount);
  const canRevealMore = revealedCount < total;

  const getLevelMeta = (level: HintItem['level']) => {
    switch (level) {
      case 1:
        return {
          icon: Lightbulb,
          badgeClass:
            'bg-sky-100 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300 border-sky-200 dark:border-sky-800',
          cardClass:
            'border-sky-200/80 dark:border-sky-900/70 bg-sky-50/60 dark:bg-sky-950/25',
        };
      case 2:
        return {
          icon: Code2,
          badgeClass:
            'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800',
          cardClass:
            'border-amber-200/80 dark:border-amber-900/70 bg-amber-50/60 dark:bg-amber-950/25',
        };
      case 3:
      default:
        return {
          icon: KeyRound,
          badgeClass:
            'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
          cardClass:
            'border-emerald-200/80 dark:border-emerald-900/70 bg-emerald-50/60 dark:bg-emerald-950/25',
        };
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={!canRevealMore}
          onClick={() => setRevealedCount((prev) => Math.min(prev + 1, total))}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
            canRevealMore
              ? 'border-amber-300 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/50 cursor-pointer'
              : 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 cursor-not-allowed'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5" />
          <span>
            {canRevealMore
              ? revealedCount === 0
                ? 'İpucu Göster'
                : `Sonraki İpucu (${revealedCount}/${total})`
              : `Tüm İpuçları Açık (${total}/${total})`}
          </span>
        </button>

        {revealedCount > 0 && (
          <button
            type="button"
            onClick={() => setRevealedCount(0)}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>Gizle</span>
          </button>
        )}
      </div>

      {visibleHints.length > 0 && (
        <div className="space-y-2">
          {visibleHints.map((hint) => {
            const meta = getLevelMeta(hint.level);
            const Icon = meta.icon;
            return (
              <div
                key={hint.level}
                className={`rounded-lg border p-3 text-xs leading-relaxed ${meta.cardClass}`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${meta.badgeClass}`}
                  >
                    <Icon className="w-3 h-3" />
                    Seviye {hint.level}: {hint.label}
                  </span>
                </div>
                {hint.level === 3 ? (
                  <pre className="font-mono text-[12px] bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700/80 rounded-md p-2.5 overflow-x-auto text-emerald-700 dark:text-emerald-300 whitespace-pre-wrap">
                    {hint.content}
                  </pre>
                ) : (
                  <p className="text-slate-700 dark:text-slate-200 whitespace-pre-line">
                    {hint.content}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

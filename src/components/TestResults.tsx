import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Lock,
  PartyPopper,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { TestResult } from '../types/lesson';

interface TestResultsProps {
  results: TestResult[] | null;
  hasNextAction: boolean;
  nextActionLabel?: string;
  nextLessonLocked?: boolean;
  moduleJustUnlockedTitle?: string;
  remainingInModuleCount?: number;
  currentModuleOrder?: number;
  nextModuleOrder?: number;
  onNextAction: () => void;
}

export function TestResults({
  results,
  hasNextAction,
  nextActionLabel = 'Sonraki Derse Geç',
  nextLessonLocked = false,
  moduleJustUnlockedTitle,
  remainingInModuleCount = 0,
  currentModuleOrder,
  nextModuleOrder,
  onNextAction,
}: TestResultsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (results && containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [results]);

  if (!results) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-4 text-center">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Formüllerini sağdaki tabloya yazıp{' '}
          <strong className="text-slate-700 dark:text-slate-200">Kontrol Et</strong>{' '}
          butonuna bastığında test sonuçları burada listelenecek.
        </p>
      </div>
    );
  }

  const passedCount = results.filter((r) => r.passed).length;
  const allPassed = results.length > 0 && passedCount === results.length;

  return (
    <div ref={containerRef} className="space-y-3 scroll-mt-4">
      {/* 1. Test results header */}
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Test Sonuçları
        </h3>
        <span
          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
            allPassed
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
              : 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
          }`}
        >
          {passedCount} / {results.length} Geçti
        </span>
      </div>

      {/* 2. Individual test rule results FIRST */}
      <div className="space-y-2">
        {results.map((result) => (
          <div
            key={result.ruleId}
            className={`rounded-lg border p-3 flex items-start gap-2.5 transition-colors ${
              result.passed
                ? 'border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/60 dark:bg-emerald-950/20'
                : 'border-rose-200 dark:border-rose-900/70 bg-rose-50/60 dark:bg-rose-950/25'
            }`}
          >
            {result.passed ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            )}

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                  {result.cell}
                </span>
                <span className="text-xs font-medium text-slate-800 dark:text-slate-100">
                  {result.description}
                </span>
              </div>
              <p
                className={`text-xs leading-relaxed ${
                  result.passed
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                }`}
              >
                {result.message}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Completion banner & Next/Curriculum buttons BELOW test results */}
      {allPassed && (
        <div
          className={`rounded-xl border p-3.5 flex flex-col gap-3 ${
            moduleJustUnlockedTitle
              ? 'border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/40'
              : nextLessonLocked
                ? 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/35'
                : 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {moduleJustUnlockedTitle ? (
              <Award className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            ) : nextLessonLocked ? (
              <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            ) : (
              <PartyPopper className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            )}
            <div>
              <p
                className={`text-sm font-semibold ${
                  moduleJustUnlockedTitle
                    ? 'text-indigo-900 dark:text-indigo-100'
                    : nextLessonLocked
                      ? 'text-amber-900 dark:text-amber-100'
                      : 'text-emerald-900 dark:text-emerald-100'
                }`}
              >
                {moduleJustUnlockedTitle
                  ? `Modül ${currentModuleOrder} tamamlandı! Modül ${nextModuleOrder} kilidi açıldı.`
                  : nextLessonLocked
                    ? 'Bu görevi başarıyla geçtin!'
                    : 'Tebrikler! Dersi başarıyla tamamladın.'}
              </p>
              <p
                className={`text-xs mt-0.5 ${
                  moduleJustUnlockedTitle
                    ? 'text-indigo-700 dark:text-indigo-300'
                    : nextLessonLocked
                      ? 'text-amber-800 dark:text-amber-300'
                      : 'text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {moduleJustUnlockedTitle
                  ? `Artık "${moduleJustUnlockedTitle}" modülüne başlayabilirsin.`
                  : nextLessonLocked
                    ? `Modül ${nextModuleOrder} kilidini açmak için bu modüldeki kalan ${remainingInModuleCount} dersi de tamamlamalısın.`
                    : hasNextAction
                      ? 'Tüm testler geçti ve ilerlemen kaydedildi. Hazırsan devam edebilirsin.'
                      : 'Tüm dersleri ve modül geçiş görevlerini tamamladın!'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {hasNextAction && (
              <button
                type="button"
                onClick={onNextAction}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-white text-xs font-semibold transition-colors cursor-pointer ${
                  moduleJustUnlockedTitle
                    ? 'bg-indigo-600 hover:bg-indigo-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                <span>{nextActionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <Link
              to="/mufredat"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Müfredata Dön</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

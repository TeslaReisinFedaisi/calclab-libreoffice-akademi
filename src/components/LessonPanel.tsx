import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  Code2,
  FlaskConical,
  Play,
  RotateCcw,
  Target,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import type { CurriculumModule, Lesson, TestResult } from '../types/lesson';
import { HintSystem } from './HintSystem';
import { TestResults } from './TestResults';

interface LessonPanelProps {
  currentModule: CurriculumModule;
  currentLesson: Lesson;
  isCompleted: boolean;
  testResults: TestResult[] | null;
  hasNextAction: boolean;
  nextActionLabel?: string;
  nextLessonLocked?: boolean;
  moduleJustUnlockedTitle?: string;
  remainingInModuleCount?: number;
  nextModuleOrder?: number;
  onNextAction: () => void;
  onCheck: () => void;
  onResetGrid: () => void;
}

export function LessonPanel({
  currentModule,
  currentLesson,
  isCompleted,
  testResults,
  hasNextAction,
  nextActionLabel,
  nextLessonLocked,
  moduleJustUnlockedTitle,
  remainingInModuleCount,
  nextModuleOrder,
  onNextAction,
  onCheck,
  onResetGrid,
}: LessonPanelProps) {
  const difficultyColor =
    currentLesson.difficulty === 'Başlangıç'
      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
      : currentLesson.difficulty === 'Orta'
        ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
        : 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300';

  const hasTurkishSyntax = Boolean(currentLesson.syntax.turkish?.trim());

  return (
    <aside className="w-full lg:w-[37%] lg:min-w-[360px] lg:max-w-[560px] flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 lg:h-full min-h-0">
      {/* Scrollable 4-block lesson body (compact spacing so Block 4 stays above the fold on 768p/1080p) */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-2.5 min-h-0">
        {/* Title & metadata */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              Modül {currentModule.order} • Ders {currentLesson.order}
            </span>
            <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${difficultyColor}`}>
              {currentLesson.difficulty}
            </span>
            {currentLesson.isModuleExam && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-700">
                <Award className="w-3 h-3" />
                Modül Geçiş Görevi
              </span>
            )}
            {isCompleted && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                <CheckCircle2 className="w-3 h-3" />
                Tamamlandı
              </span>
            )}
            <div className="flex flex-wrap gap-1 ml-auto">
              {currentLesson.functions.map((fn) => (
                <span
                  key={fn}
                  className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80"
                >
                  {fn}
                </span>
              ))}
            </div>
          </div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
            {currentLesson.title}
          </h1>
        </div>

        {/* BLOCK 1: Kavram Özeti */}
        <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 p-2.5 space-y-1">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            <BookOpenCheck className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>1. Kavram Özeti</span>
          </div>
          <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <ReactMarkdown
              components={{
                p: ({ children }) => <p className="leading-relaxed">{children}</p>,
                strong: ({ children }) => (
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {children}
                  </strong>
                ),
                code: ({ children }) => (
                  <code className="font-mono text-[11px] px-1 py-0.5 rounded bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 border border-slate-200 dark:border-slate-700">
                    {children}
                  </code>
                ),
              }}
            >
              {currentLesson.conceptSummary}
            </ReactMarkdown>
          </div>
        </section>

        {/* BLOCK 2: Sözdizimi (Syntax) Kutusu */}
        <section className="rounded-lg border border-indigo-200 dark:border-indigo-900/80 bg-indigo-50/50 dark:bg-indigo-950/25 p-2.5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
            <Code2 className="w-3.5 h-3.5" />
            <span>2. Sözdizimi (Syntax)</span>
          </div>
          <div className="space-y-1">
            <div className="rounded-md bg-slate-900 dark:bg-slate-950 border border-slate-800 px-2.5 py-1.5">
              <div className="text-[9.5px] font-semibold uppercase tracking-wider text-slate-400">
                {hasTurkishSyntax
                  ? 'İngilizce (Bu platformda kullanacağın)'
                  : 'Yazım Şekli'}
              </div>
              <code className="font-mono text-xs text-emerald-300 break-words">
                {currentLesson.syntax.english}
              </code>
            </div>
            {hasTurkishSyntax && (
              <div className="rounded-md bg-white/80 dark:bg-slate-900/80 border border-indigo-200/70 dark:border-indigo-900/60 px-2.5 py-1">
                <span className="text-[9.5px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mr-1.5">
                  Türkçe Karşılığı:
                </span>
                <code className="font-mono text-[11px] text-slate-700 dark:text-slate-300 break-words">
                  {currentLesson.syntax.turkish}
                </code>
              </div>
            )}
            {currentLesson.syntax.note && (
              <p className="text-[11px] text-indigo-900/80 dark:text-indigo-200/80 leading-snug">
                {currentLesson.syntax.note}
              </p>
            )}
          </div>
        </section>

        {/* BLOCK 3: Kısa Örnek */}
        <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 space-y-1">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            <FlaskConical className="w-3.5 h-3.5 text-amber-500" />
            <span>3. Kısa Örnek</span>
          </div>
          <div className="flex items-center justify-between gap-2 flex-wrap rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-2.5 py-1.5">
            <code className="font-mono text-xs font-medium text-slate-900 dark:text-emerald-300 break-all">
              {currentLesson.example.formula}
            </code>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 font-mono text-[10.5px] font-bold shrink-0">
              → {currentLesson.example.output}
            </span>
          </div>
          <p className="text-[11.5px] text-slate-600 dark:text-slate-400 leading-snug">
            {currentLesson.example.explanation}
          </p>
        </section>

        {/* BLOCK 4: Senin Görevin */}
        <section className="rounded-lg border border-emerald-300 dark:border-emerald-800/90 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
            <Target className="w-3.5 h-3.5" />
            <span>4. Senin Görevin</span>
          </div>
          <div className="text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed space-y-1">
            <ReactMarkdown
              components={{
                p: ({ children }) => (
                  <p className="leading-relaxed whitespace-pre-line">{children}</p>
                ),
                strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                code: ({ children }) => (
                  <code className="font-mono text-[11px] px-1 py-0.5 rounded bg-white/80 dark:bg-slate-900/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800">
                    {children}
                  </code>
                ),
              }}
            >
              {currentLesson.task}
            </ReactMarkdown>
          </div>
          <div className="pt-0.5 flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              Hedef hücreler:
            </span>
            {currentLesson.targetCells.map((cell) => (
              <span
                key={cell}
                className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-300/80 dark:border-amber-800"
              >
                {cell}
              </span>
            ))}
          </div>
        </section>

        {/* Progressive Hint System */}
        <HintSystem lessonId={currentLesson.id} hints={currentLesson.hints} />

        {/* Test Results */}
        <TestResults
          results={testResults}
          hasNextAction={hasNextAction}
          nextActionLabel={nextActionLabel}
          nextLessonLocked={nextLessonLocked}
          moduleJustUnlockedTitle={moduleJustUnlockedTitle}
          remainingInModuleCount={remainingInModuleCount}
          currentModuleOrder={currentModule.order}
          nextModuleOrder={nextModuleOrder}
          onNextAction={onNextAction}
        />
      </div>

      {/* Sticky footer actions */}
      <div className="shrink-0 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900 px-4 py-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onCheck}
          className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-semibold shadow-sm shadow-emerald-600/20 transition-colors cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Kontrol Et</span>
          <span className="hidden sm:inline text-[11px] font-normal opacity-80 ml-0.5">
            (Ctrl+Enter)
          </span>
        </button>

        <button
          type="button"
          onClick={onResetGrid}
          title="Tabloyu başlangıç haline döndür"
          className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold transition-colors cursor-pointer shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Sıfırla</span>
        </button>
      </div>
    </aside>
  );
}

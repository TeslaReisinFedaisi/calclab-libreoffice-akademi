import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Circle,
  ChevronsDownUp,
  ChevronsUpDown,
  Download,
  Lock,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ALL_LESSONS,
  CURRICULUM_MODULES,
  getPrevModule,
  getRemainingLessonsInModule,
  isModuleCompleted,
  isModuleUnlocked,
} from '../data/curriculum';

interface CurriculumPageProps {
  completedIds: string[];
  onExportProgress: () => string;
  onImportProgress: (rawJson: string) => { ok: boolean; message: string };
  onResetAllProgress: () => void;
}

export function CurriculumPage({
  completedIds,
  onExportProgress,
  onImportProgress,
  onResetAllProgress,
}: CurriculumPageProps) {
  const [searchParams] = useSearchParams();
  const focusModuleId = searchParams.get('modul');
  const completedSet = new Set(completedIds);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const [openModules, setOpenModules] = useState<Set<string>>(() => {
    if (focusModuleId && CURRICULUM_MODULES.some((m) => m.id === focusModuleId)) {
      return new Set([focusModuleId]);
    }
    return new Set([CURRICULUM_MODULES[0].id]);
  });

  useEffect(() => {
    if (focusModuleId && CURRICULUM_MODULES.some((m) => m.id === focusModuleId)) {
      setOpenModules((prev) => new Set([...prev, focusModuleId]));
      const el = document.getElementById(focusModuleId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [focusModuleId]);

  const toggleModule = (modId: string) => {
    setOpenModules((prev) => {
      const next = new Set(prev);
      if (next.has(modId)) {
        next.delete(modId);
      } else {
        next.add(modId);
      }
      return next;
    });
  };

  const allExpanded = openModules.size === CURRICULUM_MODULES.length;
  const toggleAll = () => {
    if (allExpanded) {
      setOpenModules(new Set());
    } else {
      setOpenModules(new Set(CURRICULUM_MODULES.map((m) => m.id)));
    }
  };

  const totalLessons = ALL_LESSONS.length;
  const completedCount = completedIds.length;
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const showToast = (ok: boolean, text: string) => {
    setStatusMessage({ ok, text });
    setTimeout(() => setStatusMessage((prev) => (prev?.text === text ? null : prev)), 3500);
  };

  const handleDownloadBackup = () => {
    const json = onExportProgress();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'calclab-ilerleme-yedegi.json';
    link.click();
    URL.revokeObjectURL(url);
    showToast(true, 'İlerleme yedeği JSON olarak indirildi.');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = onImportProgress(String(reader.result ?? ''));
      showToast(result.ok, result.message);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetConfirm = () => {
    onResetAllProgress();
    setConfirmReset(false);
    showToast(true, 'Tüm ilerleme ve kayıtlı tablolar sıfırlandı.');
  };

  const difficultyBadge = (diff: string) =>
    diff === 'Başlangıç'
      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
      : diff === 'Orta'
        ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
        : 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300';

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        {/* Header card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Müfredat Haritası
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {CURRICULUM_MODULES.length} modül, {totalLessons} uygulamalı ders. İstediğin dersten başlayabilir veya sırayla ilerleyebilirsin.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {allExpanded ? (
                <>
                  <ChevronsDownUp className="w-3.5 h-3.5" />
                  <span>Tümünü Daralt</span>
                </>
              ) : (
                <>
                  <ChevronsUpDown className="w-3.5 h-3.5" />
                  <span>Tümünü Genişlet</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>Genel İlerleme</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {completedCount} / {totalLessons} Ders (%{progressPct})
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Backup & Reset Controls */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Yedeği İndir</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Yedek Yükle</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-[11px] font-semibold text-rose-700 dark:text-rose-300 transition-colors cursor-pointer ml-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>İlerlemeyi Sıfırla</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 ml-auto">
                <span className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                  Emin misin?
                </span>
                <button
                  type="button"
                  onClick={handleResetConfirm}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-semibold cursor-pointer"
                >
                  Evet, Sıfırla
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer"
                >
                  İptal
                </button>
              </div>
            )}
          </div>

          {statusMessage && (
            <div
              className={`text-xs font-medium px-3 py-2 rounded-lg border ${
                statusMessage.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300'
                  : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-300'
              }`}
            >
              {statusMessage.text}
            </div>
          )}
        </div>

        {/* Accordions */}
        <div className="space-y-3.5">
          {CURRICULUM_MODULES.map((mod) => {
            const isOpen = openModules.has(mod.id);
            const unlocked = isModuleUnlocked(mod.id, completedIds);
            const prevMod = getPrevModule(mod.id);
            const remainingPrevCount = prevMod
              ? getRemainingLessonsInModule(prevMod.id, completedIds).length
              : 0;
            const modDoneCount = mod.lessons.filter((l) => completedSet.has(l.id)).length;
            const modTotal = mod.lessons.length;
            const modAllDone = isModuleCompleted(mod.id, completedIds);

            return (
              <div
                key={mod.id}
                id={mod.id}
                className={`rounded-xl border overflow-hidden scroll-mt-6 ${
                  unlocked
                    ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                    : 'border-slate-200/70 dark:border-slate-800/70 bg-slate-50/70 dark:bg-slate-900/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded border ${
                          unlocked
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        Modül {mod.order}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${difficultyBadge(mod.difficulty)}`}>
                        {mod.difficulty}
                      </span>
                      {!unlocked && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-300/70 dark:border-amber-800">
                          <Lock className="w-3 h-3" />
                          Kilitli
                        </span>
                      )}
                      {modAllDone && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                          <CheckCircle2 className="w-3 h-3" />
                          Tamamlandı
                        </span>
                      )}
                      <span
                        className={`text-[11px] font-semibold ${
                          modAllDone
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {modDoneCount} / {modTotal} tamamlandı
                      </span>
                    </div>
                    <h2
                      className={`font-bold text-base leading-snug ${
                        unlocked
                          ? 'text-slate-900 dark:text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {mod.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80">
                    {!unlocked && prevMod && (
                      <div className="px-5 py-3 bg-amber-50/70 dark:bg-amber-950/25 flex items-center gap-2 text-xs text-amber-800 dark:text-amber-300">
                        <Lock className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          Modül {mod.order} kilidini açmak için önce{' '}
                          <strong>Modül {prevMod.order}: {prevMod.title}</strong>{' '}
                          içindeki tüm dersleri ve Modül Geçiş Görevini tamamla (Kalan:{' '}
                          <strong>{remainingPrevCount}</strong> ders).
                        </span>
                      </div>
                    )}

                    {mod.lessons.map((lesson) => {
                      const done = completedSet.has(lesson.id);
                      const rowContent = (
                        <>
                          <div className="flex items-center gap-3 min-w-0">
                            {!unlocked ? (
                              <Lock className="w-4 h-4 text-slate-400 dark:text-slate-600 shrink-0" />
                            ) : done ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                            ) : lesson.isModuleExam ? (
                              <Award className="w-5 h-5 text-indigo-500 shrink-0" />
                            ) : (
                              <Circle className="w-5 h-5 text-slate-300 dark:text-slate-700 group-hover:text-emerald-400 shrink-0 transition-colors" />
                            )}
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <p
                                  className={`text-sm font-medium truncate transition-colors ${
                                    unlocked
                                      ? 'text-slate-800 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-300'
                                      : 'text-slate-400 dark:text-slate-500'
                                  }`}
                                >
                                  <span className="font-mono text-xs text-slate-400 mr-1.5">
                                    {mod.order}.{lesson.order}
                                  </span>
                                  {lesson.title}
                                </p>
                                {lesson.isModuleExam && (
                                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                                    <Award className="w-2.5 h-2.5" />
                                    Modül Geçiş Görevi
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                                {lesson.functions.map((fn) => (
                                  <span
                                    key={fn}
                                    className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80"
                                  >
                                    {fn}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {unlocked ? (
                            <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                          ) : (
                            <span className="text-[11px] font-medium text-slate-400 dark:text-slate-600 shrink-0">
                              Kilitli
                            </span>
                          )}
                        </>
                      );

                      if (!unlocked) {
                        return (
                          <div
                            key={lesson.id}
                            className="px-5 py-3.5 flex items-center justify-between gap-4 opacity-65 cursor-not-allowed"
                          >
                            {rowContent}
                          </div>
                        );
                      }

                      return (
                        <Link
                          key={lesson.id}
                          to={`/ders/${lesson.id}`}
                          className={`group px-5 py-3.5 flex items-center justify-between gap-4 transition-colors ${
                            lesson.isModuleExam
                              ? 'bg-indigo-50/40 dark:bg-indigo-950/15 hover:bg-indigo-50 dark:hover:bg-indigo-950/30'
                              : 'hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20'
                          }`}
                        >
                          {rowContent}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

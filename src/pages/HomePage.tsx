import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Lock,
  Play,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ALL_LESSONS,
  CURRICULUM_MODULES,
  getResumeLesson,
  isModuleCompleted,
  isModuleUnlocked,
} from '../data/curriculum';

interface HomePageProps {
  completedIds: string[];
  activeLessonId: string;
}

export function HomePage({ completedIds, activeLessonId }: HomePageProps) {
  const completedSet = new Set(completedIds);
  const totalLessons = ALL_LESSONS.length;
  const completedCount = completedIds.length;
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const allDone = totalLessons > 0 && completedCount === totalLessons;
  const hasStarted = completedCount > 0;

  const { lesson: resumeLesson, module: resumeModule } = getResumeLesson(
    completedIds,
    activeLessonId
  );

  const difficultyBadge = (diff: string) =>
    diff === 'Başlangıç'
      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
      : diff === 'Orta'
        ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
        : 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300';

  const steps = [
    {
      num: '1',
      icon: BookOpen,
      title: 'Konuyu Oku',
      desc: 'Her derste kısa kavram özeti, İngilizce/Türkçe sözdizimi ve gerçek hayat örneğini gör.',
    },
    {
      num: '2',
      icon: Code2,
      title: 'Hücreye Formülü Yaz',
      desc: 'Kurulum olmadan, gerçek Calc hesaplama motoruna (; ayırıcılı) sahip etkileşimli tabloda pratik yap.',
    },
    {
      num: '3',
      icon: Sparkles,
      title: 'Anlık Test ve İpucu Al',
      desc: 'Ezbere değil formül mantığına göre doğrulama al; takıldığında 3 aşamalı ipuçlarını aç.',
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
        {/* Hero Section */}
        <section className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 sm:p-12 shadow-sm overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

          <div className="relative max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{CURRICULUM_MODULES.length} Modül • {totalLessons} Etkileşimli Ders • Noktalı Virgül (;) Sözdizimi</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              İzlemeden, kurulum yapmadan, tarayıcıda{' '}
              <span className="text-green-600 dark:text-green-400">gerçek formüller</span>{' '}
              yazarak LibreOffice Calc öğren.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Temel dört işlemden <code className="font-mono text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-emerald-700 dark:text-emerald-300">SUMIFS</code>,{' '}
              <code className="font-mono text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-emerald-700 dark:text-emerald-300">VLOOKUP</code> ve{' '}
              <code className="font-mono text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-emerald-700 dark:text-emerald-300">INDEX/MATCH</code>’e
              kadar her adımı gerçek hücrelerde çözerek ustalaş.
            </p>

            {/* Dynamic CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to={`/ders/${resumeLesson.id}`}
                className="inline-flex items-center gap-2.5 h-12 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-semibold shadow-sm shadow-emerald-600/25 transition-colors"
              >
                {allDone ? (
                  <Trophy className="w-4.5 h-4.5" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
                <span>
                  {allDone
                    ? 'Tüm Müfredatı Tamamladın — Tekrar Et'
                    : hasStarted
                      ? `Kaldığın Yerden Devam Et (Modül ${resumeModule.order} - Ders ${resumeLesson.order})`
                      : 'Öğrenmeye Başla'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/mufredat"
                className="inline-flex items-center gap-2 h-12 px-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Müfredat Haritası</span>
              </Link>
            </div>

            {/* Inline progress if started */}
            {hasStarted && (
              <div className="max-w-md pt-2 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>Genel İlerlemen</span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {completedCount} / {totalLessons} ders (%{progressPct})
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* How it works - 3 steps */}
        <section className="space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Nasıl Çalışır?
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Pasif video izlemek yerine aktif pratikle kalıcı LibreOffice Calc alışkanlığı kazan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                      Adım {step.num}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Curriculum Module Cards */}
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div className="space-y-1">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Müfredat Modülleri
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Kolaydan zora sıralanmış {CURRICULUM_MODULES.length} modül ve {totalLessons} uygulamalı ders.
              </p>
            </div>
            <Link
              to="/mufredat"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <span>Tüm ders listesini gör</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CURRICULUM_MODULES.map((mod) => {
              const unlocked = isModuleUnlocked(mod.id, completedIds);
              const modCompleted = mod.lessons.filter((l) => completedSet.has(l.id)).length;
              const modTotal = mod.lessons.length;
              const modPct = modTotal > 0 ? Math.round((modCompleted / modTotal) * 100) : 0;
              const modDone = isModuleCompleted(mod.id, completedIds);
              const fnTags = Array.from(new Set(mod.lessons.flatMap((l) => l.functions))).slice(0, 6);

              return (
                <Link
                  key={mod.id}
                  to={`/mufredat?modul=${mod.id}`}
                  className={`group rounded-xl border p-5 flex flex-col gap-3.5 transition-all ${
                    unlocked
                      ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-md hover:shadow-emerald-500/5'
                      : 'border-slate-200/70 dark:border-slate-800/70 bg-slate-50/70 dark:bg-slate-900/50 opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-bold ${
                        unlocked
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      MODÜL {mod.order}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {!unlocked && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-300/60 dark:border-amber-800">
                          <Lock className="w-2.5 h-2.5" />
                          Kilitli
                        </span>
                      )}
                      <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${difficultyBadge(mod.difficulty)}`}>
                        {mod.difficulty}
                      </span>
                      {modDone && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {fnTags.map((fn) => (
                      <span
                        key={fn}
                        className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80"
                      >
                        {fn}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="text-slate-500 dark:text-slate-400">
                        {unlocked
                          ? `${modCompleted} / ${modTotal} ders tamamlandı`
                          : `Modül ${mod.order - 1} tamamlanınca açılır`}
                      </span>
                      <span className="text-emerald-600 dark:text-emerald-400">%{modPct}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                        style={{ width: `${modPct}%` }}
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

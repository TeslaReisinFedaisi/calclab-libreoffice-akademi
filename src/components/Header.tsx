import {
  BookMarked,
  BookOpen,
  FileSpreadsheet,
  Home,
  Moon,
  Play,
  Sun,
  Table2,
  Trophy,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  completedCount: number;
  totalCount: number;
  resumeLessonId: string;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenGlossary: () => void;
}

export function Header({
  completedCount,
  totalCount,
  resumeLessonId,
  theme,
  onToggleTheme,
  onOpenGlossary,
}: HeaderProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isCurriculum = location.pathname === '/mufredat';
  const isLesson = location.pathname.startsWith('/ders/');
  const isSandbox = location.pathname === '/serbest';
  const allDone = totalCount > 0 && completedCount === totalCount;

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
      active
        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
    }`;

  return (
    <header className="h-14 shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 flex items-center justify-between gap-3 z-30">
      <div className="flex items-center gap-3 min-w-0">
        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <div className="w-8 h-8 rounded-lg bg-green-600 text-white flex items-center justify-center shadow-sm shadow-green-600/25 group-hover:bg-green-700 transition-colors">
            <Table2 className="w-4.5 h-4.5" />
          </div>
          <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white">
            Calc<span className="text-green-600 dark:text-green-400">Lab</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Ana menü">
          <Link to="/" className={navLinkClass(isHome)}>
            <Home className="w-3.5 h-3.5" />
            <span>Anasayfa</span>
          </Link>
          <Link to="/mufredat" className={navLinkClass(isCurriculum)}>
            <BookOpen className="w-3.5 h-3.5" />
            <span>Müfredat</span>
          </Link>
          <Link to={`/ders/${resumeLessonId}`} className={navLinkClass(isLesson)}>
            <Play className="w-3.5 h-3.5" />
            <span>Pratik</span>
          </Link>
          <Link to="/serbest" className={navLinkClass(isSandbox)}>
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Serbest Alan</span>
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenGlossary}
          title="Türkçe ↔ İngilizce Fonksiyon Sözlüğü"
          className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:border-indigo-300 dark:hover:border-indigo-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
        >
          <BookMarked className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span className="hidden sm:inline">Sözlük</span>
        </button>

        <Link
          to="/mufredat"
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
            allDone
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/60 dark:border-emerald-800 dark:text-emerald-300'
              : 'bg-slate-100 border-slate-200 text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700/70'
          }`}
        >
          <Trophy
            className={`w-3.5 h-3.5 ${
              allDone ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-500'
            }`}
          />
          <span>
            {completedCount} / {totalCount} Tamamlandı
          </span>
        </Link>

        <button
          type="button"
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
          aria-label={theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
          className="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-600" />
          )}
        </button>
      </div>
    </header>
  );
}

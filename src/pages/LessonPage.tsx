import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Lock, Play } from 'lucide-react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { FormulaAssistant } from '../components/FormulaAssistant';
import { FormulaBar } from '../components/FormulaBar';
import { LessonPanel } from '../components/LessonPanel';
import { SpreadsheetGrid } from '../components/SpreadsheetGrid';
import {
  getLessonById,
  getModuleForLesson,
  getNextLesson,
  getNextModule,
  getPrevLesson,
  getPrevModule,
  getRemainingLessonsInModule,
  getResumeLesson,
  isLessonUnlocked,
  isModuleCompleted,
} from '../data/curriculum';
import { parseA1, toA1 } from '../engine/cellAddress';
import { SpreadsheetEngine } from '../engine/spreadsheetEngine';
import { validateLesson } from '../engine/validator';
import type { CellCoord, GridData, TestResult } from '../types/lesson';

interface LessonPageProps {
  completedIds: string[];
  savedGrids: Record<string, GridData>;
  onActivateLesson: (lessonId: string) => void;
  onMarkCompleted: (lessonId: string) => void;
  onSaveGrid: (lessonId: string, grid: GridData) => void;
  onResetGrid: (lessonId: string) => void;
}

export function LessonPage({
  completedIds,
  savedGrids,
  onActivateLesson,
  onMarkCompleted,
  onSaveGrid,
  onResetGrid,
}: LessonPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const currentLesson = id ? getLessonById(id) : undefined;
  const currentModule = id ? getModuleForLesson(id) : undefined;
  const prevLesson = id ? getPrevLesson(id) : undefined;
  const nextLesson = id ? getNextLesson(id) : undefined;

  if (!currentLesson || !currentModule) {
    return <Navigate to="/mufredat" replace />;
  }

  const unlocked = isLessonUnlocked(currentLesson.id, completedIds);
  if (!unlocked) {
    const prevMod = getPrevModule(currentModule.id);
    const remainingInPrev = prevMod
      ? getRemainingLessonsInModule(prevMod.id, completedIds)
      : [];
    const { lesson: resumeLesson } = getResumeLesson(completedIds);

    return (
      <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
        <div className="max-w-lg w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 text-center space-y-5 shadow-sm">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Modül {currentModule.order} Henüz Kilitli
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              {currentLesson.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {prevMod
                ? `Bu modülün kilidini açmak için önce Modül ${prevMod.order}: "${prevMod.title}" içindeki tüm dersleri ve Modül Geçiş Görevini tamamlamalısın (Kalan: ${remainingInPrev.length} ders).`
                : 'Bu ders henüz kilitli. Önceki modülü tamamladığında otomatik olarak açılır.'}
            </p>
          </div>
          <div className="flex items-center justify-center gap-2.5 flex-wrap">
            <Link
              to={`/ders/${resumeLesson.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Kaldığın Yerden Devam Et</span>
            </Link>
            <Link
              to="/mufredat"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>Müfredat Haritası</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <LessonWorkspace
      key={currentLesson.id}
      currentLesson={currentLesson}
      currentModule={currentModule}
      prevLesson={prevLesson}
      nextLesson={nextLesson}
      completedIds={completedIds}
      isCompleted={completedIds.includes(currentLesson.id)}
      initialSavedGrid={savedGrids[currentLesson.id]}
      onActivateLesson={onActivateLesson}
      onMarkCompleted={onMarkCompleted}
      onSaveGrid={onSaveGrid}
      onResetGrid={onResetGrid}
      onNavigateLesson={(targetId) => navigate(`/ders/${targetId}`)}
    />
  );
}

interface LessonWorkspaceProps {
  currentLesson: NonNullable<ReturnType<typeof getLessonById>>;
  currentModule: NonNullable<ReturnType<typeof getModuleForLesson>>;
  prevLesson?: ReturnType<typeof getPrevLesson>;
  nextLesson?: ReturnType<typeof getNextLesson>;
  completedIds: string[];
  isCompleted: boolean;
  initialSavedGrid?: GridData;
  onActivateLesson: (lessonId: string) => void;
  onMarkCompleted: (lessonId: string) => void;
  onSaveGrid: (lessonId: string, grid: GridData) => void;
  onResetGrid: (lessonId: string) => void;
  onNavigateLesson: (targetId: string) => void;
}

function LessonWorkspace({
  currentLesson,
  currentModule,
  prevLesson,
  nextLesson,
  completedIds,
  isCompleted,
  initialSavedGrid,
  onActivateLesson,
  onMarkCompleted,
  onSaveGrid,
  onResetGrid,
  onNavigateLesson,
}: LessonWorkspaceProps) {
  const lockedSet = useMemo(
    () => new Set(currentLesson.lockedCells.map((c) => c.toUpperCase())),
    [currentLesson.lockedCells]
  );
  const targetSet = useMemo(
    () => new Set(currentLesson.targetCells.map((c) => c.toUpperCase())),
    [currentLesson.targetCells]
  );

  const engineRef = useRef<SpreadsheetEngine | null>(null);
  const [engineVersion, setEngineVersion] = useState(0);
  const [revision, setRevision] = useState(0);

  if (!engineRef.current) {
    engineRef.current = new SpreadsheetEngine(
      initialSavedGrid ?? currentLesson.initialGrid,
      12,
      8,
      currentLesson.cellFormats
    );
  }

  useEffect(() => {
    onActivateLesson(currentLesson.id);
    return () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, [currentLesson.id, onActivateLesson]);

  const bumpRevision = useCallback(() => {
    setRevision((v) => v + 1);
  }, []);

  const [selected, setSelected] = useState<CellCoord>(() => {
    const firstTarget = currentLesson.targetCells[0];
    return firstTarget ? parseA1(firstTarget) : { row: 0, col: 0 };
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const [testResults, setTestResults] = useState<TestResult[] | null>(null);

  const activeAddress = toA1(selected.row, selected.col);
  const isActiveLocked = lockedSet.has(activeAddress);
  const isActiveTarget = targetSet.has(activeAddress);
  const activeRawValue = engineRef.current
    ? engineRef.current.getRawValue(selected.row, selected.col)
    : '';

  const passedCellSet = useMemo(() => {
    const s = new Set<string>();
    testResults?.forEach((r) => {
      if (r.passed) s.add(r.cell.toUpperCase());
    });
    return s;
  }, [testResults]);

  const failedCellSet = useMemo(() => {
    const s = new Set<string>();
    testResults?.forEach((r) => {
      if (!r.passed) s.add(r.cell.toUpperCase());
    });
    return s;
  }, [testResults]);

  const handleStartEdit = useCallback(
    (initialOverride?: string) => {
      if (!engineRef.current || lockedSet.has(toA1(selected.row, selected.col))) {
        return;
      }
      setEditValue(
        initialOverride !== undefined
          ? initialOverride
          : engineRef.current.getRawValue(selected.row, selected.col)
      );
      setIsEditing(true);
    },
    [lockedSet, selected.col, selected.row]
  );

  const handleCommitEdit = useCallback(
    (moveDelta?: { dRow: number; dCol: number }) => {
      const engine = engineRef.current;
      if (!engine) return;
      const addr = toA1(selected.row, selected.col);
      if (!lockedSet.has(addr)) {
        engine.setCell(selected.row, selected.col, editValue);
        onSaveGrid(currentLesson.id, engine.exportGrid());
        bumpRevision();
      }
      setIsEditing(false);
      setEditValue('');
      if (moveDelta) {
        setSelected((prev) => ({
          row: Math.max(0, Math.min(engine.rowCount - 1, prev.row + moveDelta.dRow)),
          col: Math.max(0, Math.min(engine.colCount - 1, prev.col + moveDelta.dCol)),
        }));
      }
    },
    [bumpRevision, currentLesson.id, editValue, lockedSet, onSaveGrid, selected]
  );

  const handleCancelEdit = useCallback(() => {
    setIsEditing(false);
    setEditValue('');
  }, []);

  const handleClearCell = useCallback(
    (coord: CellCoord) => {
      const engine = engineRef.current;
      if (!engine) return;
      if (lockedSet.has(toA1(coord.row, coord.col))) return;
      engine.setCell(coord.row, coord.col, null);
      onSaveGrid(currentLesson.id, engine.exportGrid());
      bumpRevision();
    },
    [bumpRevision, currentLesson.id, lockedSet, onSaveGrid]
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
      onSaveGrid(currentLesson.id, engine.exportGrid());
      bumpRevision();
    },
    [bumpRevision, currentLesson.id, onSaveGrid]
  );

  const handleCheck = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;

    if (isEditing && !lockedSet.has(toA1(selected.row, selected.col))) {
      engine.setCell(selected.row, selected.col, editValue);
      onSaveGrid(currentLesson.id, engine.exportGrid());
      setIsEditing(false);
      setEditValue('');
      bumpRevision();
    }

    const results = validateLesson(engine, currentLesson);
    setTestResults(results);

    if (results.length > 0 && results.every((r) => r.passed)) {
      onMarkCompleted(currentLesson.id);
    }
  }, [
    bumpRevision,
    currentLesson,
    editValue,
    isEditing,
    lockedSet,
    onMarkCompleted,
    onSaveGrid,
    selected.col,
    selected.row,
  ]);

  const handleResetGrid = useCallback(() => {
    onResetGrid(currentLesson.id);
    engineRef.current?.destroy();
    engineRef.current = new SpreadsheetEngine(
      currentLesson.initialGrid,
      12,
      8,
      currentLesson.cellFormats
    );
    setEngineVersion((v) => v + 1);
    setIsEditing(false);
    setEditValue('');
    setTestResults(null);
    const firstTarget = currentLesson.targetCells[0];
    setSelected(firstTarget ? parseA1(firstTarget) : { row: 0, col: 0 });
    bumpRevision();
  }, [bumpRevision, currentLesson, onResetGrid]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleCheck();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleCheck]);

  const nextLessonUnlocked = nextLesson
    ? isLessonUnlocked(nextLesson.id, completedIds)
    : false;
  const nextModule = getNextModule(currentModule.id);
  const currentModuleAllDone = isModuleCompleted(currentModule.id, completedIds);
  const remainingInCurrentModule = getRemainingLessonsInModule(
    currentModule.id,
    completedIds
  );
  const nextIsInNextModule = Boolean(
    nextLesson && nextLesson.moduleId !== currentModule.id
  );

  let hasNextAction = false;
  let nextActionTargetId: string | undefined;
  let nextActionLabel = 'Sonraki Derse Geç';
  let nextLessonLockedFlag = false;
  let moduleJustUnlockedTitle: string | undefined;

  if (nextLesson && !nextIsInNextModule) {
    // Normal next lesson inside same module
    hasNextAction = true;
    nextActionTargetId = nextLesson.id;
    nextActionLabel = nextLesson.isModuleExam
      ? 'Modül Geçiş Görevine Geç'
      : 'Sonraki Derse Geç';
  } else if (nextIsInNextModule && nextLesson && nextModule) {
    if (currentModuleAllDone) {
      hasNextAction = true;
      nextActionTargetId = nextLesson.id;
      nextActionLabel = `Modül ${nextModule.order}’e Geç`;
      moduleJustUnlockedTitle = nextModule.title;
    } else if (remainingInCurrentModule.length > 0) {
      hasNextAction = true;
      nextActionTargetId = remainingInCurrentModule[0].id;
      nextActionLabel = `Kalan Derse Geç: ${remainingInCurrentModule[0].title}`;
      nextLessonLockedFlag = true;
    }
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
      {/* Breadcrumb bar */}
      <div className="shrink-0 h-10 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 px-4 flex items-center justify-between gap-3">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 min-w-0 overflow-hidden whitespace-nowrap"
        >
          <Link
            to="/"
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shrink-0"
          >
            Anasayfa
          </Link>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          <Link
            to="/mufredat"
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shrink-0"
          >
            Müfredat
          </Link>
          <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">/</span>
          <Link
            to={`/mufredat?modul=${currentModule.id}`}
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors hidden sm:inline truncate max-w-[200px]"
          >
            Modül {currentModule.order}: {currentModule.title}
          </Link>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">
            {currentLesson.title}
          </span>
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() => prevLesson && onNavigateLesson(prevLesson.id)}
            title={prevLesson ? `Önceki: ${prevLesson.title}` : 'İlk ders'}
            aria-label="Önceki ders"
            className="inline-flex items-center gap-1 h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Önceki</span>
          </button>
          <button
            type="button"
            disabled={!nextLesson || !nextLessonUnlocked}
            onClick={() => nextLesson && nextLessonUnlocked && onNavigateLesson(nextLesson.id)}
            title={
              !nextLesson
                ? 'Son ders'
                : !nextLessonUnlocked
                  ? `Modül ${currentModule.order} tamamlanmadan sonraki modüle geçilemez`
                  : `Sonraki: ${nextLesson.title}`
            }
            aria-label="Sonraki ders"
            className="inline-flex items-center gap-1 h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <span className="hidden md:inline">Sonraki</span>
            {nextLesson && !nextLessonUnlocked ? (
              <Lock className="w-3 h-3" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Split-screen workspace */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        <LessonPanel
          currentModule={currentModule}
          currentLesson={currentLesson}
          isCompleted={isCompleted}
          testResults={testResults}
          hasNextAction={hasNextAction}
          nextActionLabel={nextActionLabel}
          nextLessonLocked={nextLessonLockedFlag}
          moduleJustUnlockedTitle={moduleJustUnlockedTitle}
          remainingInModuleCount={remainingInCurrentModule.length}
          nextModuleOrder={nextModule?.order}
          onNextAction={() => nextActionTargetId && onNavigateLesson(nextActionTargetId)}
          onCheck={handleCheck}
          onResetGrid={handleResetGrid}
        />

        <section className="flex-1 flex flex-col min-w-0 min-h-[360px] lg:min-h-0 bg-white dark:bg-slate-900">
          <FormulaBar
            activeAddress={activeAddress}
            value={isEditing ? editValue : activeRawValue}
            isLocked={isActiveLocked}
            isTarget={isActiveTarget}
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
            lockedSet={lockedSet}
            targetSet={targetSet}
            passedCellSet={passedCellSet}
            failedCellSet={failedCellSet}
            onSelectCell={setSelected}
            onStartEdit={handleStartEdit}
            onEditChange={setEditValue}
            onCommitEdit={handleCommitEdit}
            onCancelEdit={handleCancelEdit}
            onClearCell={handleClearCell}
            onInsertReference={handleInsertReference}
            onFillRange={handleFillRange}
          />
        </section>
      </main>
    </div>
  );
}

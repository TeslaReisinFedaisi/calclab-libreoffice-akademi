import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { FunctionGlossaryDrawer } from './components/FunctionGlossaryDrawer';
import { Header } from './components/Header';
import { ALL_LESSONS, ALL_LESSON_IDS, getResumeLesson } from './data/curriculum';
import { useProgress } from './hooks/useProgress';
import { useTheme } from './hooks/useTheme';
import { CurriculumPage } from './pages/CurriculumPage';
import { HomePage } from './pages/HomePage';
import { LessonPage } from './pages/LessonPage';
import { SandboxPage } from './pages/SandboxPage';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  const {
    completedIds,
    activeLessonId,
    savedGrids,
    setActiveLessonId,
    markLessonCompleted,
    saveLessonGrid,
    resetLessonGrid,
    resetAllProgress,
    exportProgressJson,
    importProgressJson,
  } = useProgress(ALL_LESSONS[0].id, ALL_LESSON_IDS);

  const { lesson: resumeLesson } = getResumeLesson(completedIds, activeLessonId);

  return (
    <div className="h-screen flex flex-col bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <Header
        completedCount={completedIds.length}
        totalCount={ALL_LESSONS.length}
        resumeLessonId={resumeLesson.id}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenGlossary={() => setGlossaryOpen(true)}
      />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              completedIds={completedIds}
              activeLessonId={activeLessonId}
            />
          }
        />
        <Route
          path="/mufredat"
          element={
            <CurriculumPage
              completedIds={completedIds}
              onExportProgress={exportProgressJson}
              onImportProgress={importProgressJson}
              onResetAllProgress={resetAllProgress}
            />
          }
        />
        <Route
          path="/ders/:id"
          element={
            <LessonPage
              completedIds={completedIds}
              savedGrids={savedGrids}
              onActivateLesson={setActiveLessonId}
              onMarkCompleted={markLessonCompleted}
              onSaveGrid={saveLessonGrid}
              onResetGrid={resetLessonGrid}
            />
          }
        />
        <Route path="/serbest" element={<SandboxPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <FunctionGlossaryDrawer
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
      />
    </div>
  );
}

export default App;

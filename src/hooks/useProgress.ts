import { useCallback, useState } from 'react';
import type { GridData } from '../types/lesson';

const COMPLETED_KEY = 'calclab_completed_lessons';
const ACTIVE_KEY = 'calclab_active_lesson';
const GRIDS_KEY = 'calclab_grids';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
}

export function useProgress(defaultLessonId: string, validLessonIds: string[]) {
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    const stored = readJson<string[]>(COMPLETED_KEY, []);
    return Array.isArray(stored)
      ? stored.filter((id) => validLessonIds.includes(id))
      : [];
  });

  const [activeLessonId, setActiveLessonIdState] = useState<string>(() => {
    try {
      const stored = window.localStorage.getItem(ACTIVE_KEY);
      if (stored && validLessonIds.includes(stored)) {
        return stored;
      }
    } catch {
      // Ignore
    }
    return defaultLessonId;
  });

  const [savedGrids, setSavedGrids] = useState<Record<string, GridData>>(() =>
    readJson<Record<string, GridData>>(GRIDS_KEY, {})
  );

  const setActiveLessonId = useCallback((lessonId: string) => {
    setActiveLessonIdState(lessonId);
    try {
      window.localStorage.setItem(ACTIVE_KEY, lessonId);
    } catch {
      // Ignore
    }
  }, []);

  const markLessonCompleted = useCallback((lessonId: string) => {
    setCompletedIds((prev) => {
      if (prev.includes(lessonId)) return prev;
      const next = [...prev, lessonId];
      writeJson(COMPLETED_KEY, next);
      return next;
    });
  }, []);

  const saveLessonGrid = useCallback((lessonId: string, grid: GridData) => {
    setSavedGrids((prev) => {
      const next = { ...prev, [lessonId]: grid };
      writeJson(GRIDS_KEY, next);
      return next;
    });
  }, []);

  const resetLessonGrid = useCallback((lessonId: string) => {
    setSavedGrids((prev) => {
      const next = { ...prev };
      delete next[lessonId];
      writeJson(GRIDS_KEY, next);
      return next;
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setCompletedIds([]);
    setSavedGrids({});
    setActiveLessonIdState(defaultLessonId);
    try {
      window.localStorage.removeItem(COMPLETED_KEY);
      window.localStorage.removeItem(GRIDS_KEY);
      window.localStorage.setItem(ACTIVE_KEY, defaultLessonId);
    } catch {
      // Ignore
    }
  }, [defaultLessonId]);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(
      {
        version: 2,
        exportedAt: new Date().toISOString(),
        completedIds,
        activeLessonId,
        savedGrids,
      },
      null,
      2
    );
  }, [activeLessonId, completedIds, savedGrids]);

  const importProgressJson = useCallback(
    (rawJson: string): { ok: boolean; message: string } => {
      try {
        const parsed = JSON.parse(rawJson) as {
          completedIds?: unknown;
          activeLessonId?: unknown;
          savedGrids?: unknown;
        };
        if (!parsed || typeof parsed !== 'object') {
          return { ok: false, message: 'Geçersiz yedek dosyası formatı.' };
        }
        const nextCompleted = Array.isArray(parsed.completedIds)
          ? parsed.completedIds.filter(
              (id): id is string =>
                typeof id === 'string' && validLessonIds.includes(id)
            )
          : [];
        const nextActive =
          typeof parsed.activeLessonId === 'string' &&
          validLessonIds.includes(parsed.activeLessonId)
            ? parsed.activeLessonId
            : defaultLessonId;
        const nextGrids: Record<string, GridData> = {};
        if (parsed.savedGrids && typeof parsed.savedGrids === 'object') {
          for (const [k, v] of Object.entries(parsed.savedGrids as Record<string, unknown>)) {
            if (validLessonIds.includes(k) && Array.isArray(v)) {
              nextGrids[k] = v as GridData;
            }
          }
        }
        setCompletedIds(nextCompleted);
        setActiveLessonIdState(nextActive);
        setSavedGrids(nextGrids);
        writeJson(COMPLETED_KEY, nextCompleted);
        writeJson(GRIDS_KEY, nextGrids);
        window.localStorage.setItem(ACTIVE_KEY, nextActive);
        return {
          ok: true,
          message: `Yedek başarıyla yüklendi (${nextCompleted.length} tamamlanan ders).`,
        };
      } catch {
        return { ok: false, message: 'JSON dosyası okunamadı. Geçerli bir yedek seçin.' };
      }
    },
    [defaultLessonId, validLessonIds]
  );

  return {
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
  };
}

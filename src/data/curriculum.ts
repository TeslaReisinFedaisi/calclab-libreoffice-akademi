import type { CurriculumModule, Lesson } from '../types/lesson';
import { module1 } from './modules/module1';
import { module2 } from './modules/module2';
import { module3 } from './modules/module3';
import { module4 } from './modules/module4';
import { module5 } from './modules/module5';
import { module6 } from './modules/module6';
import { module7 } from './modules/module7';

export const CURRICULUM_MODULES: CurriculumModule[] = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
];

export const ALL_LESSONS: Lesson[] = CURRICULUM_MODULES.flatMap((m) => m.lessons);

export const ALL_LESSON_IDS: string[] = ALL_LESSONS.map((l) => l.id);

export function getLessonById(lessonId: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === lessonId);
}

export function getModuleById(moduleId: string): CurriculumModule | undefined {
  return CURRICULUM_MODULES.find((m) => m.id === moduleId);
}

export function getModuleForLesson(lessonId: string): CurriculumModule | undefined {
  return CURRICULUM_MODULES.find((m) => m.lessons.some((l) => l.id === lessonId));
}

export function getPrevModule(moduleId: string): CurriculumModule | undefined {
  const idx = CURRICULUM_MODULES.findIndex((m) => m.id === moduleId);
  if (idx <= 0) return undefined;
  return CURRICULUM_MODULES[idx - 1];
}

export function getNextModule(moduleId: string): CurriculumModule | undefined {
  const idx = CURRICULUM_MODULES.findIndex((m) => m.id === moduleId);
  if (idx === -1 || idx >= CURRICULUM_MODULES.length - 1) return undefined;
  return CURRICULUM_MODULES[idx + 1];
}

export function isModuleCompleted(moduleId: string, completedIds: string[]): boolean {
  const mod = getModuleById(moduleId);
  if (!mod || mod.lessons.length === 0) return false;
  const completedSet = new Set(completedIds);
  return mod.lessons.every((l) => completedSet.has(l.id));
}

export function getRemainingLessonsInModule(
  moduleId: string,
  completedIds: string[]
): Lesson[] {
  const mod = getModuleById(moduleId);
  if (!mod) return [];
  const completedSet = new Set(completedIds);
  return mod.lessons.filter((l) => !completedSet.has(l.id));
}

export function isModuleUnlocked(moduleId: string, completedIds: string[]): boolean {
  const idx = CURRICULUM_MODULES.findIndex((m) => m.id === moduleId);
  if (idx <= 0) return idx === 0;
  const prevMod = CURRICULUM_MODULES[idx - 1];
  return isModuleCompleted(prevMod.id, completedIds);
}

export function isLessonUnlocked(lessonId: string, completedIds: string[]): boolean {
  const mod = getModuleForLesson(lessonId);
  if (!mod) return false;
  return isModuleUnlocked(mod.id, completedIds);
}

export function getNextLesson(lessonId: string): Lesson | undefined {
  const idx = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  if (idx === -1 || idx >= ALL_LESSONS.length - 1) return undefined;
  return ALL_LESSONS[idx + 1];
}

export function getPrevLesson(lessonId: string): Lesson | undefined {
  const idx = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return undefined;
  return ALL_LESSONS[idx - 1];
}

export function getResumeLesson(
  completedIds: string[],
  activeLessonId?: string
): { lesson: Lesson; module: CurriculumModule } {
  const completedSet = new Set(completedIds);

  if (activeLessonId) {
    const active = getLessonById(activeLessonId);
    if (
      active &&
      !completedSet.has(active.id) &&
      isLessonUnlocked(active.id, completedIds)
    ) {
      return { lesson: active, module: getModuleForLesson(active.id)! };
    }
  }

  const firstUnlockedUncompleted = ALL_LESSONS.find(
    (l) => !completedSet.has(l.id) && isLessonUnlocked(l.id, completedIds)
  );
  if (firstUnlockedUncompleted) {
    return {
      lesson: firstUnlockedUncompleted,
      module: getModuleForLesson(firstUnlockedUncompleted.id)!,
    };
  }

  const fallback = ALL_LESSONS[0];
  return { lesson: fallback, module: getModuleForLesson(fallback.id)! };
}

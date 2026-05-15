import type { Course, PrerequisiteMap } from '../models/types';

export interface BFSResult {
  available: Course[];
  locked: Course[];
  completed: Course[];
  nextUnlocked: Course[];
  totalAvailableCredits: number;
  executionMs: number;
}

/**
 * BFS — Available Course Finder
 * Time:  O(V + E)
 * Space: O(V)
 */
export function findAvailableCourses(
  allCourses: Course[],
  completedIds: Set<number>,
  prerequisites: PrerequisiteMap
): BFSResult {
  const start = Date.now();
  const available: Course[] = [];
  const locked:    Course[] = [];
  const completed: Course[] = [];

  // Main pass
  for (const course of allCourses) {
    if (completedIds.has(course.id)) { completed.push(course); continue; }
    const reqs   = prerequisites[course.id] ?? [];
    const allMet = reqs.every(r => completedIds.has(r));
    if (allMet) available.push(course);
    else        locked.push(course);
  }

  // Preview pass: what unlocks if student takes all available now?
  const hypo = new Set([...completedIds, ...available.map(c => c.id)]);
  const nextUnlocked = locked.filter(course =>
    (prerequisites[course.id] ?? []).every(r => hypo.has(r))
  );

  return {
    available,
    locked,
    completed,
    nextUnlocked,
    totalAvailableCredits: available.reduce((s, c) => s + c.credits, 0),
    executionMs: Date.now() - start,
  };
}

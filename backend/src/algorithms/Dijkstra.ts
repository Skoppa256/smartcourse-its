import type { Course, AdjacencyList, PrerequisiteMap } from '../models/types';

export interface SemesterPlan {
  semesterNumber: number;
  courses: Course[];
  totalCredits: number;
}

export interface DijkstraResult {
  semesterPlan: SemesterPlan[];
  totalSemesters: number;
  remainingCredits: number;
  totalPlannedCredits: number;
  distMap: Record<number, number>;
  executionMs: number;
}

const GRADUATION_SKS = 144;

/**
 * Dijkstra — Fastest Graduation Path
 * dist[v] = earliest semester course v can be taken
 * Relaxation: dist[v] = max(dist[prereqs of v]) + 1
 * Stops scheduling once 144 SKS is reached.
 * Time:  O(V² + E) — array-based PQ (sufficient for V=77; use binary heap for larger V)
 * Space: O(V)
 */
export function findFastestGraduationPath(
  allCourses: Course[],
  completedIds: Set<number>,
  graph: AdjacencyList,
  prerequisites: PrerequisiteMap,
  maxCreditsPerSemester = 24
): DijkstraResult {
  const start = Date.now();

  // Credits already completed
  const completedCredits = allCourses
    .filter(c => completedIds.has(c.id))
    .reduce((s, c) => s + c.credits, 0);

  const creditsStillNeeded = Math.max(0, GRADUATION_SKS - completedCredits);

  // Initialize distances
  const dist: Record<number, number> = {};
  allCourses.forEach(c => {
    dist[c.id] = completedIds.has(c.id) ? 0 : Infinity;
  });

  // Min-priority queue sorted ascending by distance
  type PQ = [number, number]; // [dist, courseId]
  const pq: PQ[] = [];
  const push = (item: PQ) => {
    pq.push(item);
    for (let i = pq.length - 1; i > 0 && pq[i][0] < pq[i - 1][0]; i--)
      [pq[i], pq[i - 1]] = [pq[i - 1], pq[i]];
  };

  // Seed: completed = dist 0
  completedIds.forEach(id => push([0, id]));

  // Seed: courses with no prerequisites = dist 1
  allCourses.forEach(c => {
    if (!completedIds.has(c.id) && (prerequisites[c.id] ?? []).length === 0) {
      dist[c.id] = 1;
      push([1, c.id]);
    }
  });

  const visited = new Set<number>();

  // Dijkstra main loop
  while (pq.length > 0) {
    const [, u] = pq.shift()!;
    if (visited.has(u)) continue;
    visited.add(u);

    for (const v of (graph[u] ?? [])) {
      if (visited.has(v)) continue;
      const prereqs  = prerequisites[v] ?? [];
      const earliest = prereqs.reduce((mx, r) => Math.max(mx, dist[r] ?? Infinity), 0) + 1;
      if (earliest < dist[v]) { dist[v] = earliest; push([earliest, v]); }
    }
  }

  // Sort remaining courses by earliest semester, prioritize wajib over pilihan
  const remaining = allCourses
    .filter(c => !completedIds.has(c.id) && dist[c.id] !== Infinity)
    .sort((a, b) => {
      if (dist[a.id] !== dist[b.id]) return dist[a.id] - dist[b.id];
      // within same semester: wajib first, then by credits descending
      if (a.type !== b.type) return a.type === 'wajib' ? -1 : 1;
      return b.credits - a.credits;
    });

  // Fill semester buckets, stopping once we reach 144 SKS total
  const buckets: Record<number, Course[]> = {};
  let plannedCredits = 0;

  for (const course of remaining) {
    // Stop if we've already planned enough credits to graduate
    if (plannedCredits >= creditsStillNeeded) break;

    let s = dist[course.id];

    // Find the earliest semester with room under the credit cap
    while (true) {
      const used = (buckets[s] ?? []).reduce((x, c) => x + c.credits, 0);
      if (used + course.credits <= maxCreditsPerSemester) {
        if (!buckets[s]) buckets[s] = [];
        buckets[s].push(course);
        plannedCredits += course.credits;
        break;
      }
      s++;
    }
  }

  // Stabilization: when credit overflow bumps a course to a later semester,
  // its dependents may still be scheduled in the original (earlier) semester.
  // Repeat until no course shares a semester with an uncompleted prerequisite.
  let changed = true;
  while (changed) {
    changed = false;
    for (const [semStr, semCourses] of Object.entries(buckets)) {
      const sem = +semStr;
      for (const course of [...semCourses]) {
        const unmetPrereqs = (prerequisites[course.id] ?? []).filter(pid => !completedIds.has(pid));
        let latestPrereqSem = 0;
        for (const pid of unmetPrereqs) {
          for (const [pSemStr, pCourses] of Object.entries(buckets)) {
            if (pCourses.some(c => c.id === pid)) {
              latestPrereqSem = Math.max(latestPrereqSem, +pSemStr);
              break;
            }
          }
        }
        if (latestPrereqSem >= sem) {
          buckets[sem] = buckets[sem].filter(c => c.id !== course.id);
          let target = latestPrereqSem + 1;
          while ((buckets[target] ?? []).reduce((x, c) => x + c.credits, 0) + course.credits > maxCreditsPerSemester) target++;
          if (!buckets[target]) buckets[target] = [];
          buckets[target].push(course);
          changed = true;
          break;
        }
      }
      if (changed) break;
    }
  }

  const plan = Object.entries(buckets)
    .sort(([a], [b]) => +a - +b)
    .map(([sem, cs]) => ({
      semesterNumber: +sem,
      courses: cs,
      totalCredits: cs.reduce((s, c) => s + c.credits, 0),
    }));

  return {
    semesterPlan: plan,
    totalSemesters: plan.length,
    remainingCredits: creditsStillNeeded,
    totalPlannedCredits: plannedCredits,
    distMap: dist,
    executionMs: Date.now() - start,
  };
}
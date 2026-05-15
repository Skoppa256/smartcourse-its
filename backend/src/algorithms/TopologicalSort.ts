import type { Course, AdjacencyList, PrerequisiteMap } from '../models/types';

export interface TopoResult {
  order: Course[];
  levels: Course[][];
  executionMs: number;
  isValid: boolean;
  cycleDetected: boolean;
}

/**
 * Topological Sort — Kahn's Algorithm (BFS-based)
 * Time:  O(V + E)
 * Space: O(V)
 */
export function topologicalSort(
  courses: Course[],
  graph: AdjacencyList,
  prerequisites: PrerequisiteMap,
  completedIds: Set<number> = new Set()
): TopoResult {
  const start = Date.now();

  // Step 1: in-degree = number of unmet prerequisites
  const inDegree: Record<number, number> = {};
  courses.forEach(c => {
    inDegree[c.id] = (prerequisites[c.id] ?? []).filter(
      r => !completedIds.has(r)
    ).length;
  });

  // Step 2: seed queue with all in-degree-0 non-completed courses
  let queue = courses
    .filter(c => !completedIds.has(c.id) && inDegree[c.id] === 0)
    .map(c => c.id);

  const courseMap = new Map(courses.map(c => [c.id, c]));
  const order: Course[]    = [];
  const levels: Course[][] = [];

  // Step 3: BFS level by level
  while (queue.length > 0) {
    const level = queue.map(id => courseMap.get(id)!);
    levels.push(level);
    order.push(...level);

    const next: number[] = [];
    for (const u of queue) {
      for (const v of (graph[u] ?? [])) {
        if (completedIds.has(v)) continue;
        inDegree[v]--;
        if (inDegree[v] === 0) next.push(v);
      }
    }
    queue = next;
  }

  const expected = courses.filter(c => !completedIds.has(c.id)).length;
  const cycleDetected = order.length < expected;

  return {
    order,
    levels,
    executionMs: Date.now() - start,
    isValid: !cycleDetected,
    cycleDetected,
  };
}

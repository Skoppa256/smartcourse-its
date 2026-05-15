import { findFastestGraduationPath } from '../algorithms/Dijkstra';
import type { Course, AdjacencyList, PrerequisiteMap } from '../models/types';

function mkCourse(id: number, credits = 3): Course {
  return { id, code: `MK${id}`, name: `Course ${id}`, credits, semester: 1, type: 'wajib' };
}

function build(courses: Course[], edges: [number, number][]) {
  const graph: AdjacencyList       = {};
  const prerequisites: PrerequisiteMap = {};
  courses.forEach(c => { graph[c.id] = []; prerequisites[c.id] = []; });
  edges.forEach(([from, to]) => { graph[from].push(to); prerequisites[to].push(from); });
  return { graph, prerequisites };
}

describe('Dijkstra — findFastestGraduationPath', () => {

  describe('linear chain 1→2→3, none completed', () => {
    const courses = [1, 2, 3].map(id => mkCourse(id));
    const { graph, prerequisites } = build(courses, [[1,2],[2,3]]);
    const r = findFastestGraduationPath(courses, new Set(), graph, prerequisites, 24);

    it('3 semesters', () => expect(r.totalSemesters).toBe(3));
    it('each semester has 1 course', () => r.semesterPlan.forEach(s => expect(s.courses).toHaveLength(1)));
    it('semester 1 = course 1', () => expect(r.semesterPlan[0].courses[0].id).toBe(1));
    it('distMap[1]=1, [2]=2, [3]=3', () => {
      expect(r.distMap[1]).toBe(1);
      expect(r.distMap[2]).toBe(2);
      expect(r.distMap[3]).toBe(3);
    });
  });

  describe('course 1 already completed', () => {
    const courses = [1, 2, 3].map(id => mkCourse(id));
    const { graph, prerequisites } = build(courses, [[1,2],[2,3]]);
    const r = findFastestGraduationPath(courses, new Set([1]), graph, prerequisites, 24);

    it('only 2 semesters remaining', () => expect(r.totalSemesters).toBe(2));
    it('course 1 not in plan', () => {
      const ids = r.semesterPlan.flatMap(s => s.courses.map(c => c.id));
      expect(ids).not.toContain(1);
    });
  });

  describe('credit cap overflow', () => {
    const courses = [1, 2, 3, 4].map(id => mkCourse(id, 7)); // 4 × 7 SKS
    const { graph, prerequisites } = build(courses, []);      // all independent
    const r = findFastestGraduationPath(courses, new Set(), graph, prerequisites, 21);

    it('no semester exceeds cap (21 SKS)', () =>
      r.semesterPlan.forEach(s => expect(s.totalCredits).toBeLessThanOrEqual(21)));
    it('all 4 courses planned', () => {
      const ids = r.semesterPlan.flatMap(s => s.courses.map(c => c.id)).sort();
      expect(ids).toEqual([1, 2, 3, 4]);
    });
  });

  describe('parallel independent chains', () => {
    // chain1: 1→2,  chain2: 3→4 — both run in parallel
    const courses = [1, 2, 3, 4].map(id => mkCourse(id));
    const { graph, prerequisites } = build(courses, [[1,2],[3,4]]);
    const r = findFastestGraduationPath(courses, new Set(), graph, prerequisites, 24);

    it('finishes in 2 semesters (parallelism)', () => expect(r.totalSemesters).toBeLessThanOrEqual(2));
  });

  describe('all courses already completed', () => {
    const courses = [1, 2].map(id => mkCourse(id));
    const { graph, prerequisites } = build(courses, [[1,2]]);
    const r = findFastestGraduationPath(courses, new Set([1, 2]), graph, prerequisites, 24);

    it('0 semesters remaining',      () => expect(r.totalSemesters).toBe(0));
    it('0 credits planned to take',  () => expect(r.totalPlannedCredits).toBe(0));
  });

  describe('credit overflow cascade — prereq and dependent must not share a semester', () => {
    // A1–A4: 7 SKS each, all independent (dist=1). Cap=21 → only 3 fit in sem 1.
    // A4 overflows to sem 2. B (7 SKS) depends on all four → must go to sem 3, not sem 2.
    const courses = [1, 2, 3, 4, 5].map(id => mkCourse(id, 7));
    const { graph, prerequisites } = build(courses, [[1,5],[2,5],[3,5],[4,5]]);
    const r = findFastestGraduationPath(courses, new Set(), graph, prerequisites, 21);

    it('course 5 (B) is in a later semester than course 4 (A4)', () => {
      const semOf = (id: number) => r.semesterPlan.find(s => s.courses.some(c => c.id === id))?.semesterNumber ?? -1;
      expect(semOf(5)).toBeGreaterThan(semOf(4));
    });
    it('no semester exceeds cap', () =>
      r.semesterPlan.forEach(s => expect(s.totalCredits).toBeLessThanOrEqual(21)));
  });

  it('tracks executionMs', () => {
    const courses = [1, 2].map(id => mkCourse(id));
    const { graph, prerequisites } = build(courses, [[1,2]]);
    const r = findFastestGraduationPath(courses, new Set(), graph, prerequisites, 24);
    expect(r.executionMs).toBeGreaterThanOrEqual(0);
  });
});

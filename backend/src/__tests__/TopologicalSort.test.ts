import { topologicalSort } from '../algorithms/TopologicalSort';
import type { Course, AdjacencyList, PrerequisiteMap } from '../models/types';

function mkCourse(id: number, sem = 1): Course {
  return { id, code: `MK${id}`, name: `Course ${id}`, credits: 3, semester: sem, type: 'wajib' };
}

function build(courses: Course[], edges: [number, number][]) {
  const graph: AdjacencyList       = {};
  const prerequisites: PrerequisiteMap = {};
  courses.forEach(c => { graph[c.id] = []; prerequisites[c.id] = []; });
  edges.forEach(([from, to]) => { graph[from].push(to); prerequisites[to].push(from); });
  return { graph, prerequisites };
}

describe('TopologicalSort — Kahn\'s Algorithm', () => {

  describe('linear chain A→B→C', () => {
    const courses = [1, 2, 3].map(mkCourse);
    const { graph, prerequisites } = build(courses, [[1, 2], [2, 3]]);
    const r = topologicalSort(courses, graph, prerequisites);

    it('is valid', () => expect(r.isValid).toBe(true));
    it('no cycle', () => expect(r.cycleDetected).toBe(false));
    it('has 3 courses', () => expect(r.order).toHaveLength(3));
    it('1 before 2', () => expect(r.order.findIndex(c => c.id === 1)).toBeLessThan(r.order.findIndex(c => c.id === 2)));
    it('2 before 3', () => expect(r.order.findIndex(c => c.id === 2)).toBeLessThan(r.order.findIndex(c => c.id === 3)));
  });

  describe('diamond DAG: A→B, A→C, B→D, C→D', () => {
    const courses = [1, 2, 3, 4].map(mkCourse);
    const { graph, prerequisites } = build(courses, [[1,2],[1,3],[2,4],[3,4]]);
    const r = topologicalSort(courses, graph, prerequisites);

    it('is valid', () => expect(r.isValid).toBe(true));
    it('1 before 2 and 3', () => {
      const i1 = r.order.findIndex(c => c.id === 1);
      expect(i1).toBeLessThan(r.order.findIndex(c => c.id === 2));
      expect(i1).toBeLessThan(r.order.findIndex(c => c.id === 3));
    });
    it('2 and 3 before 4', () => {
      const i4 = r.order.findIndex(c => c.id === 4);
      expect(r.order.findIndex(c => c.id === 2)).toBeLessThan(i4);
      expect(r.order.findIndex(c => c.id === 3)).toBeLessThan(i4);
    });
    it('4 is in last level', () => {
      const last = r.levels[r.levels.length - 1];
      expect(last.some(c => c.id === 4)).toBe(true);
    });
  });

  describe('cycle detection: A→B→C→A', () => {
    const courses = [1, 2, 3].map(mkCourse);
    const { graph, prerequisites } = build(courses, [[1,2],[2,3],[3,1]]);
    const r = topologicalSort(courses, graph, prerequisites);

    it('detects cycle', () => expect(r.cycleDetected).toBe(true));
    it('isValid is false', () => expect(r.isValid).toBe(false));
    it('result shorter than total', () => expect(r.order.length).toBeLessThan(3));
  });

  describe('no edges — all independent', () => {
    const courses = [1, 2, 3, 4].map(mkCourse);
    const { graph, prerequisites } = build(courses, []);
    const r = topologicalSort(courses, graph, prerequisites);

    it('is valid', () => expect(r.isValid).toBe(true));
    it('all 4 courses present', () => expect(r.order).toHaveLength(4));
    it('single level', () => expect(r.levels).toHaveLength(1));
  });

  describe('completed courses excluded', () => {
    const courses = [1, 2, 3].map(mkCourse);
    const { graph, prerequisites } = build(courses, [[1,2],[2,3]]);
    const r = topologicalSort(courses, graph, prerequisites, new Set([1]));

    it('course 1 not in result', () => expect(r.order.some(c => c.id === 1)).toBe(false));
    it('2 remaining courses', () => expect(r.order).toHaveLength(2));
    it('2 before 3', () => expect(r.order.findIndex(c => c.id === 2)).toBeLessThan(r.order.findIndex(c => c.id === 3)));
  });

  it('tracks executionMs', () => {
    const courses = [1, 2].map(mkCourse);
    const { graph, prerequisites } = build(courses, [[1, 2]]);
    expect(topologicalSort(courses, graph, prerequisites).executionMs).toBeGreaterThanOrEqual(0);
  });

  it('single node', () => {
    const courses = [mkCourse(1)];
    const { graph, prerequisites } = build(courses, []);
    const r = topologicalSort(courses, graph, prerequisites);
    expect(r.isValid).toBe(true);
    expect(r.order).toHaveLength(1);
  });
});

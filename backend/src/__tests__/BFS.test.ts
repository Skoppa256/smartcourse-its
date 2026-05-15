import { findAvailableCourses } from '../algorithms/BFS';
import type { Course, PrerequisiteMap } from '../models/types';

function mkCourse(id: number, credits = 3): Course {
  return { id, code: `MK${id}`, name: `Course ${id}`, credits, semester: 1, type: 'wajib' };
}

describe('BFS — findAvailableCourses', () => {

  describe('no completed courses', () => {
    const courses = [1, 2, 3].map(id => mkCourse(id));
    const prereqs: PrerequisiteMap = { 1: [], 2: [1], 3: [2] };
    const r = findAvailableCourses(courses, new Set(), prereqs);

    it('only course 1 available', () => { expect(r.available).toHaveLength(1); expect(r.available[0].id).toBe(1); });
    it('courses 2 and 3 locked',  () => expect(r.locked).toHaveLength(2));
    it('completed is empty',      () => expect(r.completed).toHaveLength(0));
    it('course 2 in nextUnlocked',() => expect(r.nextUnlocked.some(c => c.id === 2)).toBe(true));
  });

  describe('course 1 completed', () => {
    const courses = [1, 2, 3, 4].map(id => mkCourse(id));
    const prereqs: PrerequisiteMap = { 1: [], 2: [1], 3: [1], 4: [2, 3] };
    const r = findAvailableCourses(courses, new Set([1]), prereqs);

    it('courses 2 and 3 available', () => {
      expect(r.available.some(c => c.id === 2)).toBe(true);
      expect(r.available.some(c => c.id === 3)).toBe(true);
    });
    it('course 4 still locked', () => expect(r.locked.some(c => c.id === 4)).toBe(true));
    it('course 4 in nextUnlocked', () => expect(r.nextUnlocked.some(c => c.id === 4)).toBe(true));
  });

  describe('all prerequisites met', () => {
    const courses = [1, 2, 3].map(id => mkCourse(id));
    const prereqs: PrerequisiteMap = { 1: [], 2: [], 3: [1, 2] };
    const r = findAvailableCourses(courses, new Set([1, 2]), prereqs);

    it('course 3 available', () => expect(r.available.some(c => c.id === 3)).toBe(true));
    it('nothing locked',     () => expect(r.locked).toHaveLength(0));
  });

  describe('all courses completed', () => {
    const courses = [1, 2, 3].map(id => mkCourse(id));
    const prereqs: PrerequisiteMap = { 1: [], 2: [1], 3: [2] };
    const r = findAvailableCourses(courses, new Set([1, 2, 3]), prereqs);

    it('available is empty', () => expect(r.available).toHaveLength(0));
    it('locked is empty',    () => expect(r.locked).toHaveLength(0));
    it('all 3 completed',    () => expect(r.completed).toHaveLength(3));
  });

  describe('credit total', () => {
    const courses = [mkCourse(1, 3), mkCourse(2, 4), mkCourse(3, 2)];
    const prereqs: PrerequisiteMap = { 1: [], 2: [], 3: [1] };
    const r = findAvailableCourses(courses, new Set(), prereqs);

    it('totalAvailableCredits = 7 (courses 1+2)', () => expect(r.totalAvailableCredits).toBe(7));
  });

  describe('partial prerequisites not met', () => {
    const courses = [1, 2, 3].map(id => mkCourse(id));
    const prereqs: PrerequisiteMap = { 1: [], 2: [], 3: [1, 2] };
    const r = findAvailableCourses(courses, new Set([1]), prereqs); // only 1 done, 3 needs 1+2

    it('course 3 stays locked',     () => expect(r.locked.some(c => c.id === 3)).toBe(true));
    it('course 3 not in available', () => expect(r.available.some(c => c.id === 3)).toBe(false));
  });

  it('tracks executionMs', () => {
    const courses = [mkCourse(1), mkCourse(2)];
    const prereqs: PrerequisiteMap = { 1: [], 2: [1] };
    expect(findAvailableCourses(courses, new Set(), prereqs).executionMs).toBeGreaterThanOrEqual(0);
  });
});

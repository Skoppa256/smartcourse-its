import { Request, Response } from 'express';
import { buildGraph, COURSES } from '../models/curriculum';
import { topologicalSort } from '../algorithms/TopologicalSort';
import { findAvailableCourses } from '../algorithms/BFS';
import { findFastestGraduationPath } from '../algorithms/Dijkstra';

const graphData = buildGraph();

// Parse completed IDs from request body
function getCompletedIds(body: any): Set<number> {
  const ids: number[] = body.completed_course_ids ?? [];
  return new Set(ids.filter(id => typeof id === 'number'));
}

// GET /api/courses
export function getCourses(_req: Request, res: Response): void {
  res.json({ success: true, courses: COURSES, total: COURSES.length });
}

// GET /api/courses/graph
export function getGraph(_req: Request, res: Response): void {
  const { courses, prerequisites } = graphData;
  const edges: { course_id: number; requires_id: number }[] = [];
  courses.forEach(c => {
    (prerequisites[c.id] ?? []).forEach(reqId => {
      edges.push({ course_id: c.id, requires_id: reqId });
    });
  });
  res.json({ success: true, nodes: courses, edges });
}

// GET /api/courses/:id
export function getCourseById(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  const course = COURSES.find(c => c.id === id);
  if (!course) { res.status(404).json({ success: false, error: 'Course not found' }); return; }
  const { prerequisites, graph } = graphData;
  const requires   = (prerequisites[id] ?? []).map(rid => COURSES.find(c => c.id === rid)!).filter(Boolean);
  const requiredBy = (graph[id] ?? []).map(did => COURSES.find(c => c.id === did)!).filter(Boolean);
  res.json({ success: true, course, requires, requiredBy });
}

// POST /api/algorithm/available
export function available(req: Request, res: Response): void {
  const completedIds = getCompletedIds(req.body);
  const { courses, prerequisites } = graphData;
  const result = findAvailableCourses(courses, completedIds, prerequisites);
  res.json({ success: true, ...result });
}

// POST /api/algorithm/topological
export function topological(req: Request, res: Response): void {
  const completedIds = getCompletedIds(req.body);
  const { courses, graph, prerequisites } = graphData;
  const result = topologicalSort(courses, graph, prerequisites, completedIds);
  res.json({ success: true, ...result });
}

// POST /api/algorithm/fastest-path
export function fastestPath(req: Request, res: Response): void {
  const completedIds = getCompletedIds(req.body);
  const maxCredits   = Number(req.body.max_credits_per_semester ?? 24);
  const { courses, graph, prerequisites } = graphData;
  const result = findFastestGraduationPath(courses, completedIds, graph, prerequisites, maxCredits);
  res.json({ success: true, ...result });
}

// POST /api/algorithm/validate-plan
export function validatePlan(req: Request, res: Response): void {
  const { plan } = req.body as { plan: { semester: number; course_ids: number[] }[] };
  if (!plan) { res.status(400).json({ success: false, error: 'plan required' }); return; }
  const { prerequisites } = graphData;
  const taken = new Set<number>();
  const errors: string[] = [];
  for (const sem of plan.sort((a, b) => a.semester - b.semester)) {
    for (const cId of sem.course_ids) {
      const missing = (prerequisites[cId] ?? []).filter(r => !taken.has(r));
      if (missing.length > 0)
        errors.push(`Course ${cId} in semester ${sem.semester} missing prereqs: ${missing.join(', ')}`);
    }
    sem.course_ids.forEach(id => taken.add(id));
  }
  res.json({ success: true, valid: errors.length === 0, errors });
}

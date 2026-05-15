import axios from 'axios';
import type { BFSResult, TopoResult, DijkstraResult, GraphData } from './types';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

export const coursesAPI = {
  getAll:  ()       => api.get('/courses').then(r => r.data),
  getById: (id: number) => api.get(`/courses/${id}`).then(r => r.data),
  getGraph: (): Promise<{ success: boolean } & GraphData> =>
    api.get('/courses/graph').then(r => r.data),
};

export const algorithmAPI = {
  getAvailable: (completedIds: number[]): Promise<{ success: boolean } & BFSResult> =>
    api.post('/algorithm/available', { completed_course_ids: completedIds }).then(r => r.data),

  getTopological: (completedIds: number[]): Promise<{ success: boolean } & TopoResult> =>
    api.post('/algorithm/topological', { completed_course_ids: completedIds }).then(r => r.data),

  getFastestPath: (completedIds: number[], maxCredits = 24): Promise<{ success: boolean } & DijkstraResult> =>
    api.post('/algorithm/fastest-path', {
      completed_course_ids: completedIds,
      max_credits_per_semester: maxCredits,
    }).then(r => r.data),
};

export default api;

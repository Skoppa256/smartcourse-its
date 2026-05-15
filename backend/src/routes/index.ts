import { Router } from 'express';
import {
  getCourses, getGraph, getCourseById,
  available, topological, fastestPath, validatePlan,
} from '../controllers/AlgorithmController';

const router = Router();

// Courses
router.get('/courses',        getCourses);
router.get('/courses/graph',  getGraph);
router.get('/courses/:id',    getCourseById);

// Algorithms
router.post('/algorithm/available',      available);
router.post('/algorithm/topological',    topological);
router.post('/algorithm/fastest-path',   fastestPath);
router.post('/algorithm/validate-plan',  validatePlan);

export default router;

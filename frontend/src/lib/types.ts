export interface Course {
  id: number;
  code: string;
  name: string;
  credits: number;
  semester: number;
  type: 'wajib' | 'pilihan';
  description?: string;
}

export interface SemesterPlan {
  semesterNumber: number;
  courses: Course[];
  totalCredits: number;
}

export interface BFSResult {
  available: Course[];
  locked: Course[];
  completed: Course[];
  nextUnlocked: Course[];
  totalAvailableCredits: number;
  executionMs: number;
}

export interface TopoResult {
  order: Course[];
  levels: Course[][];
  executionMs: number;
  isValid: boolean;
  cycleDetected: boolean;
}

export interface DijkstraResult {
  semesterPlan: SemesterPlan[];
  totalSemesters: number;
  remainingCredits: number;
  distMap: Record<number, number>;
  executionMs: number;
}

export interface GraphData {
  nodes: Course[];
  edges: { course_id: number; requires_id: number }[];
}

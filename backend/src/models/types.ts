export interface Course {
  id: number;
  code: string;
  name: string;
  credits: number;
  semester: number;
  type: 'wajib' | 'pilihan';
  description?: string;
}

export type AdjacencyList   = Record<number, number[]>;
export type PrerequisiteMap = Record<number, number[]>;

export interface GraphData {
  courses: Course[];
  courseMap: Map<number, Course>;
  graph: AdjacencyList;
  prerequisites: PrerequisiteMap;
}

'use client';
import ReactFlow, { Background, Controls, MiniMap, Node, Edge, MarkerType } from 'reactflow';
import 'reactflow/dist/style.css';
import type { GraphData } from '@/lib/types';

interface Props { data: GraphData; completedIds?: Set<number>; }

const SEM_BG: Record<number, string> = {
  1: '#dbeafe', 2: '#bfdbfe',
  3: '#fef9c3', 4: '#fde68a',
  5: '#dcfce7', 6: '#bbf7d0',
  7: '#f3e8ff', 8: '#e9d5ff',
};
const SEM_BORDER: Record<number, string> = {
  1: '#93c5fd', 2: '#60a5fa',
  3: '#fcd34d', 4: '#f59e0b',
  5: '#6ee7b7', 6: '#34d399',
  7: '#c4b5fd', 8: '#a78bfa',
};

const COL_GAP = 240, ROW_GAP = 80, NODE_W = 190, NODE_H = 65;

export default function CurriculumGraph({ data, completedIds = new Set() }: Props) {
  const bySem: Record<number, typeof data.nodes> = {};
  data.nodes.forEach(c => { if (!bySem[c.semester]) bySem[c.semester] = []; bySem[c.semester].push(c); });

  const nodes: Node[] = data.nodes.map(course => {
    const group = bySem[course.semester];
    const idx   = group.findIndex(c => c.id === course.id);
    const done  = completedIds.has(course.id);
    return {
      id:       String(course.id),
      position: { x: (course.semester - 1) * COL_GAP, y: idx * ROW_GAP },
      data: {
        label: (
          <div style={{ textAlign: 'left', padding: '2px 4px' }}>
            <div style={{ fontSize: 9, color: '#94a3b8', fontFamily: 'monospace' }}>{course.code}</div>
            <div style={{ fontSize: 10, fontWeight: 600, color: '#1e293b', lineHeight: 1.3 }}>{course.name}</div>
            <div style={{ fontSize: 9, color: '#94a3b8' }}>{course.credits} SKS</div>
          </div>
        ),
      },
      style: {
        background: done ? '#dcfce7' : (SEM_BG[course.semester] ?? '#f8fafc'),
        border:     `1.5px solid ${done ? '#86efac' : (SEM_BORDER[course.semester] ?? '#e2e8f0')}`,
        borderRadius: 10,
        width: NODE_W, height: NODE_H,
        boxShadow: done ? '0 0 0 2px #86efac40' : 'none',
      },
    };
  });

  const edges: Edge[] = data.edges.map(e => ({
    id:        `e-${e.requires_id}-${e.course_id}`,
    source:    String(e.requires_id),
    target:    String(e.course_id),
    markerEnd: { type: MarkerType.ArrowClosed, width: 10, height: 10, color: '#94a3b8' },
    style:     { stroke: '#cbd5e1', strokeWidth: 1.2 },
  }));

  return (
    <ReactFlow nodes={nodes} edges={edges} fitView attributionPosition="bottom-left"
      minZoom={0.2} maxZoom={2}>
      <Background gap={20} color="#f1f5f9" />
      <Controls />
      <MiniMap nodeColor={n => (n.style?.background as string) ?? '#f8fafc'} />
    </ReactFlow>
  );
}

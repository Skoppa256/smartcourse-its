'use client';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { coursesAPI } from '@/lib/api';
import { useCompletedCourses } from '@/lib/useCompletedCourses';
import type { GraphData } from '@/lib/types';

const CurriculumGraph = dynamic(() => import('@/components/Graph/CurriculumGraph'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-slate-100 rounded-2xl flex items-center justify-center">
      <div className="text-slate-400 text-sm">Loading graph…</div>
    </div>
  ),
});

const SEM_LABELS: Record<number, string> = {
  1: 'blue', 2: 'blue', 3: 'yellow', 4: 'yellow',
  5: 'green', 6: 'green', 7: 'purple', 8: 'purple',
};

export default function GraphPage() {
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const { completedIds } = useCompletedCourses();

  useEffect(() => {
    coursesAPI.getGraph().then(d => setGraphData({ nodes: d.nodes, edges: d.edges }));
  }, []);

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)] gap-3">
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Curriculum Graph</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            DAG of all {graphData?.nodes.length ?? '…'} courses and {graphData?.edges.length ?? '…'} prerequisite relationships.
            Green = courses you've completed.
          </p>
        </div>
        <div className="flex gap-3 text-xs">
          {[
            { label: 'Sem 1–2', bg: '#dbeafe', border: '#93c5fd' },
            { label: 'Sem 3–4', bg: '#fef9c3', border: '#fcd34d' },
            { label: 'Sem 5–6', bg: '#dcfce7', border: '#6ee7b7' },
            { label: 'Sem 7–8', bg: '#f3e8ff', border: '#c4b5fd' },
            { label: 'Completed', bg: '#dcfce7', border: '#86efac' },
          ].map(l => (
            <div key={l.label} className="flex items-center gap-1.5 text-slate-500">
              <div className="w-3.5 h-3.5 rounded"
                style={{ background: l.bg, border: `1.5px solid ${l.border}` }} />
              {l.label}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {graphData && <CurriculumGraph data={graphData} completedIds={completedIds} />}
      </div>
    </div>
  );
}

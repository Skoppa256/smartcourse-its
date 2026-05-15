import type { BFSResult, DijkstraResult } from '@/lib/types';

interface Props { bfs: BFSResult | null; dijkstra: DijkstraResult | null; loading: boolean; }

export default function AlgorithmStats({ bfs, dijkstra, loading }: Props) {
  const stats = [
    {
      label: 'Available Now',
      value: bfs ? String(bfs.available.length) : '-',
      sub:   bfs ? `${bfs.totalAvailableCredits} SKS` : '',
      color: 'text-blue-600', bg: 'bg-blue-50', badge: 'BFS',
      ms: bfs?.executionMs ?? null,
    },
    {
      label: 'Semesters Left',
      value: dijkstra ? String(dijkstra.totalSemesters) : '-',
      sub: dijkstra ? `${dijkstra.remainingCredits} SKS to 144` : '',
      color: 'text-violet-600', bg: 'bg-violet-50', badge: 'Dijkstra',
      ms: dijkstra?.executionMs ?? null,
    },
    {
      label: 'Next Unlocked',
      value: bfs ? String(bfs.nextUnlocked.length) : '-',
      sub:   'preview next sem',
      color: 'text-emerald-600', bg: 'bg-emerald-50', badge: 'BFS preview',
      ms: null,
    },
    {
      label: 'Courses Done',
      value: bfs ? String(bfs.completed.length) : '-',
      sub:   'of 77 total',
      color: 'text-slate-600', bg: 'bg-slate-100', badge: '-',
      ms: null,
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 mb-4">
      {stats.map(s => (
        <div key={s.label} className={`rounded-2xl p-4 ${s.bg} border border-white`}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-500 mb-1">{s.label}</p>
              <p className={`text-2xl font-bold ${loading ? 'opacity-30' : ''} ${s.color}`}>
                {loading ? '...' : s.value}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
            </div>
            <div className="text-right">
              <span className="text-xs bg-white rounded px-1.5 py-0.5 font-mono text-slate-400 border border-slate-100">
                {s.badge}
              </span>
              {s.ms != null && (
                <p className="text-xs text-slate-300 mt-1">{s.ms}ms</p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

'use client';
import { useState, useEffect } from 'react';
import { algorithmAPI } from '@/lib/api';
import { useCompletedCourses } from '@/lib/useCompletedCourses';
import type { DijkstraResult } from '@/lib/types';
import SemesterColumn from '@/components/Planner/SemesterColumn';

export default function PathPage() {
  const [result,   setResult]   = useState<DijkstraResult | null>(null);
  const [loading,  setLoading]  = useState(false);
  const [maxCreds, setMaxCreds] = useState(24);
  const [error,    setError]    = useState('');

  const { completedIds } = useCompletedCourses();

  const run = async () => {
    setLoading(true); setError('');
    try {
      const data = await algorithmAPI.getFastestPath(Array.from(completedIds), maxCreds);
      setResult(data);
    } catch { setError('Could not reach backend. Make sure the server is running on port 5000.'); }
    finally { setLoading(false); }
  };

  // Auto-run when completedIds or maxCreds changes
  useEffect(() => { run(); }, [completedIds, maxCreds]);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-slate-900">🗺️ Fastest Graduation Path</h1>
        <p className="text-slate-400 text-sm mt-1">
          Dijkstra's Algorithm — computes the minimum-semester plan from your current completion status.
          Your progress is synced automatically from the Dashboard.
        </p>
      </div>

      {/* Settings */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-5 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-slate-700">Max SKS per Semester</label>
          <span className="text-blue-600 font-bold">{maxCreds} SKS</span>
        </div>
        <input type="range" min={12} max={24} step={1} value={maxCreds}
          onChange={e => setMaxCreds(Number(e.target.value))}
          className="w-full accent-blue-600" />
        <div className="flex justify-between text-xs text-slate-300 mt-0.5"><span>12</span><span>24</span></div>
        <p className="text-xs text-slate-400 mt-2">
          Courses completed: <strong className="text-slate-600">{completedIds.size}</strong>.
          To change, go to the <a href="/dashboard" className="text-blue-500 underline">Dashboard</a>.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-4 mb-4">{error}</div>
      )}

      {loading && (
        <div className="flex items-center gap-2 text-slate-400 text-sm py-4">
          <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
          Running Dijkstra…
        </div>
      )}

      {result && !loading && (
        <>
          {/* Summary */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: 'Semesters Remaining',  val: result.totalSemesters,   color: 'text-blue-600' },
              { label: 'Credits Remaining',    val: `${result.remainingCredits} SKS`, color: 'text-violet-600' },
              { label: 'Execution Time',       val: `${result.executionMs}ms`, color: 'text-emerald-600' },
            ].map(s => (
              <div key={s.label} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
                <p className="text-xs text-slate-400 mb-1">{s.label}</p>
                <p className={`text-2xl font-bold ${s.color}`}>{s.val}</p>
              </div>
            ))}
          </div>

          {result.semesterPlan.length === 0 ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-10 text-center">
              <div className="text-5xl mb-3">🎓</div>
              <p className="font-bold text-emerald-800 text-xl">All done!</p>
              <p className="text-emerald-600 text-sm mt-1">All courses completed — congratulations!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {result.semesterPlan.map(s => <SemesterColumn key={s.semesterNumber} plan={s} />)}
            </div>
          )}
        </>
      )}
    </div>
  );
}

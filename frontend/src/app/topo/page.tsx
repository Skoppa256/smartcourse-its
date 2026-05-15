'use client';
import { useState, useEffect } from 'react';
import { algorithmAPI } from '@/lib/api';
import { useCompletedCourses } from '@/lib/useCompletedCourses';
import type { TopoResult, Course } from '@/lib/types';

export default function TopoPage() {
  const [result,  setResult]  = useState<TopoResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const { completedIds } = useCompletedCourses();

  const run = async () => {
    setLoading(true); setError('');
    try {
      const data = await algorithmAPI.getTopological(Array.from(completedIds));
      setResult(data);
    } catch { setError('Could not reach backend.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { run(); }, [completedIds]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-slate-900">📋 Topological Sort</h1>
        <p className="text-slate-400 text-sm mt-1">
          Kahn's Algorithm (O(V+E)) — valid linear ordering of all remaining courses
          grouped by independent levels. Courses within the same level can be taken in parallel.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-4 mb-4">{error}</div>
      )}

      {loading && (
        <div className="flex items-center gap-2 text-slate-400 text-sm py-4">
          <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
          Running Kahn's Algorithm…
        </div>
      )}

      {result && !loading && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-4 gap-3 mb-5">
            {[
              { label: 'Total Courses',   val: result.order.length,  color: 'text-blue-600' },
              { label: 'Levels',          val: result.levels.length, color: 'text-violet-600' },
              { label: 'Valid Order',     val: result.isValid ? 'Yes' : 'No', color: result.isValid ? 'text-emerald-600' : 'text-red-600' },
              { label: 'Execution Time',  val: `${result.executionMs}ms`, color: 'text-slate-600' },
            ].map(s => (
              <div key={s.label} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
                <p className="text-xs text-slate-400 mb-1">{s.label}</p>
                <p className={`text-2xl font-bold ${s.color}`}>{s.val}</p>
              </div>
            ))}
          </div>

          {result.cycleDetected && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-4 text-sm">
              ⚠️ Cycle detected in the graph! The ordering below may be incomplete.
            </div>
          )}

          {/* Levels */}
          <div className="space-y-3">
            {result.levels.map((level, li) => (
              <div key={li} className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
                  <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    Level {li + 1}
                  </span>
                  <span className="text-xs text-slate-400">
                    {level.length} course{level.length !== 1 ? 's' : ''} — can be taken in parallel
                  </span>
                </div>
                <div className="p-3 grid grid-cols-3 gap-2">
                  {level.map((course: Course) => (
                    <div key={course.id}
                      className="border border-blue-100 bg-blue-50 rounded-xl px-3 py-2">
                      <p className="font-mono text-xs text-blue-400">{course.code}</p>
                      <p className="text-xs font-semibold text-blue-900 leading-snug">{course.name}</p>
                      <p className="text-xs text-blue-400 mt-0.5">{course.credits} SKS</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

'use client';
import { useState, useEffect, useCallback } from 'react';
import { algorithmAPI, coursesAPI } from '@/lib/api';
import { useCompletedCourses } from '@/lib/useCompletedCourses';
import type { BFSResult, DijkstraResult, Course } from '@/lib/types';
import CourseCard from '@/components/Planner/CourseCard';
import SemesterColumn from '@/components/Planner/SemesterColumn';
import AlgorithmStats from '@/components/Algorithm/AlgorithmStats';

export default function Dashboard() {
  const [allCourses,   setAllCourses]   = useState<Course[]>([]);
  const [bfsResult,    setBfsResult]    = useState<BFSResult | null>(null);
  const [dijkstra,     setDijkstra]     = useState<DijkstraResult | null>(null);
  const [loading,      setLoading]      = useState(false);
  const [maxCredits,   setMaxCredits]   = useState(24);
  const [activeTab,    setActiveTab]    = useState<'available' | 'path'>('available');
  const [filter,       setFilter]       = useState('');

  const { completedIds, toggle, reset, markAll, hydrated } = useCompletedCourses();

  // Load courses once
  useEffect(() => {
    coursesAPI.getAll().then(d => setAllCourses(d.courses ?? []));
  }, []);

  // Run algorithms whenever completedIds or maxCredits changes
  const runAlgorithms = useCallback(async () => {
    if (!hydrated) return;
    setLoading(true);
    try {
      const ids = Array.from(completedIds);
      const [bfs, dijk] = await Promise.all([
        algorithmAPI.getAvailable(ids),
        algorithmAPI.getFastestPath(ids, maxCredits),
      ]);
      setBfsResult(bfs);
      setDijkstra(dijk);
    } catch (e) {
      console.error('Algorithm error:', e);
    } finally {
      setLoading(false);
    }
  }, [completedIds, maxCredits, hydrated]);

  useEffect(() => { runAlgorithms(); }, [runAlgorithms]);

  // Progress stats
  const totalCredits     = allCourses.reduce((s, c) => s + c.credits, 0);
  const doneCredits      = allCourses.filter(c => completedIds.has(c.id)).reduce((s, c) => s + c.credits, 0);
  const pct              = totalCredits > 0 ? Math.round((doneCredits / totalCredits) * 100) : 0;

  // Course status helper
  const getStatus = (c: Course): 'completed' | 'available' | 'locked' => {
    if (completedIds.has(c.id)) return 'completed';
    if (bfsResult?.available.some(a => a.id === c.id)) return 'available';
    return 'locked';
  };

  // Filtered + grouped courses for sidebar
  const filtered = allCourses.filter(c =>
    !filter || c.name.toLowerCase().includes(filter.toLowerCase()) || c.code.toLowerCase().includes(filter.toLowerCase())
  );
  const semesters = Array.from(new Set(filtered.map(c => c.semester))).sort();

  // Quick presets
  const sem1to3Ids = allCourses.filter(c => c.semester <= 3).map(c => c.id);
  const sem1to5Ids = allCourses.filter(c => c.semester <= 5).map(c => c.id);

  return (
    <div className="flex gap-5 h-[calc(100vh-5rem)]">

      {/* ── LEFT SIDEBAR ── */}
      <aside className="w-72 shrink-0 flex flex-col gap-3 overflow-hidden">

        {/* Progress card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <h2 className="font-semibold text-slate-700 text-sm">Study Progress</h2>
            <span className="text-blue-600 font-bold text-sm">{pct}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 mb-2">
            <div className="bg-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }} />
          </div>
          <p className="text-xs text-slate-400">{completedIds.size} / {allCourses.length} courses · {doneCredits} / {totalCredits} SKS</p>

          {/* Quick presets */}
          <div className="flex gap-2 mt-3 flex-wrap">
            <button onClick={() => markAll(sem1to3Ids)}
              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded-lg transition">
              Sem 1–3 done
            </button>
            <button onClick={() => markAll(sem1to5Ids)}
              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded-lg transition">
              Sem 1–5 done
            </button>
            <button onClick={reset}
              className="text-xs bg-red-50 hover:bg-red-100 text-red-500 px-2 py-1 rounded-lg transition">
              Reset
            </button>
          </div>
        </div>

        {/* Credit cap slider */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex justify-between mb-1">
            <label className="text-xs font-medium text-slate-600">Max SKS / Semester</label>
            <span className="text-xs font-bold text-blue-600">{maxCredits}</span>
          </div>
          <input type="range" min={12} max={24} step={1} value={maxCredits}
            onChange={e => setMaxCredits(Number(e.target.value))}
            className="w-full accent-blue-600" />
          <div className="flex justify-between text-xs text-slate-300 mt-0.5"><span>12</span><span>24</span></div>
        </div>

        {/* Course list */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col flex-1 min-h-0">
          <div className="px-4 pt-3 pb-2 border-b border-slate-100">
            <input type="text" placeholder="Search courses…" value={filter}
              onChange={e => setFilter(e.target.value)}
              className="w-full text-xs border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-300" />
            <p className="text-xs text-slate-400 mt-1.5">Click any course to toggle completion</p>
          </div>
          <div className="overflow-y-auto flex-1">
            {semesters.map(sem => {
              const semCourses = filtered.filter(c => c.semester === sem);
              if (!semCourses.length) return null;
              return (
                <div key={sem}>
                  <div className="px-4 py-1.5 bg-slate-50 text-xs font-semibold text-slate-400 uppercase tracking-wide sticky top-0">
                    Semester {sem}
                  </div>
                  <div className="p-2 space-y-1">
                    {semCourses.map(course => (
                      <CourseCard key={course.id} course={course}
                        status={getStatus(course)} onClick={() => toggle(course.id)} compact />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* ── RIGHT MAIN ── */}
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">

        {/* Stats bar */}
        <AlgorithmStats bfs={bfsResult} dijkstra={dijkstra} loading={loading} />

        {/* Tabs */}
        <div className="flex gap-2 mb-3">
          {(['available', 'path'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}>
              {tab === 'available' ? '🔍 Available Now' : '🗺️ Fastest Path'}
            </button>
          ))}
          {loading && (
            <div className="flex items-center gap-1.5 text-slate-400 text-sm ml-2">
              <div className="w-3.5 h-3.5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
              Running algorithms…
            </div>
          )}
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">

          {/* ── AVAILABLE TAB ── */}
          {activeTab === 'available' && bfsResult && !loading && (
            <>
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                <h3 className="font-semibold text-slate-700 mb-3 text-sm">
                  ✅ Available to enroll now
                  <span className="ml-2 text-blue-600 font-bold">{bfsResult.available.length}</span>
                  <span className="ml-1 text-slate-400 font-normal text-xs">courses · {bfsResult.totalAvailableCredits} SKS</span>
                </h3>
                {bfsResult.available.length === 0 ? (
                  <p className="text-sm text-slate-400 italic">
                    {completedIds.size === 0
                      ? 'Tick some completed courses on the left to see what unlocks.'
                      : 'All remaining courses are locked — keep completing prerequisites.'}
                  </p>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    {bfsResult.available.map(c => (
                      <CourseCard key={c.id} course={c} status="available" onClick={() => toggle(c.id)} />
                    ))}
                  </div>
                )}
              </div>

              {bfsResult.nextUnlocked.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                  <h3 className="font-semibold text-slate-700 mb-3 text-sm">
                    🔜 Unlocks next semester
                    <span className="ml-2 text-emerald-600 font-bold">{bfsResult.nextUnlocked.length}</span>
                    <span className="ml-1 text-slate-400 font-normal text-xs">courses</span>
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {bfsResult.nextUnlocked.map(c => (
                      <CourseCard key={c.id} course={c} status="locked" />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* ── PATH TAB ── */}
          {activeTab === 'path' && dijkstra && !loading && (
            dijkstra.semesterPlan.length === 0 ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
                <div className="text-5xl mb-3">🎓</div>
                <p className="font-bold text-emerald-800 text-lg">All courses completed!</p>
                <p className="text-emerald-600 text-sm mt-1">Congratulations — you're ready to graduate.</p>
              </div>
            ) : (
              dijkstra.semesterPlan.map(sem => (
                <SemesterColumn key={sem.semesterNumber} plan={sem} />
              ))
            )
          )}
        </div>
      </div>
    </div>
  );
}

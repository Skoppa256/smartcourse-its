import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center py-16 text-center gap-6">
      <span className="bg-blue-100 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full">
        EF234405 — Design &amp; Analysis of Algorithms · Quiz 2
      </span>

      <h1 className="text-5xl font-bold text-slate-900 max-w-2xl leading-tight">
        Plan Your Studies <span className="text-blue-600">Smarter</span>
      </h1>
      <p className="text-lg text-slate-500 max-w-xl">
        SmartCourse ITS uses three DAA algorithms to help you find available courses,
        sort your curriculum, and compute the fastest path to graduation.
      </p>

      <div className="flex gap-3 mt-2">
        <Link href="/dashboard"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition shadow-sm">
          Open Dashboard →
        </Link>
        <Link href="/graph"
          className="border border-slate-200 text-slate-700 px-6 py-3 rounded-xl font-medium hover:bg-slate-100 transition">
          View Curriculum Graph
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14 w-full max-w-4xl text-left">
        {[
          {
            icon: '🔗', color: 'bg-blue-50 border-blue-200',
            algo: 'Kahn\'s Algorithm · O(V+E)',
            title: 'Topological Sort',
            desc: 'Produces a valid linear ordering of all 44 courses that respects every prerequisite relationship. Also detects cycles in the curriculum data.',
          },
          {
            icon: '🔍', color: 'bg-emerald-50 border-emerald-200',
            algo: 'BFS · O(V+E)',
            title: 'Available Course Finder',
            desc: 'Instantly identifies every course you\'re eligible to enroll in right now, plus a preview of what unlocks after this semester.',
          },
          {
            icon: '🗺️', color: 'bg-violet-50 border-violet-200',
            algo: 'Dijkstra · O((V+E) log V)',
            title: 'Fastest Graduation Path',
            desc: 'Computes the optimal semester-by-semester study plan that gets you to graduation in the minimum number of semesters.',
          },
        ].map(f => (
          <div key={f.title} className={`border rounded-2xl p-6 ${f.color}`}>
            <div className="text-3xl mb-3">{f.icon}</div>
            <span className="text-xs font-mono text-slate-400">{f.algo}</span>
            <h3 className="font-bold text-slate-900 mt-1 mb-2 text-base">{f.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-5 max-w-xl text-left">
        <p className="text-sm font-semibold text-amber-800 mb-1">💾 No account needed</p>
        <p className="text-sm text-amber-700">
          Your completion progress is saved automatically in your browser.
          Just tick the courses you've passed — everything updates in real time.
        </p>
      </div>
    </div>
  );
}

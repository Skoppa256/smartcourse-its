import type { SemesterPlan } from '@/lib/types';

export default function SemesterColumn({ plan }: { plan: SemesterPlan }) {
  const isFull = plan.totalCredits >= 22;
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      <div className={`px-4 py-3 flex items-center justify-between ${isFull ? 'bg-amber-50' : 'bg-slate-50'}`}>
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-700 text-sm">Semester {plan.semesterNumber}</span>
          <span className="text-xs text-slate-400">({plan.courses.length} courses)</span>
        </div>
        <span className={`text-sm font-semibold ${isFull ? 'text-amber-600' : 'text-slate-500'}`}>
          {plan.totalCredits} SKS
        </span>
      </div>
      <div className="p-3 grid grid-cols-2 gap-2">
        {plan.courses.map(course => (
          <div key={course.id} className="border border-blue-100 bg-blue-50 rounded-xl px-3 py-2">
            <p className="font-mono text-xs text-blue-400">{course.code}</p>
            <p className="text-xs font-semibold text-blue-900 leading-snug">{course.name}</p>
            <p className="text-xs text-blue-400 mt-0.5">{course.credits} SKS</p>
          </div>
        ))}
      </div>
    </div>
  );
}

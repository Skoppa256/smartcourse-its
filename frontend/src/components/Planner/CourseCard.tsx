import type { Course } from '@/lib/types';

interface Props {
  course: Course;
  status: 'completed' | 'available' | 'locked';
  onClick?: () => void;
  compact?: boolean;
}

const STYLES = {
  completed: 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100',
  available:  'border-blue-300   bg-blue-50   hover:bg-blue-100',
  locked:     'border-slate-200  bg-white     opacity-60 cursor-default',
};

const DOT = {
  completed: 'bg-emerald-500',
  available:  'bg-blue-500',
  locked:     'bg-slate-300',
};

export default function CourseCard({ course, status, onClick, compact }: Props) {
  return (
    <button
      onClick={status !== 'locked' ? onClick : undefined}
      className={`w-full text-left border rounded-xl transition-all ${STYLES[status]} ${
        compact ? 'px-3 py-2' : 'px-4 py-3'
      }`}
    >
      <div className="flex items-start gap-2">
        <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${DOT[status]}`} />
        <div className="min-w-0 flex-1">
          <span className="font-mono text-xs text-slate-400">{course.code}</span>
          <p className={`font-medium text-slate-800 leading-snug truncate ${compact ? 'text-xs' : 'text-sm'}`}>
            {course.name}
          </p>
          {!compact && (
            <div className="flex gap-2 mt-0.5 text-xs text-slate-400">
              <span>{course.credits} SKS</span>
              {course.type === 'pilihan' && (
                <span className="text-violet-500 font-medium">elective</span>
              )}
            </div>
          )}
        </div>
        {status === 'completed' && <span className="text-emerald-500 text-sm font-bold shrink-0">✓</span>}
      </div>
    </button>
  );
}

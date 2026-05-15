'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/',          label: 'Home' },
  { href: '/dashboard', label: '📊 Dashboard' },
  { href: '/graph',     label: '🔗 Graph' },
  { href: '/path',      label: '🗺️ Path Finder' },
  { href: '/topo',      label: '📋 Topo Sort' },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        <Link href="/" className="font-bold text-blue-700 text-lg tracking-tight flex items-center gap-2">
          <span className="text-xl">🎓</span> SmartCourse <span className="text-slate-400 font-light">ITS</span>
        </Link>
        <div className="flex gap-1">
          {LINKS.map(l => (
            <Link key={l.href} href={l.href}
              className={`text-sm px-3 py-1.5 rounded-lg transition-all ${
                pathname === l.href
                  ? 'bg-blue-600 text-white font-medium'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
              }`}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/UI/Navbar';

export const metadata: Metadata = {
  title: 'SmartCourse ITS',
  description: 'Optimal study path planner for ITS Electrical Engineering students',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 min-h-screen font-sans">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}

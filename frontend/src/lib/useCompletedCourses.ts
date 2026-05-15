'use client';
import { useState, useEffect } from 'react';

const STORAGE_KEY = 'smartcourse_completed_ids';

export function useCompletedCourses() {
  const [completedIds, setCompletedIds] = useState<Set<number>>(new Set());
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setCompletedIds(new Set(JSON.parse(saved) as number[]));
    } catch {}
    setHydrated(true);
  }, []);

  // Persist to localStorage whenever it changes
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completedIds)));
  }, [completedIds, hydrated]);

  const toggle = (id: number) => {
    setCompletedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const reset = () => {
    setCompletedIds(new Set());
    localStorage.removeItem(STORAGE_KEY);
  };

  const markAll = (ids: number[]) => setCompletedIds(new Set(ids));

  return { completedIds, toggle, reset, markAll, hydrated };
}

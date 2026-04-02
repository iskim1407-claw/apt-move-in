import { AptData, defaultAptData } from './types';

const STORAGE_KEY = 'apt-move-in-data';
const STEP_KEY = 'apt-move-in-step';

export function saveData(data: AptData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadData(): AptData {
  if (typeof window === 'undefined') return defaultAptData;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return defaultAptData;
  try {
    const parsed = JSON.parse(stored);
    return { ...defaultAptData, ...parsed };
  } catch {
    return defaultAptData;
  }
}

export function saveStep(step: number): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STEP_KEY, String(step));
}

export function loadStep(): number {
  if (typeof window === 'undefined') return 1;
  const stored = localStorage.getItem(STEP_KEY);
  return stored ? Number(stored) : 1;
}

export function clearAllData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(STEP_KEY);
}

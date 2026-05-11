let counter = 0;

export function generateId(): string {
  counter += 1;
  return `iso-${Date.now()}-${counter}-${Math.random().toString(36).slice(2, 7)}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debounce<T extends (...args: any[]) => void>(fn: T, ms: number): T {
  let timer: ReturnType<typeof setTimeout>;
  return ((...args: unknown[]) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  }) as T;
}

const STORAGE_KEY = 'isoarch-state';

export function saveToLocalStorage(state: { components: unknown[]; connections: unknown[] }): void {
  try {
    const data = JSON.stringify({
      components: state.components,
      connections: state.connections,
    });
    localStorage.setItem(STORAGE_KEY, data);
  } catch {
    // Storage full or unavailable
  }
}

export function loadFromLocalStorage(): { components: unknown[]; connections: unknown[] } | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch {
    // Corrupted data
  }
  return null;
}

export function getThemePreference(): 'dark' | 'light' {
  try {
    const stored = localStorage.getItem('isoarch-theme');
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // ignore
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function saveThemePreference(theme: 'dark' | 'light'): void {
  try {
    localStorage.setItem('isoarch-theme', theme);
  } catch {
    // ignore
  }
}

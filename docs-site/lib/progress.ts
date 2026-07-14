const STORAGE_KEY = 'pentest-plus:progress';

function readAll(): Record<string, boolean> {
  if (typeof window === 'undefined') return {};

  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
  } catch {
    return {};
  }
}

export function isPageComplete(slug: string): boolean {
  return Boolean(readAll()[slug]);
}

export function setPageComplete(slug: string, complete: boolean): void {
  const all = readAll();

  if (complete) all[slug] = true;
  else delete all[slug];

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  window.dispatchEvent(new Event('pentest-plus:progress-changed'));
}

export function completedCount(): number {
  return Object.keys(readAll()).length;
}

export function subscribeToProgress(callback: () => void): () => void {
  window.addEventListener('pentest-plus:progress-changed', callback);
  return () => window.removeEventListener('pentest-plus:progress-changed', callback);
}

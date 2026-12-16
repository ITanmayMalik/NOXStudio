const memory = new Map<string, string>();

export function readNavigationState(key: string) {
  if (typeof window === 'undefined') return null;
  try { return sessionStorage.getItem(key) ?? memory.get(key) ?? null; }
  catch { return memory.get(key) ?? null; }
}

export function saveNavigationState(key: string, value: string) {
  memory.set(key, value);
  try { sessionStorage.setItem(key, value); } catch { /* Navigation still works without storage. */ }
}

export const portfolioFilterKey = (key: string) => 'nox-studio:portfolio-filter:' + key;
export const lastPortfolioFilterKey = 'nox-studio:portfolio-filter:last';

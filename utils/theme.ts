export type ThemeMode = 'light' | 'dark';

export function getTheme(mode: ThemeMode) {
  if (mode === 'dark') {
    return {
      background: '#0f172a',
      card: '#1e293b',
      text: '#f8fafc',
      border: '#334155',
      primary: '#38bdf8',
      input: '#020617',
    };
  }

  return {
    background: '#f8fafc',
    card: '#ffffff',
    text: '#020617',
    border: '#e5e7eb',
    primary: '#2563eb',
    input: '#ffffff',
  };
}

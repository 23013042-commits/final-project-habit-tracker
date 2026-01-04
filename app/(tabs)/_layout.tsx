import { Tabs } from 'expo-router';
import { useState } from 'react';
import { ThemeContext } from '../../utils/theme-context';
import { ThemeMode } from '../../utils/theme';

export default function TabLayout() {
  const [mode, setMode] = useState<ThemeMode>('light');

  return (
    <ThemeContext.Provider
      value={{
        mode,
        toggle: () => setMode(m => (m === 'light' ? 'dark' : 'light')),
      }}
    >
      <Tabs screenOptions={{ headerShown: false }} />
    </ThemeContext.Provider>
  );
}

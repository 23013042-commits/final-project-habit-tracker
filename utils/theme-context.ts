import { createContext, useContext } from 'react';
import { ThemeMode } from './theme';

export const ThemeContext = createContext<{
  mode: ThemeMode;
  toggle: () => void;
}>({
  mode: 'light',
  toggle: () => {},
});

export function useThemeMode() {
  return useContext(ThemeContext);
}

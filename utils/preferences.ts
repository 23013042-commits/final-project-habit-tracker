import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_KEY = 'APP_THEME';

export type ThemeMode = 'light' | 'dark';

export async function getTheme(): Promise<ThemeMode> {
  const value = await AsyncStorage.getItem(THEME_KEY);
  return (value as ThemeMode) || 'light';
}

export async function setTheme(mode: ThemeMode) {
  await AsyncStorage.setItem(THEME_KEY, mode);
}

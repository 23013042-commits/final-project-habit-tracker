import AsyncStorage from '@react-native-async-storage/async-storage';

export type Habit = {
  id: string;
  title: string;
  description: string;
  logs: Record<string, boolean>;
};

const KEY = 'HABITS_V1';

export async function getHabits(): Promise<Habit[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function saveHabits(habits: Habit[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(habits));
}

export async function addHabit(habit: Habit) {
  const habits = await getHabits();
  habits.push(habit);
  await saveHabits(habits);
}

export async function deleteHabit(id: string) {
  const habits = await getHabits();
  const filtered = habits.filter(h => h.id !== id);
  await saveHabits(filtered);
}

/* ✅ TAMBAHKAN INI */
export async function clearAll() {
  await AsyncStorage.removeItem(KEY);
}

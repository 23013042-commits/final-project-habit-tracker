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

export async function saveHabits(data: Habit[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(data));
}

export async function addHabit(habit: Habit) {
  const habits = await getHabits();
  habits.push(habit);
  await saveHabits(habits);
}

export async function updateHabit(updated: Habit) {
  const habits = await getHabits();
  const newData = habits.map(h => (h.id === updated.id ? updated : h));
  await saveHabits(newData);
}

export async function deleteHabit(id: string) {
  const habits = await getHabits();
  const newData = habits.filter(h => h.id !== id);
  await saveHabits(newData);
}

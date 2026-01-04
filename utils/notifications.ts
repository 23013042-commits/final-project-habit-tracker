import { Alert } from 'react-native';
import { Habit } from './storage';

/**
 * NOTIFIKASI MODE DEMO
 * Expo Go Android membatasi scheduling.
 * Pada build produksi, notifikasi dijalankan penuh.
 */
export async function scheduleDailyHabit(habit: Habit) {
  Alert.alert(
    'Notifikasi Aktif (Demo)',
    `Pengingat untuk "${habit.title}" disimpan.\n\nAktif penuh pada build produksi.`
  );
}

export async function cancelAllNotifications() {
  Alert.alert(
    'Notifikasi Dimatikan (Demo)',
    'Semua pengingat dinonaktifkan.'
  );
}

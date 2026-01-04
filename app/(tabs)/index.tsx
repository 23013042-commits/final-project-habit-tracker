import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { deleteHabit, getHabits, Habit } from '../../utils/storage';

export default function Home() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const router = useRouter();

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await getHabits();
    setHabits(data);
  }

  async function remove(id: string) {
    await deleteHabit(id);
    load();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Habit Tracker</Text>

      <FlatList
        data={habits}
        keyExtractor={i => i.id}
        ListEmptyComponent={<Text>Belum ada habit</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.habitTitle}>{item.title}</Text>
            <Text>{item.description}</Text>

            <View style={styles.row}>
              <Pressable onPress={() => router.push(`/add?id=${item.id}`)}>
                <Text style={styles.edit}>Edit</Text>
              </Pressable>

              <Pressable onPress={() => remove(item.id)}>
                <Text style={styles.delete}>Hapus</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      <Pressable style={styles.add} onPress={() => router.push('/add')}>
        <Text style={styles.addText}>+ Tambah Habit</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  habitTitle: { fontWeight: 'bold', fontSize: 16 },
  row: { flexDirection: 'row', gap: 16, marginTop: 8 },
  edit: { color: '#2563eb' },
  delete: { color: 'red' },
  add: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
  },
  addText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});

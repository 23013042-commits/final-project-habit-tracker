import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { addHabit, getHabits, Habit, updateHabit } from '../../utils/storage';

export default function AddHabit() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (id) loadHabit();
  }, []);

  async function loadHabit() {
    const habits = await getHabits();
    const h = habits.find(h => h.id === id);
    if (h) {
      setTitle(h.title);
      setDescription(h.description);
    }
  }

  async function save() {
    if (!title.trim()) return;

    const habit: Habit = {
      id: id ?? Date.now().toString(),
      title,
      description,
      logs: {},
    };

    id ? await updateHabit(habit) : await addHabit(habit);
    router.back();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nama Habit</Text>
      <TextInput
        style={styles.input}
        placeholder="Contoh: Olahraga"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Deskripsi</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        multiline
        placeholder="Contoh: Jogging 20 menit"
        value={description}
        onChangeText={setDescription}
      />

      <Pressable style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>
          {id ? 'Simpan Perubahan' : 'Tambah Habit'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  label: { fontWeight: 'bold', marginTop: 12 },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginTop: 6,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});

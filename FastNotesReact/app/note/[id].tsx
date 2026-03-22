import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNotes } from '../context/NotesContext';

export default function NoteDetailScreen() {
  const { id } = useLocalSearchParams();
  const { notes } = useNotes();

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return (
      <View style={styles.container}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>← Tilbake</Text>
        </Pressable>
        <Text style={styles.header}>Notat ikke funnet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.backButton}>← Tilbake</Text>
      </Pressable>

      <Text style={styles.title}>{note.title}</Text>

      <View style={styles.contentCard}>
        <Text style={styles.content}>{note.content}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFF0F6',
  },
  backButton: {
    color: '#C2185B',
    fontSize: 16,
    marginTop: 30,
    marginBottom: 10,
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#C2185B',
  },
  contentCard: {
    backgroundColor: '#FFD6E7',
    padding: 18,
    borderRadius: 18,
  },
  content: {
    fontSize: 18,
    lineHeight: 28,
    color: '#333',
  },
  header: {
    fontSize: 24,
    marginTop: 40,
    color: '#C2185B',
  },
});
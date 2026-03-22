import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNotes } from '../context/NotesContext';

export default function HomeScreen() {
  const { notes } = useNotes();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>FastNotes</Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.noteItem}
            onPress={() =>
              router.push({
                pathname: '/note/[id]',
                params: { id: item.id },
              })
            }
          >
            <Text style={styles.noteTitle}>{item.title}</Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Ingen notater ennå.</Text>
        }
      />

      <Pressable
        style={styles.addButton}
        onPress={() => router.push('/new-note')}
      >
        <Text style={styles.addButtonText}>+ Nytt notat</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFF0F6',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 40,
    marginBottom: 20,
    color: '#C2185B',
  },
  noteItem: {
    backgroundColor: '#FFD6E7',
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },
  noteTitle: {
    fontSize: 18,
    color: '#333',
  },
  emptyText: {
    fontSize: 16,
    color: '#777',
    marginTop: 20,
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    left: 20,
    backgroundColor: '#E91E63',
    padding: 18,
    borderRadius: 18,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNotes } from '../context/NotesContext';

export default function NewNoteScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { addNote } = useNotes();

  const saveNote = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Feil', 'Du må fylle inn både tittel og innhold.');
      return;
    }

    addNote(title, content);
    setTitle('');
    setContent('');
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={20}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>← Tilbake</Text>
        </Pressable>

        <Text style={styles.header}>Nytt notat</Text>

        <TextInput
          style={styles.titleInput}
          placeholder="Skriv tittel"
          placeholderTextColor="#777"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={styles.contentInput}
          placeholder="Skriv innhold"
          placeholderTextColor="#777"
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <View style={styles.buttonWrapper}>
          <Pressable style={styles.saveButton} onPress={saveNote}>
            <Text style={styles.saveButtonText}>Lagre</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F6',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 120,
  },
  backButton: {
    color: '#C2185B',
    fontSize: 16,
    marginTop: 30,
    marginBottom: 10,
    fontWeight: '600',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#C2185B',
  },
  titleInput: {
    borderWidth: 1,
    borderColor: '#F8BBD0',
    backgroundColor: '#FFD6E7',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    fontSize: 16,
    color: '#333',
  },
  contentInput: {
    borderWidth: 1,
    borderColor: '#F8BBD0',
    backgroundColor: '#FFD6E7',
    borderRadius: 16,
    padding: 16,
    minHeight: 220,
    fontSize: 16,
    marginBottom: 24,
    color: '#333',
  },
  buttonWrapper: {
    marginTop: 8,
    marginBottom: 40,
  },
  saveButton: {
    backgroundColor: '#E91E63',
    padding: 18,
    borderRadius: 18,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
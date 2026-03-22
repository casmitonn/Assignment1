import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Note = {
  id: string;
  title: string;
  content: string;
};

type NotesContextType = {
  notes: Note[];
  addNote: (title: string, content: string) => void;
};

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>([
    { id: '1', title: 'Handleliste', content: 'Melk, brød, ost' },
    { id: '2', title: 'Møte', content: 'Husk møte kl 10 i morgen' },
  ]);

  const addNote = (title: string, content: string) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
    };

    setNotes((prev) => [newNote, ...prev]);
  };

  return (
    <NotesContext.Provider value={{ notes, addNote }}>
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);

  if (!context) {
    throw new Error('useNotes must be used inside a NotesProvider');
  }

  return context;
}
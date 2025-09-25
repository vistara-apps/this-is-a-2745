import { useState } from 'react';

export const useNotes = () => {
  const [notes, setNotes] = useState([]);

  const addNote = (note) => {
    setNotes(prev => [note, ...prev]);
  };

  const updateNote = (updatedNote) => {
    setNotes(prev => 
      prev.map(note => 
        note.id === updatedNote.id ? updatedNote : note
      )
    );
  };

  const deleteNote = (noteId) => {
    setNotes(prev => prev.filter(note => note.id !== noteId));
  };

  const getNotesByDocument = (documentId) => {
    return notes.filter(note => note.documentId === documentId);
  };

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    getNotesByDocument
  };
};
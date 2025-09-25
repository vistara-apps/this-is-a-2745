import React, { useState } from 'react';
import { Plus, Edit3, Link2, Tag } from 'lucide-react';

const NoteEditor = ({ notes, onAddNote, onUpdateNote, selectedDocument }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [noteContent, setNoteContent] = useState('');
  const [noteTitle, setNoteTitle] = useState('');

  const handleCreateNote = () => {
    if (!noteTitle.trim() || !noteContent.trim()) return;

    const newNote = {
      id: Date.now().toString(),
      title: noteTitle,
      content: noteContent,
      documentId: selectedDocument?.id,
      createdAt: new Date().toISOString(),
      linkedNotes: [],
      tags: []
    };

    onAddNote(newNote);
    setNoteTitle('');
    setNoteContent('');
    setIsCreating(false);
  };

  const handleUpdateNote = () => {
    if (!editingNote || !noteTitle.trim() || !noteContent.trim()) return;

    const updatedNote = {
      ...editingNote,
      title: noteTitle,
      content: noteContent,
      updatedAt: new Date().toISOString()
    };

    onUpdateNote(updatedNote);
    setEditingNote(null);
    setNoteTitle('');
    setNoteContent('');
  };

  const startEditing = (note) => {
    setEditingNote(note);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setIsCreating(true);
  };

  const cancelEditing = () => {
    setEditingNote(null);
    setNoteTitle('');
    setNoteContent('');
    setIsCreating(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Notes</h2>
          <button
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            New Note
          </button>
        </div>

        {isCreating && (
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">
              {editingNote ? 'Edit Note' : 'Create New Note'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Enter note title..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Content
                </label>
                <textarea
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Write your note content..."
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                />
              </div>
              
              {selectedDocument && (
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <Link2 className="w-4 h-4" />
                  Linked to: {selectedDocument.fileName}
                </div>
              )}
              
              <div className="flex gap-3">
                <button
                  onClick={editingNote ? handleUpdateNote : handleCreateNote}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  {editingNote ? 'Update Note' : 'Create Note'}
                </button>
                <button
                  onClick={cancelEditing}
                  className="px-6 py-2 bg-gray-200 text-text-primary rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {notes.length === 0 ? (
          <div className="bg-surface rounded-lg p-8 shadow-card text-center">
            <Edit3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">No Notes Yet</h3>
            <p className="text-text-secondary">
              Create your first note to start building your knowledge base.
            </p>
          </div>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="bg-surface rounded-lg p-6 shadow-card">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-text-primary">{note.title}</h3>
                <button
                  onClick={() => startEditing(note)}
                  className="text-text-secondary hover:text-primary transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
              
              <p className="text-text-secondary mb-4 whitespace-pre-wrap">{note.content}</p>
              
              <div className="flex items-center justify-between text-xs text-text-secondary">
                <div className="flex items-center gap-4">
                  <span>{formatDate(note.createdAt)}</span>
                  {note.documentId && (
                    <div className="flex items-center gap-1">
                      <Link2 className="w-3 h-3" />
                      Linked to document
                    </div>
                  )}
                </div>
                
                {note.tags && note.tags.length > 0 && (
                  <div className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {note.tags.join(', ')}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NoteEditor;
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DocumentUploader from './components/DocumentUploader';
import DocumentList from './components/DocumentList';
import ChatInterface from './components/ChatInterface';
import NoteEditor from './components/NoteEditor';
import OutlineGenerator from './components/OutlineGenerator';
import PricingCard from './components/PricingCard';
import { useDocuments } from './hooks/useDocuments';
import { useNotes } from './hooks/useNotes';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const { documents, addDocument, selectedDocument, setSelectedDocument } = useDocuments();
  const { notes, addNote, updateNote } = useNotes();

  const renderMainContent = () => {
    switch (activeView) {
      case 'documents':
        return (
          <div className="space-y-6">
            <DocumentUploader onDocumentAdd={addDocument} />
            <DocumentList 
              documents={documents} 
              selectedDocument={selectedDocument}
              onSelectDocument={setSelectedDocument}
            />
          </div>
        );
      case 'chat':
        return selectedDocument ? (
          <ChatInterface document={selectedDocument} />
        ) : (
          <div className="text-center py-12">
            <p className="text-text-secondary">Select a document to start chatting</p>
          </div>
        );
      case 'notes':
        return (
          <NoteEditor 
            notes={notes}
            onAddNote={addNote}
            onUpdateNote={updateNote}
            selectedDocument={selectedDocument}
          />
        );
      case 'outlines':
        return selectedDocument ? (
          <OutlineGenerator document={selectedDocument} />
        ) : (
          <div className="text-center py-12">
            <p className="text-text-secondary">Select a document to generate outlines</p>
          </div>
        );
      case 'pricing':
        return <PricingCard />;
      default:
        return (
          <div className="space-y-6">
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <h1 className="text-3xl font-semibold text-text-primary mb-2">
                Welcome to InsightHub
              </h1>
              <p className="text-text-secondary">
                Your AI-powered knowledge synthesizer and idea generator
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-surface rounded-lg p-6 shadow-card">
                <h3 className="text-xl font-semibold mb-2">Documents</h3>
                <p className="text-text-secondary mb-4">Upload and process your research materials</p>
                <p className="text-2xl font-bold text-primary">{documents.length}</p>
              </div>
              
              <div className="bg-surface rounded-lg p-6 shadow-card">
                <h3 className="text-xl font-semibold mb-2">Insights Generated</h3>
                <p className="text-text-secondary mb-4">AI-powered analysis and summaries</p>
                <p className="text-2xl font-bold text-accent">
                  {documents.reduce((acc, doc) => acc + (doc.insights?.length || 0), 0)}
                </p>
              </div>
              
              <div className="bg-surface rounded-lg p-6 shadow-card">
                <h3 className="text-xl font-semibold mb-2">Notes</h3>
                <p className="text-text-secondary mb-4">Your personal knowledge base</p>
                <p className="text-2xl font-bold text-primary">{notes.length}</p>
              </div>
            </div>

            {documents.length === 0 && (
              <div className="bg-surface rounded-lg p-8 shadow-card text-center">
                <h3 className="text-xl font-semibold mb-4">Get Started</h3>
                <p className="text-text-secondary mb-6">
                  Upload your first document to begin analyzing and synthesizing knowledge
                </p>
                <button
                  onClick={() => setActiveView('documents')}
                  className="bg-primary text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Upload Document
                </button>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <main className="flex-1 p-6 ml-64">
        <div className="max-w-7xl mx-auto">
          {renderMainContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
import { useState } from 'react';

export const useDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);

  const addDocument = (document) => {
    setDocuments(prev => [document, ...prev]);
    setSelectedDocument(document);
  };

  const updateDocument = (documentId, updates) => {
    setDocuments(prev => 
      prev.map(doc => 
        doc.id === documentId ? { ...doc, ...updates } : doc
      )
    );
    
    if (selectedDocument?.id === documentId) {
      setSelectedDocument(prev => ({ ...prev, ...updates }));
    }
  };

  const deleteDocument = (documentId) => {
    setDocuments(prev => prev.filter(doc => doc.id !== documentId));
    if (selectedDocument?.id === documentId) {
      setSelectedDocument(null);
    }
  };

  return {
    documents,
    selectedDocument,
    setSelectedDocument,
    addDocument,
    updateDocument,
    deleteDocument
  };
};
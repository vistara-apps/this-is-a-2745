import React from 'react';
import { FileText, Globe, Calendar, Eye } from 'lucide-react';

const DocumentList = ({ documents, selectedDocument, onSelectDocument }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (documents.length === 0) {
    return (
      <div className="bg-surface rounded-lg p-8 shadow-card text-center">
        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-text-primary mb-2">No Documents Yet</h3>
        <p className="text-text-secondary">
          Upload your first document to start analyzing and generating insights.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg shadow-card">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-semibold">Your Documents</h2>
        <p className="text-text-secondary mt-1">
          {documents.length} document{documents.length !== 1 ? 's' : ''} uploaded
        </p>
      </div>

      <div className="divide-y divide-gray-200">
        {documents.map((document) => (
          <div
            key={document.id}
            className={`p-6 hover:bg-gray-50 cursor-pointer transition-colors ${
              selectedDocument?.id === document.id ? 'bg-blue-50 border-l-4 border-primary' : ''
            }`}
            onClick={() => onSelectDocument(document)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="bg-primary bg-opacity-10 rounded-lg p-3">
                  {document.type === 'url' ? (
                    <Globe className="w-6 h-6 text-primary" />
                  ) : (
                    <FileText className="w-6 h-6 text-primary" />
                  )}
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {document.type === 'url' ? 'Web Article' : document.fileName}
                  </h3>
                  
                  {document.type === 'url' && (
                    <p className="text-sm text-text-secondary mb-2 break-all">
                      {document.sourceUrl}
                    </p>
                  )}
                  
                  <p className="text-text-secondary text-sm mb-3 line-clamp-3">
                    {document.summary}
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs text-text-secondary">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(document.uploadDate)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {document.insights?.length || 0} insights
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedDocument?.id === document.id && (
                <div className="bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                  Selected
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocumentList;
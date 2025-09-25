import React, { useState } from 'react';
import { Send, Bot, User, Quote } from 'lucide-react';

const ChatInterface = ({ document }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Simulate AI response with citations
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: `Based on the document "${document.fileName}", here's what I found regarding your question: "${inputValue}"\n\nThis is a simulated AI response that would analyze your document content and provide insights. In production, this would be powered by OpenAI GPT or Google Gemini models.`,
        citations: [
          {
            text: "relevant excerpt from the document",
            source: document.fileName,
            confidence: 0.95
          }
        ],
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedQuestions = [
    "What are the main themes in this document?",
    "Can you summarize the key findings?",
    "What are the most important points to remember?",
    "How does this relate to other research?"
  ];

  return (
    <div className="bg-surface rounded-lg shadow-card h-[600px] flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-semibold">AI Chat</h2>
        <p className="text-text-secondary mt-1">
          Ask questions about: {document.fileName}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-8">
            <Bot className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              Start a conversation
            </h3>
            <p className="text-text-secondary mb-6">
              Ask me anything about your document and I'll provide insights with citations.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-w-2xl mx-auto">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputValue(question)}
                  className="text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.type === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.type === 'ai' && (
                <div className="bg-primary bg-opacity-10 rounded-full p-2 h-fit">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
              )}
              
              <div
                className={`max-w-[70%] rounded-lg p-4 ${
                  message.type === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-text-primary'
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                
                {message.citations && (
                  <div className="mt-3 pt-3 border-t border-gray-300">
                    <p className="text-xs font-medium mb-2 flex items-center gap-1">
                      <Quote className="w-3 h-3" />
                      Sources:
                    </p>
                    {message.citations.map((citation, index) => (
                      <div key={index} className="text-xs bg-white bg-opacity-50 rounded p-2 mb-1">
                        <p className="italic">"{citation.text}"</p>
                        <p className="font-medium mt-1">- {citation.source}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {message.type === 'user' && (
                <div className="bg-gray-200 rounded-full p-2 h-fit">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
              )}
            </div>
          ))
        )}
        
        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="bg-primary bg-opacity-10 rounded-full p-2 h-fit">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div className="bg-gray-100 rounded-lg p-4">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6 border-t border-gray-200">
        <div className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask a question about your document..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className={`px-6 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity ${
              isLoading || !inputValue.trim() ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatInterface;
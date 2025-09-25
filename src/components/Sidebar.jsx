import React from 'react';
import { 
  Home, 
  FileText, 
  MessageSquare, 
  StickyNote, 
  FileOutput, 
  CreditCard,
  Brain 
} from 'lucide-react';

const Sidebar = ({ activeView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'chat', label: 'AI Chat', icon: MessageSquare },
    { id: 'notes', label: 'Notes', icon: StickyNote },
    { id: 'outlines', label: 'Outlines', icon: FileOutput },
    { id: 'pricing', label: 'Pricing', icon: CreditCard },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-gray-900 text-white p-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-primary rounded-lg p-2">
          <Brain className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold">InsightHub</h1>
          <p className="text-sm text-gray-400">AI Knowledge Hub</p>
        </div>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeView === item.id
                  ? 'bg-primary text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-gray-800 rounded-lg p-4">
          <p className="text-sm font-medium">Free Plan</p>
          <p className="text-xs text-gray-400">3 documents remaining</p>
          <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
            <div className="bg-primary h-2 rounded-full w-1/3"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
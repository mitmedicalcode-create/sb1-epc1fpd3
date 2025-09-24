import React from 'react';
import { 
  Home, 
  BookOpen, 
  Code, 
  Trophy, 
  Users, 
  Settings, 
  Target,
  Brain,
  Server,
  Cloud,
  Shield
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen: boolean;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'paths', label: 'Learning Paths', icon: Target },
  { id: 'practice', label: 'Code Practice', icon: Code },
  { id: 'ai-lab', label: 'AI Lab', icon: Brain },
  { id: 'backend', label: 'Backend Hub', icon: Server },
  { id: 'deployment', label: 'Deployment', icon: Cloud },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'community', label: 'Community', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'admin', label: 'Admin Portal', icon: Shield }
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, isOpen }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => onTabChange(activeTab)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Navigation */}
          <nav className="flex-1 px-3 sm:px-4 py-4 sm:py-6 space-y-1 sm:space-y-2">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-colors text-left ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="font-medium text-sm sm:text-base truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-3 sm:p-4 border-t border-gray-700">
            <div className="text-xs text-gray-400 space-y-1 hidden sm:block">
              <p>• 50+ Hands-on Projects</p>
              <p>• Real-world Applications</p>
              <p>• Industry Mentorship</p>
              <p>• Career Placement Support</p>
            </div>
            <div className="text-xs text-gray-400 sm:hidden">
              <p>AI Dev Academy</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
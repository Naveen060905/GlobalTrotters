
import React from 'react';
import { Globe, User, LogOut, Search } from 'lucide-react';

interface NavbarProps {
  userName: string;
  onNavigate: (view: any) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ userName, onNavigate, onLogout }) => {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={() => onNavigate('dashboard')}
      >
        <Globe className="w-8 h-8 text-blue-600" />
        <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          GlobalTrotters
        </span>
      </div>

      <div className="flex-1 max-w-md mx-12 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search your trips or destinations..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => onNavigate('profile')}
          className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
            {userName.charAt(0)}
          </div>
          <span className="hidden sm:inline font-medium text-gray-700">{userName}</span>
        </button>
        <button 
          onClick={onLogout}
          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Logout"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

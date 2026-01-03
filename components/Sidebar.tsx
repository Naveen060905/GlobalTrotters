
import React from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Calendar, 
  Settings, 
  ShieldCheck, 
  PlusCircle,
  Briefcase
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: any) => void;
  isAdmin: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, isAdmin }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'my-trips', icon: Briefcase, label: 'My Trips' },
    { id: 'create-trip', icon: PlusCircle, label: 'New Trip' },
    { id: 'profile', icon: Settings, label: 'Settings' },
  ];

  if (isAdmin) {
    menuItems.push({ id: 'admin', icon: ShieldCheck, label: 'Admin Panel' });
  }

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-[calc(100vh-72px)] sticky top-[72px] hidden lg:block overflow-y-auto">
      <div className="p-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              currentView === item.id 
                ? 'bg-blue-50 text-blue-600' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </div>
      
      <div className="mt-8 px-6">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-4">
          Discovery
        </h3>
        <div className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 transition-all">
            <MapIcon className="w-5 h-5" />
            Explore Destinations
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 transition-all">
            <Calendar className="w-5 h-5" />
            Public Itineraries
          </button>
        </div>
      </div>
    </aside>
  );
};

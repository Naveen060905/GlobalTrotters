
import React from 'react';
import { Bell, Shield, Key, Eye, Trash2, Camera } from 'lucide-react';
// Correct: Import User as a type from the types file.
import { User } from '../types';

interface ProfileViewProps {
  user: User;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8 animate-in slide-in-from-bottom-8 duration-700">
      <header>
        <h1 className="text-4xl font-black text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-2">Manage your account preferences and security.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center">
            <div className="relative w-32 h-32 mx-auto mb-6">
              <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover border-4 border-white shadow-xl" />
              <button className="absolute bottom-0 right-0 p-2 bg-blue-600 text-white rounded-full border-2 border-white shadow-lg hover:scale-110 transition-all">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-2xl font-black text-gray-900">{user.name}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
            <div className="mt-6 pt-6 border-t border-gray-50 flex justify-center gap-2">
              <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold">Verified Explorer</span>
            </div>
          </div>

          <div className="bg-blue-600 p-6 rounded-3xl text-white shadow-xl shadow-blue-100">
            <h3 className="font-bold mb-2">Upgrade to Pro</h3>
            <p className="text-sm text-blue-100 mb-4">Unlock unlimited multi-city itineraries and real-time flight tracking.</p>
            <button className="w-full py-2 bg-white text-blue-600 rounded-xl font-bold text-sm shadow-lg hover:bg-blue-50 transition-all">
              Go Premium
            </button>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 bg-gray-50/50">
              <h3 className="font-bold text-gray-900">Account Details</h3>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input type="text" defaultValue={user.name} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                  <input type="email" defaultValue={user.email} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <button className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg active:scale-95">
                Save Changes
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 bg-gray-50/50">
              <h3 className="font-bold text-gray-900">Preferences & Security</h3>
            </div>
            <div className="p-0">
              {[
                { icon: Bell, title: 'Push Notifications', desc: 'Alerts for flight changes and trip updates', action: 'toggle' },
                { icon: Shield, title: 'Privacy Mode', desc: 'Keep your itineraries hidden by default', action: 'toggle' },
                { icon: Eye, title: 'Share Profile', desc: 'Make your travel profile public', action: 'toggle' },
                { icon: Key, title: 'Change Password', desc: 'Last updated 3 months ago', action: 'button' },
              ].map((item, i) => (
                <div key={i} className={`flex items-center justify-between p-6 ${i !== 3 ? 'border-b border-gray-50' : ''}`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gray-50 text-gray-500 rounded-2xl">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{item.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  {item.action === 'toggle' ? (
                    <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer shadow-inner">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                    </div>
                  ) : (
                    <button className="text-sm font-bold text-blue-600 hover:underline">Update</button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-red-50 p-8 rounded-3xl border border-red-100 flex items-center justify-between">
            <div>
              <h4 className="font-bold text-red-900">Delete Account</h4>
              <p className="text-xs text-red-700 mt-1">Permanently remove all your travel data.</p>
            </div>
            <button className="p-3 bg-red-100 text-red-600 rounded-2xl hover:bg-red-200 transition-all">
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

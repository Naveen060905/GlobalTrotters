
import React from 'react';
import { Trip } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Users, Activity, Map as MapIcon, TrendingUp, AlertCircle, Clock } from 'lucide-react';

interface AdminViewProps {
  trips: Trip[];
}

export const AdminView: React.FC<AdminViewProps> = ({ trips }) => {
  const data = [
    { name: 'Jan', count: 12 },
    { name: 'Feb', count: 19 },
    { name: 'Mar', count: 15 },
    { name: 'Apr', count: 22 },
    { name: 'May', count: 30 },
    { name: 'Jun', count: 25 },
  ];

  return (
    <div className="space-y-8 pb-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500">Platform-wide analytics and performance tracking.</p>
        </div>
        <div className="flex gap-2">
           <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">System Online</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: '2,842', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Active Trips', value: trips.length.toString(), icon: MapIcon, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'API Requests', value: '45.2k', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Revenue', value: '$12,400', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-3xl font-black text-gray-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-8">User Growth</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#F3F4F6'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 4 ? '#2563EB' : '#93C5FD'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-400" />
              Recent Logs
            </h3>
            <div className="space-y-4">
              {[
                { status: 'success', text: 'Trip #T203 generated' },
                { status: 'warning', text: 'Storage reaching 80%' },
                { status: 'error', text: 'API Failure: Geocoder' },
                { status: 'success', text: 'New Pro user signed up' },
              ].map((log, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <div className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-emerald-500' : log.status === 'warning' ? 'bg-amber-500' : 'bg-red-500'}`}></div>
                  <p className="text-sm text-gray-600 font-medium">{log.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl">
             <div className="flex gap-3">
               <AlertCircle className="w-6 h-6 text-amber-600 shrink-0" />
               <div>
                 <h4 className="font-bold text-amber-900">Maintenance Window</h4>
                 <p className="text-xs text-amber-700 mt-1">Scheduled database migration on Sunday, 02:00 AM UTC. Users will experience read-only mode.</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

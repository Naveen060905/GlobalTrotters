
import React from 'react';
import { Trip } from '../types';
import { CURRENCY_SYMBOLS } from '../constants';
import { Calendar, MapPin, ChevronRight, TrendingUp, DollarSign, Clock, Sparkles, Map } from 'lucide-react';

interface DashboardViewProps {
  trips: Trip[];
  onNavigate: (view: any, id?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ trips, onNavigate }) => {
  const upcomingTrips = (trips || []).filter(t => new Date(t.startDate) > new Date()).slice(0, 3);
  const totalTripsCount = (trips || []).length;

  const INSPIRED_ROUTES = [
    { title: "Amalfi Coast Drive", image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=400", tags: ["Coast", "Luxury", "Italian"] },
    { title: "Kyoto Temple Trail", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=400", tags: ["Temples", "Culture", "History"] },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Dashboard</h1>
          <p className="text-gray-500 mt-1 font-medium">Welcome back! Your journey continues here.</p>
        </div>
        <button 
          onClick={() => onNavigate('create-trip')}
          className="bg-blue-600 text-white px-8 py-3.5 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 active:scale-95"
        >
          <Sparkles className="w-5 h-5" />
          Plan New Adventure
        </button>
      </header>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Calendar, label: 'Planned Trips', value: upcomingTrips.length, color: 'text-blue-600', bg: 'bg-blue-50' },
          { icon: MapPin, label: 'Global Stops', value: '18', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { icon: DollarSign, label: 'Itineraries', value: totalTripsCount, color: 'text-amber-600', bg: 'bg-amber-50' },
          { icon: TrendingUp, label: 'Countries', value: '7', color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-5 shadow-inner`}>
              <stat.icon className="w-7 h-7" />
            </div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-3xl font-black text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          {/* Inspired Routes */}
          <section>
            <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <Map className="w-6 h-6 text-blue-600" />
              Inspired Routes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {INSPIRED_ROUTES.map((route, i) => (
                <div key={i} className="group relative h-56 rounded-[2rem] overflow-hidden shadow-lg cursor-pointer hover:scale-[1.02] transition-all">
                  <img src={route.image} className="absolute inset-0 w-full h-full object-cover brightness-75 group-hover:brightness-50 transition-all duration-500" alt="" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <h3 className="text-white text-xl font-black drop-shadow-md mb-2">{route.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {route.tags.map(tag => (
                        <span key={tag} className="bg-white/20 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-white/20">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-gray-900">Upcoming Trips</h2>
              <button 
                onClick={() => onNavigate('my-trips')}
                className="text-sm font-black text-blue-600 flex items-center gap-1 hover:underline"
              >
                View all <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-5">
              {upcomingTrips.length > 0 ? upcomingTrips.map(trip => (
                <div 
                  key={trip.id}
                  onClick={() => onNavigate('trip-detail', trip.id)}
                  className="group bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden flex"
                >
                  <div className="w-40 h-40 flex-shrink-0 relative overflow-hidden">
                    <img src={trip.coverPhoto} alt={trip.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors truncate">{trip.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-2 font-medium">
                        <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-blue-400" /> {new Date(trip.startDate).toLocaleDateString()}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-red-400" /> {trip.stops.length} stops</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-100">Ready to Go</span>
                      <span className="text-lg font-black text-gray-900">
                        {CURRENCY_SYMBOLS[trip.currency] || '$'}{trip.totalBudget.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-16 bg-white rounded-[2.5rem] border-2 border-dashed border-gray-100">
                  <p className="text-gray-400 font-medium mb-4">No upcoming adventures found.</p>
                  <button 
                    onClick={() => onNavigate('create-trip')}
                    className="text-blue-600 font-black hover:underline text-lg"
                  >
                    Start planning now
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="font-black text-xl text-gray-900 mb-6 flex items-center gap-2">
              <Clock className="w-6 h-6 text-amber-500" />
              Recent Logs
            </h3>
            <div className="space-y-5">
              {[
                { label: 'Updated "Summer Escape"', time: '2h ago' },
                { label: 'Dataset sync completed', time: '5h ago' },
                { label: 'Created "Weekend Getaway"', time: '1d ago' },
              ].map((activity, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                  <div>
                    <p className="text-gray-800 font-bold leading-tight">{activity.label}</p>
                    <p className="text-xs text-gray-400 font-medium mt-1 uppercase tracking-tighter">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-blue-800 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <h3 className="font-black text-xl mb-3 relative z-10">AI Insights</h3>
            <p className="text-sm text-indigo-100 mb-6 leading-relaxed relative z-10 font-medium">
              Based on Tourism Data, popular coastal routes see 40% less crowds on weekdays. Plan accordingly for a smoother experience!
            </p>
            <button className="w-full py-3 bg-white/20 hover:bg-white/30 rounded-xl font-bold backdrop-blur-md transition-all border border-white/20 text-sm">
              View Market Trends
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

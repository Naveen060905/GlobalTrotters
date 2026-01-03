
import React, { useState } from 'react';
import { Trip } from '../types';
import { CURRENCY_SYMBOLS } from '../constants';
import { Search, Grid, List, MapPin, Calendar, Trash2, Edit2, ExternalLink, Filter } from 'lucide-react';

interface MyTripsViewProps {
  trips: Trip[];
  onNavigate: (view: any, id: string) => void;
  onDelete: (id: string) => void;
}

export const MyTripsView: React.FC<MyTripsViewProps> = ({ trips, onNavigate, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredTrips = trips.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Trips</h1>
          <p className="text-gray-500 mt-1">Manage and view your collection of adventures.</p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="bg-white border border-gray-200 rounded-xl flex p-1">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-blue-100 text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Filter trips..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
          />
        </div>
        <button className="flex items-center gap-2 px-6 py-3 border border-gray-200 rounded-2xl bg-white text-gray-700 hover:bg-gray-50 transition-all font-medium shadow-sm">
          <Filter className="w-5 h-5" />
          More Filters
        </button>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTrips.map(trip => (
            <div key={trip.id} className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={trip.coverPhoto} 
                  alt={trip.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gray-900">
                  {trip.isPublic ? 'Public' : 'Private'}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <button 
                    onClick={() => onNavigate('trip-detail', trip.id)}
                    className="w-full bg-white text-gray-900 py-2.5 rounded-xl font-bold text-sm shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform"
                  >
                    View Itinerary
                  </button>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-2 truncate">{trip.name}</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2 h-10">{trip.description}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-red-500" />
                    {trip.stops.length} Stops in {new Array(new Set(trip.stops.map(s => s.country)).size).length} countries
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="text-lg font-bold text-gray-900">
                    {CURRENCY_SYMBOLS[trip.currency] || '$'}{trip.totalBudget.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => onNavigate('trip-detail', trip.id)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit Trip"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onDelete(trip.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Trip"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors" title="Share Trip">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTrips.map(trip => (
            <div 
              key={trip.id} 
              className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center gap-6 hover:shadow-md transition-all"
            >
              <img src={trip.coverPhoto} className="w-24 h-24 rounded-xl object-cover" alt="" />
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-gray-900 truncate">{trip.name}</h3>
                <p className="text-sm text-gray-500 line-clamp-1 mb-2">{trip.description}</p>
                <div className="flex gap-4">
                  <span className="text-xs text-gray-500 flex items-center gap-1"><Calendar className="w-3 h-3" /> {trip.startDate}</span>
                  <span className="text-xs text-gray-500 flex items-center gap-1"><MapPin className="w-3 h-3" /> {trip.stops.length} stops</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-gray-900">
                  {CURRENCY_SYMBOLS[trip.currency] || '$'}{trip.totalBudget.toLocaleString()}
                </p>
                <div className="flex gap-2 mt-2">
                  <button onClick={() => onNavigate('trip-detail', trip.id)} className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-bold hover:bg-blue-100 transition-colors">Edit</button>
                  <button onClick={() => onDelete(trip.id)} className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-sm font-bold hover:bg-red-100 transition-colors">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

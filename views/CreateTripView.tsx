
import React, { useState } from 'react';
import { Camera, Calendar, FileText, ArrowRight, X, Coins } from 'lucide-react';
import { Trip } from '../types';
import { CURRENCY_SYMBOLS } from '../constants';

interface CreateTripViewProps {
  onAdd: (trip: Trip) => void;
  userId: string;
}

export const CreateTripView: React.FC<CreateTripViewProps> = ({ onAdd, userId }) => {
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState(1000);
  const [currency, setCurrency] = useState('USD');
  const [coverPhoto, setCoverPhoto] = useState('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1200');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTrip: Trip = {
      id: Date.now().toString(),
      userId,
      name,
      startDate,
      endDate,
      description,
      coverPhoto,
      totalBudget: budget,
      currency,
      isPublic: false,
      stops: []
    };
    onAdd(newTrip);
  };

  const currentSymbol = CURRENCY_SYMBOLS[currency] || '$';

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-8 animate-in slide-in-from-bottom-8 duration-700">
      <div className="text-center">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Plan a New Adventure</h1>
        <p className="text-gray-500">Every great story starts with a single step. Tell us about your next journey.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="h-64 relative bg-gray-100 group">
          <img src={coverPhoto} alt="Trip cover" className="w-full h-full object-cover transition-all duration-700 group-hover:brightness-75" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <label className="bg-white text-gray-900 px-6 py-3 rounded-2xl font-bold shadow-2xl cursor-pointer flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
              <Camera className="w-5 h-5" />
              Change Cover Photo
              <input 
                type="file" 
                className="hidden" 
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setCoverPhoto(URL.createObjectURL(file));
                }} 
              />
            </label>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
            <h2 className="text-white text-2xl font-bold truncate">{name || 'Your Epic Journey'}</h2>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Trip Title</label>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. 2024 Mediterranean Cruise"
                className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all text-lg font-medium"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Start Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="date" 
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">End Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="date" 
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all font-medium"
                />
              </div>
            </div>

            <div className="col-span-1 md:col-span-2">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-1">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Currency</label>
                  <div className="relative">
                    <Coins className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select 
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all font-medium appearance-none"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="INR">INR (₹)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="JPY">JPY (¥)</option>
                    </select>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-bold text-gray-700">Estimated Budget</label>
                    <span className="text-xl font-black text-blue-600">{currentSymbol}{budget.toLocaleString()}</span>
                  </div>
                  <div className="pt-2">
                    <input 
                      type="range" 
                      min="100" 
                      max="500000" 
                      step="100"
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-tight">
                      <span>Low ({currentSymbol}100)</span>
                      <span>High ({currentSymbol}500k+)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
              <div className="relative">
                <FileText className="absolute left-4 top-4 text-gray-400 w-5 h-5" />
                <textarea 
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What's the vibe? Any specific goals for this trip?"
                  className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all font-medium resize-none"
                ></textarea>
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 active:scale-[0.98]"
          >
            Create My Trip
            <ArrowRight className="w-6 h-6" />
          </button>
        </form>
      </div>
    </div>
  );
};

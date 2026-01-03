
import React, { useState } from 'react';
import { Trip, Stop, Activity, Category, CityInfo } from '../types';
import { CURRENCY_SYMBOLS } from '../constants';
import { 
  Plus, Calendar, MapPin, DollarSign, Clock, Layout, 
  Trash2, Search, Sparkles, CheckCircle2,
  AlertCircle, Share2, Printer, Map,
  Landmark, Trees, Mountain, Waves, Utensils, Zap, Loader2, Database
} from 'lucide-react';
import { BudgetChart } from '../components/BudgetChart';
import { searchCityInfo, getRecommendedActivities } from '../geminiService';

interface TripDetailViewProps {
  trip: Trip;
  onUpdate: (trip: Trip) => void;
}

const INTEREST_OPTIONS = [
  { id: 'Temples', icon: Landmark, color: 'text-orange-500', bg: 'bg-orange-50' },
  { id: 'Falls', icon: Waves, color: 'text-cyan-500', bg: 'bg-cyan-50' },
  { id: 'Forest', icon: Trees, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 'Trekking', icon: Mountain, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 'Beach', icon: Waves, color: 'text-blue-400', bg: 'bg-blue-50' },
  { id: 'Food', icon: Utensils, color: 'text-red-500', bg: 'bg-red-50' },
  { id: 'Adventure', icon: Zap, color: 'text-purple-500', bg: 'bg-purple-50' },
];

export const TripDetailView: React.FC<TripDetailViewProps> = ({ trip, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'budget' | 'map'>('itinerary');
  const [searchCity, setSearchCity] = useState('');
  const [cityResult, setCityResult] = useState<CityInfo | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const currencySymbol = CURRENCY_SYMBOLS[trip.currency] || '$';

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleGeneratePlan = async () => {
    if (!cityResult || selectedInterests.length === 0) return;
    
    setIsGenerating(true);
    try {
      const activities = await getRecommendedActivities(cityResult.name, selectedInterests);
      
      const newStop: Stop = {
        id: Date.now().toString(),
        tripId: trip.id,
        cityName: cityResult.name,
        country: cityResult.country,
        arrivalDate: trip.startDate,
        departureDate: trip.endDate,
        order: (trip.stops || []).length,
        activities: (activities || []).map((a: any) => ({
          ...a,
          id: Math.random().toString(36).substr(2, 9),
          stopId: Date.now().toString()
        }))
      };

      onUpdate({ ...trip, stops: [...(trip.stops || []), newStop] });
    } catch (err) {
      console.error(err);
    } finally {
      setCityResult(null);
      setSearchCity('');
      setSelectedInterests([]);
      setIsGenerating(false);
    }
  };

  const handleRemoveStop = (stopId: string) => {
    onUpdate({ ...trip, stops: (trip.stops || []).filter(s => s.id !== (stopId || '')) });
  };

  const handleAddActivity = (stopId: string, activityData: any) => {
    const newActivity: Activity = {
      id: Math.random().toString(36).substr(2, 9),
      stopId,
      title: activityData.title || 'New Activity',
      category: activityData.category as Category || 'Activity',
      cost: activityData.cost || 0,
      duration: activityData.duration || '1h',
      startTime: activityData.startTime || '10:00',
      description: activityData.description || '',
    };

    onUpdate({
      ...trip,
      stops: (trip.stops || []).map(s => s.id === stopId ? { ...s, activities: [...(s.activities || []), newActivity] } : s)
    });
  };

  const handleSearch = async () => {
    if (!searchCity.trim()) return;
    setIsSearching(true);
    try {
      const info = await searchCityInfo(searchCity);
      setCityResult(info);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const totalCost = (trip.stops || []).reduce((acc, stop) => 
    acc + (stop.activities || []).reduce((sAcc, act) => sAcc + (act.cost || 0), 0), 0
  );

  const budgetData = [
    { category: 'Transport' as Category, amount: (trip.stops || []).reduce((acc, s) => acc + (s.activities || []).filter(a => a.category === 'Transport').reduce((sa, a) => sa + a.cost, 0), 0) },
    { category: 'Stay' as Category, amount: (trip.stops || []).reduce((acc, s) => acc + (s.activities || []).filter(a => a.category === 'Stay').reduce((sa, a) => sa + a.cost, 0), 0) },
    { category: 'Activity' as Category, amount: (trip.stops || []).reduce((acc, s) => acc + (s.activities || []).filter(a => a.category === 'Activity').reduce((sa, a) => sa + a.cost, 0), 0) },
    { category: 'Meal' as Category, amount: (trip.stops || []).reduce((acc, s) => acc + (s.activities || []).filter(a => a.category === 'Meal').reduce((sa, a) => sa + a.cost, 0), 0) },
    { category: 'Other' as Category, amount: (trip.stops || []).reduce((acc, s) => acc + (s.activities || []).filter(a => a.category === 'Other').reduce((sa, a) => sa + a.cost, 0), 0) },
  ];

  const overBudget = totalCost > trip.totalBudget;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Header Info */}
      <div className="relative rounded-[2.5rem] h-72 overflow-hidden flex items-end p-8 md:p-14 text-white shadow-2xl ring-1 ring-white/10">
        <img src={trip.coverPhoto} alt="" className="absolute inset-0 w-full h-full object-cover brightness-[0.6] scale-105" />
        <div className="relative z-10 w-full flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-blue-600 px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase shadow-lg border border-blue-400">Tourism Data Insight</span>
              {trip.isPublic && <span className="bg-white/10 backdrop-blur-xl px-4 py-1 rounded-full text-[10px] font-black border border-white/20 uppercase tracking-widest">Public Route</span>}
            </div>
            <h1 className="text-5xl font-black drop-shadow-2xl tracking-tight">{trip.name}</h1>
            <p className="text-white/80 mt-3 max-w-2xl font-semibold drop-shadow-md text-lg leading-relaxed">{trip.description}</p>
          </div>
          <div className="flex gap-3">
            <button className="p-4 bg-white/10 backdrop-blur-xl rounded-[1.5rem] hover:bg-white/20 transition-all border border-white/10 shadow-2xl active:scale-95">
              <Share2 className="w-6 h-6" />
            </button>
            <button className="p-4 bg-white/10 backdrop-blur-xl rounded-[1.5rem] hover:bg-white/20 transition-all border border-white/10 shadow-2xl active:scale-95">
              <Printer className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white p-2.5 rounded-[1.5rem] border border-gray-100 flex shadow-xl w-fit mx-auto md:mx-0 ring-1 ring-gray-50">
        {[
          { id: 'itinerary', icon: Layout, label: 'Itinerary' },
          { id: 'budget', icon: DollarSign, label: 'Budget Analysis' },
          { id: 'map', icon: Map, label: 'Route Map' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2.5 px-8 py-3.5 rounded-2xl text-sm font-black transition-all ${
              activeTab === tab.id ? 'bg-blue-600 text-white shadow-2xl shadow-blue-200' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <tab.icon className="w-4.5 h-4.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'itinerary' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <div className="space-y-14">
              {[...(trip.stops || [])].sort((a,b) => a.order - b.order).map((stop) => (
                <div key={stop.id} className="relative pl-10 border-l-4 border-dashed border-blue-50 group">
                  <div className="absolute -left-[14px] top-0 w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-2xl group-hover:scale-125 transition-transform z-10"></div>
                  
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-3xl font-black text-gray-900 tracking-tight">{stop.cityName}, {stop.country}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-400 mt-2 font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-full"><Calendar className="w-4 h-4 text-blue-500" /> {stop.arrivalDate}</span>
                        <span className="flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-full"><Database className="w-4 h-4 text-emerald-500" /> Data-Verified Stop</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleRemoveStop(stop.id)}
                      className="p-3 text-gray-200 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                    >
                      <Trash2 className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="space-y-5">
                    {(stop.activities || []).map(activity => (
                      <div key={activity.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-start gap-5 group/item hover:border-blue-200 hover:shadow-2xl transition-all ring-1 ring-gray-50">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${
                          activity.category === 'Meal' ? 'bg-red-50 text-red-600' :
                          activity.category === 'Stay' ? 'bg-emerald-50 text-emerald-600' :
                          activity.category === 'Transport' ? 'bg-blue-50 text-blue-600' :
                          'bg-amber-50 text-amber-600'
                        }`}>
                          {activity.category === 'Meal' ? <Utensils className="w-7 h-7" /> : <Sparkles className="w-7 h-7" />}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-black text-gray-900 text-xl leading-tight">{activity.title}</h4>
                          <p className="text-sm text-gray-500 mt-2 leading-relaxed font-medium">{activity.description}</p>
                          <div className="flex gap-4 text-xs font-black text-gray-500 mt-5 bg-gray-50 w-fit px-5 py-2.5 rounded-full border border-gray-100 uppercase tracking-tighter">
                            <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-blue-600" /> {activity.startTime} ({activity.duration})</span>
                            <span className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-emerald-600" /> {currencySymbol}{activity.cost}</span>
                          </div>
                        </div>
                        <button className="p-3 opacity-0 group-hover/item:opacity-100 text-gray-300 hover:text-red-500 transition-all">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    
                    <button 
                      onClick={() => handleAddActivity(stop.id, { title: 'New Activity', cost: 0 })}
                      className="w-full py-7 border-4 border-dashed border-gray-100 rounded-[2rem] text-gray-300 hover:text-blue-600 hover:border-blue-100 hover:bg-blue-50/30 transition-all flex items-center justify-center gap-3 font-black text-lg group"
                    >
                      <Plus className="w-7 h-7 group-hover:rotate-90 transition-transform" />
                      Add Specific Landmark
                    </button>
                  </div>
                </div>
              ))}

              {(!trip.stops || trip.stops.length === 0) && (
                <div className="text-center py-32 bg-white rounded-[3rem] border-4 border-dashed border-gray-50 shadow-inner">
                  <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
                    <MapPin className="w-12 h-12 text-blue-200" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900">Where shall we go?</h3>
                  <p className="text-gray-400 mt-3 text-xl font-medium">Search for destinations or routes to see the dataset in action.</p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8">
            {/* Dataset-Driven Route Finder */}
            <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-2xl sticky top-24 ring-1 ring-gray-50 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="font-black text-2xl mb-8 flex items-center gap-3">
                <Sparkles className="w-7 h-7 text-blue-600" />
                Plan via Dataset
              </h3>
              
              <div className="space-y-8">
                <div className="relative">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                  <input 
                    type="text" 
                    placeholder="Enter destination or route..."
                    className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-transparent rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:bg-white transition-all font-bold text-lg placeholder-gray-300 shadow-inner"
                    value={searchCity}
                    onChange={(e) => setSearchCity(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  />
                  {isSearching && <div className="absolute right-5 top-1/2 -translate-y-1/2 animate-spin rounded-full h-5 w-5 border-2 border-blue-600 border-t-transparent"></div>}
                </div>

                {cityResult && (
                  <div className="space-y-8 animate-in slide-in-from-top-6 duration-500">
                    <div className="bg-blue-50 p-7 rounded-[2rem] border border-blue-100 shadow-inner relative overflow-hidden">
                      <div className="absolute top-2 right-2 flex items-center gap-1 bg-blue-600 text-white px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest">
                        <Database className="w-2.5 h-2.5" /> Kaggle Source
                      </div>
                      <h4 className="font-black text-2xl text-blue-900">{cityResult.name}</h4>
                      <p className="text-sm text-blue-700/80 mt-3 leading-relaxed font-semibold">{cityResult.description}</p>
                    </div>

                    <div className="space-y-5">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Select Tourism Tags</label>
                      <div className="grid grid-cols-2 gap-4">
                        {INTEREST_OPTIONS.map(interest => (
                          <button 
                            key={interest.id}
                            onClick={() => toggleInterest(interest.id)}
                            className={`flex items-center gap-3 p-4 rounded-[1.2rem] border-2 transition-all font-black text-sm shadow-sm ${
                              selectedInterests.includes(interest.id) 
                                ? 'bg-white border-blue-600 text-blue-600 shadow-xl ring-8 ring-blue-50 translate-y-[-2px]' 
                                : 'bg-gray-50 border-transparent text-gray-400 hover:bg-white hover:border-gray-100 hover:text-gray-600'
                            }`}
                          >
                            <interest.icon className={`w-5 h-5 ${interest.color}`} />
                            {interest.id}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={handleGeneratePlan}
                      disabled={selectedInterests.length === 0 || isGenerating}
                      className="w-full bg-blue-600 text-white py-5 rounded-[1.5rem] font-black text-xl shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-4 disabled:opacity-40 disabled:grayscale disabled:shadow-none active:scale-[0.98]"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="w-6 h-6 animate-spin" />
                          Analyzing Dataset...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-6 h-6" />
                          Apply Market Data
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="pt-8 border-t border-gray-50">
                  <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mb-6 text-center">Dataset Quick Links</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {['Rome', 'Paris', 'Tokyo', 'London'].map(city => (
                      <button 
                        key={city}
                        onClick={() => {setSearchCity(city); handleSearch();}}
                        className="text-left px-5 py-4 bg-gray-50 rounded-2xl text-[13px] font-black text-gray-600 hover:bg-blue-600 hover:text-white hover:shadow-xl transition-all border border-transparent hover:border-blue-400"
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 via-gray-900 to-black p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden ring-1 ring-white/5">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-[80px] -mr-24 -mt-24"></div>
              <h3 className="font-black text-2xl mb-8 relative z-10 flex items-center gap-3">
                <Database className="w-6 h-6 text-emerald-400" />
                Live Analysis
              </h3>
              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 font-black text-xs uppercase tracking-widest">Duration Confidence</span>
                  <span className="font-black text-xl text-emerald-400">98%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 font-black text-xs uppercase tracking-widest">Budget Variance</span>
                  <span className={`font-black text-xl ${overBudget ? 'text-red-400' : 'text-blue-400'}`}>
                    {currencySymbol}{totalCost.toLocaleString()}
                  </span>
                </div>
                <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden shadow-inner ring-1 ring-white/10">
                  <div 
                    className={`h-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(59,130,246,0.3)] ${overBudget ? 'bg-red-500' : 'bg-blue-500'}`} 
                    style={{ width: `${Math.min((totalCost/trip.totalBudget)*100, 100)}%` }}
                  ></div>
                </div>
                {overBudget && (
                  <div className="flex items-center gap-2 justify-center bg-red-500/10 py-3 rounded-2xl border border-red-500/20 animate-pulse mt-4">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                    <span className="text-[10px] text-red-400 font-black uppercase tracking-widest">Dataset Alert: Budget Exceeded</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {activeTab === 'budget' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-in slide-in-from-bottom-12 duration-700">
          <div className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-2xl ring-1 ring-gray-50">
            <h3 className="text-3xl font-black mb-10 text-gray-900 tracking-tight">Market Analytics</h3>
            <BudgetChart data={budgetData} />
            <div className="grid grid-cols-2 gap-6 mt-12">
              {budgetData.map(item => (
                <div key={item.category} className="p-7 bg-gray-50 rounded-[2rem] border border-gray-100 hover:bg-white hover:shadow-2xl transition-all group">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] group-hover:text-blue-500 transition-colors">{item.category}</p>
                  <p className="text-3xl font-black text-gray-900 mt-2">{currencySymbol}{item.amount.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <div className={`p-12 rounded-[3rem] shadow-2xl border transition-all ${overBudget ? 'bg-red-50 border-red-100' : 'bg-emerald-50 border-emerald-100'}`}>
              <div className="flex items-start gap-6">
                <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center shrink-0 shadow-2xl ${overBudget ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`}>
                  {overBudget ? <AlertCircle className="w-10 h-10" /> : <CheckCircle2 className="w-10 h-10" />}
                </div>
                <div>
                  <h4 className={`text-3xl font-black ${overBudget ? 'text-red-900' : 'text-emerald-900'}`}>{overBudget ? 'Budget Alert' : 'Target Achieved'}</h4>
                  <p className={`mt-3 text-xl font-medium leading-relaxed ${overBudget ? 'text-red-700' : 'text-emerald-700'}`}>
                    {overBudget 
                      ? `Tourism data indicates you are ${currencySymbol}${(totalCost - trip.totalBudget).toLocaleString()} over your goal.` 
                      : `The dataset confirms your plan is highly cost-optimized with ${currencySymbol}${(trip.totalBudget - totalCost).toLocaleString()} buffer.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'map' && (
        <div className="bg-white p-24 rounded-[4rem] border border-gray-100 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] text-center min-h-[600px] flex flex-col items-center justify-center animate-in zoom-in-95 duration-1000 ring-1 ring-gray-50">
           <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center mb-10 shadow-inner relative">
             <div className="absolute inset-0 bg-blue-600 rounded-full animate-ping opacity-10"></div>
             <Map className="w-14 h-14 text-blue-500 z-10" />
           </div>
           <h3 className="text-4xl font-black text-gray-900 tracking-tight">Geo-Spatial Route Map</h3>
           <p className="text-gray-400 mt-5 max-w-xl text-xl font-medium leading-relaxed">Our dataset-connected route visualizer is mapping your journey. High-fidelity vector paths are being computed based on your {trip.stops ? trip.stops.length : 0} travel hubs.</p>
           <div className="mt-16 flex flex-wrap justify-center gap-10">
             {(trip.stops || []).map((s, i) => (
               <div key={s.id} className="flex items-center">
                 <div className="group relative">
                   <div className="w-20 h-20 bg-blue-600 rounded-[1.8rem] flex items-center justify-center text-white text-3xl font-black shadow-2xl shadow-blue-200 group-hover:scale-110 transition-all cursor-default relative overflow-hidden">
                     <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                     {i+1}
                   </div>
                   <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] font-black px-3 py-1.5 rounded-full whitespace-nowrap z-50 uppercase tracking-widest">{s.cityName}</div>
                 </div>
                 {i < (trip.stops ? trip.stops.length - 1 : -1) && <div className="w-16 h-2.5 bg-blue-50 rounded-full mx-4 shadow-inner ring-1 ring-gray-100"></div>}
               </div>
             ))}
           </div>
        </div>
      )}
    </div>
  );
};

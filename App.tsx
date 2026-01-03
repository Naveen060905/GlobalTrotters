
import React, { useState, useEffect, useCallback } from 'react';
import { User, Trip, AppState, CityInfo } from './types';
import { INITIAL_USER, DUMMY_TRIPS } from './constants';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';

// Views
import { DashboardView } from './views/DashboardView';
import { LoginView } from './views/LoginView';
import { MyTripsView } from './views/MyTripsView';
import { CreateTripView } from './views/CreateTripView';
import { TripDetailView } from './views/TripDetailView';
import { ProfileView } from './views/ProfileView';
import { AdminView } from './views/AdminView';

export default function App() {
  const [state, setState] = useState<AppState>({
    user: null, // Start logged out
    trips: DUMMY_TRIPS,
    view: 'login',
    selectedTripId: null,
  });

  const handleLogin = (user: User) => {
    setState(prev => ({ ...prev, user, view: 'dashboard' }));
  };

  const handleLogout = () => {
    setState(prev => ({ ...prev, user: null, view: 'login' }));
  };

  const navigate = (view: AppState['view'], tripId: string | null = null) => {
    setState(prev => ({ ...prev, view, selectedTripId: tripId }));
  };

  const handleUpdateTrip = (updatedTrip: Trip) => {
    setState(prev => ({
      ...prev,
      trips: prev.trips.map(t => t.id === updatedTrip.id ? updatedTrip : t)
    }));
  };

  const handleDeleteTrip = (tripId: string) => {
    setState(prev => ({
      ...prev,
      trips: prev.trips.filter(t => t.id !== tripId)
    }));
  };

  const handleAddTrip = (newTrip: Trip) => {
    setState(prev => ({
      ...prev,
      trips: [newTrip, ...prev.trips],
      view: 'my-trips'
    }));
  };

  // Auth Guard & Layout
  if (!state.user && state.view !== 'login') {
    return <LoginView onLogin={handleLogin} />;
  }

  const renderView = () => {
    switch (state.view) {
      case 'login':
        return <LoginView onLogin={handleLogin} />;
      case 'dashboard':
        return <DashboardView trips={state.trips} onNavigate={navigate} />;
      case 'my-trips':
        return <MyTripsView trips={state.trips} onNavigate={navigate} onDelete={handleDeleteTrip} />;
      case 'create-trip':
        return <CreateTripView onAdd={handleAddTrip} userId={state.user?.id || ''} />;
      case 'trip-detail':
        const trip = state.trips.find(t => t.id === state.selectedTripId);
        return trip ? <TripDetailView trip={trip} onUpdate={handleUpdateTrip} /> : <div>Trip not found</div>;
      case 'profile':
        return <ProfileView user={state.user!} />;
      case 'admin':
        return <AdminView trips={state.trips} />;
      default:
        return <DashboardView trips={state.trips} onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {state.user && (
        <Navbar 
          userName={state.user.name} 
          onNavigate={navigate} 
          onLogout={handleLogout} 
        />
      )}
      <div className="flex flex-1 overflow-hidden">
        {state.user && (
          <Sidebar 
            currentView={state.view} 
            onNavigate={navigate} 
            isAdmin={state.user.email === 'alex@globaltrotters.com'} 
          />
        )}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}

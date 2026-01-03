
export type Category = 'Transport' | 'Stay' | 'Activity' | 'Meal' | 'Other';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  preferences?: string[];
}

export interface Activity {
  id: string;
  stopId: string;
  title: string;
  category: Category;
  cost: number;
  duration: string;
  startTime: string;
  description?: string;
  image?: string;
}

export interface Stop {
  id: string;
  tripId: string;
  cityName: string;
  country: string;
  arrivalDate: string;
  departureDate: string;
  order: number;
  activities: Activity[];
}

export interface Trip {
  id: string;
  userId: string;
  name: string;
  startDate: string;
  endDate: string;
  description: string;
  coverPhoto: string;
  totalBudget: number;
  currency: string; // e.g., 'USD', 'INR', etc.
  isPublic: boolean;
  stops: Stop[];
}

export interface CityInfo {
  name: string;
  country: string;
  popularity: number; // 1-10
  costIndex: number; // 1-5 ($ to $$$$$)
  description: string;
  topActivities: string[];
}

export interface AppState {
  user: User | null;
  trips: Trip[];
  view: 'login' | 'dashboard' | 'my-trips' | 'create-trip' | 'trip-detail' | 'profile' | 'admin' | 'public-trip';
  selectedTripId: string | null;
}


import { Trip, User } from './types';

export const INITIAL_USER: User = {
  id: 'u1',
  name: 'Alex Wanderer',
  email: 'alex@globaltrotters.com',
  avatar: 'https://picsum.photos/seed/alex/200',
  preferences: ['Beach', 'Hiking', 'Local Food']
};

export const DUMMY_TRIPS: Trip[] = [
  {
    id: 't1',
    userId: 'u1',
    name: 'European Summer Escape',
    startDate: '2024-07-01',
    endDate: '2024-07-15',
    description: 'Exploring the Mediterranean coast and historic cities.',
    coverPhoto: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=1200',
    totalBudget: 5000,
    currency: 'USD',
    isPublic: true,
    stops: [
      {
        id: 's1',
        tripId: 't1',
        cityName: 'Rome',
        country: 'Italy',
        arrivalDate: '2024-07-01',
        departureDate: '2024-07-05',
        order: 0,
        activities: [
          { id: 'a1', stopId: 's1', title: 'Colosseum Tour', category: 'Activity', cost: 50, duration: '3h', startTime: '09:00', image: 'https://picsum.photos/seed/rome1/400/300' },
          { id: 'a2', stopId: 's1', title: 'Trastevere Dinner', category: 'Meal', cost: 40, duration: '2h', startTime: '20:00' }
        ]
      },
      {
        id: 's2',
        tripId: 't1',
        cityName: 'Nice',
        country: 'France',
        arrivalDate: '2024-07-05',
        departureDate: '2024-07-10',
        order: 1,
        activities: [
          { id: 'a3', stopId: 's2', title: 'Beach Club Day', category: 'Activity', cost: 100, duration: '6h', startTime: '11:00' }
        ]
      }
    ]
  },
  {
    id: 't2',
    userId: 'u1',
    name: 'Kyoto Fall Foliage',
    startDate: '2024-11-10',
    endDate: '2024-11-18',
    description: 'Quiet temples and vibrant red leaves in Japan.',
    coverPhoto: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200',
    totalBudget: 3500,
    currency: 'USD',
    isPublic: false,
    stops: []
  }
];

export const CURRENCY_SYMBOLS: Record<string, string> = {
  'USD': '$',
  'EUR': '€',
  'INR': '₹',
  'GBP': '£',
  'JPY': '¥',
  'AUD': 'A$',
  'CAD': 'C$'
};

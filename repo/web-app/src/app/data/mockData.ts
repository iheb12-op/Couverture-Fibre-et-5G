export interface CoverageData {
  fiber: {
    available: boolean;
    quality: 'excellent' | 'good' | 'moderate' | 'unavailable';
    speed?: string;
    provider?: string;
  };
  mobile5g: {
    available: boolean;
    quality: 'excellent' | 'good' | 'moderate' | 'unavailable';
    speed?: string;
    provider?: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  coverageZones: Array<{
    lat: number;
    lng: number;
    radius: number;
    type: 'fiber' | '5g';
    quality: 'excellent' | 'good' | 'moderate';
  }>;
}

export const mockAddresses: Record<string, CoverageData> = {
  'tunis': {
    fiber: {
      available: true,
      quality: 'excellent',
      speed: 'jusqu\'à 1 Gb/s',
      provider: 'Tunisie Telecom, Orange Tunisie, Ooredoo'
    },
    mobile5g: {
      available: true,
      quality: 'excellent',
      speed: 'jusqu\'à 500 Mb/s',
      provider: 'Ooredoo, Orange Tunisie'
    },
    coordinates: { lat: 36.8065, lng: 10.1815 },
    coverageZones: [
      { lat: 36.8065, lng: 10.1815, radius: 2000, type: 'fiber', quality: 'excellent' },
      { lat: 36.8065, lng: 10.1815, radius: 1500, type: '5g', quality: 'excellent' }
    ]
  },
  'sfax': {
    fiber: {
      available: true,
      quality: 'excellent',
      speed: 'jusqu\'à 500 Mb/s',
      provider: 'Tunisie Telecom, Orange Tunisie'
    },
    mobile5g: {
      available: true,
      quality: 'good',
      speed: 'jusqu\'à 300 Mb/s',
      provider: 'Ooredoo, Orange Tunisie'
    },
    coordinates: { lat: 34.7406, lng: 10.7603 },
    coverageZones: [
      { lat: 34.7406, lng: 10.7603, radius: 1800, type: 'fiber', quality: 'excellent' },
      { lat: 34.7406, lng: 10.7603, radius: 1200, type: '5g', quality: 'good' }
    ]
  },
  'sousse': {
    fiber: {
      available: true,
      quality: 'excellent',
      speed: 'jusqu\'à 500 Mb/s',
      provider: 'Tunisie Telecom, Ooredoo'
    },
    mobile5g: {
      available: true,
      quality: 'good',
      speed: 'jusqu\'à 250 Mb/s',
      provider: 'Ooredoo, Orange Tunisie'
    },
    coordinates: { lat: 35.8256, lng: 10.6369 },
    coverageZones: [
      { lat: 35.8256, lng: 10.6369, radius: 1700, type: 'fiber', quality: 'excellent' },
      { lat: 35.8256, lng: 10.6369, radius: 1100, type: '5g', quality: 'good' }
    ]
  },
  'kairouan': {
    fiber: {
      available: true,
      quality: 'good',
      speed: 'jusqu\'à 200 Mb/s',
      provider: 'Tunisie Telecom'
    },
    mobile5g: {
      available: true,
      quality: 'moderate',
      speed: 'jusqu\'à 150 Mb/s',
      provider: 'Ooredoo'
    },
    coordinates: { lat: 35.6781, lng: 10.0963 },
    coverageZones: [
      { lat: 35.6781, lng: 10.0963, radius: 1400, type: 'fiber', quality: 'good' },
      { lat: 35.6781, lng: 10.0963, radius: 800, type: '5g', quality: 'moderate' }
    ]
  },
  'bizerte': {
    fiber: {
      available: true,
      quality: 'good',
      speed: 'jusqu\'à 300 Mb/s',
      provider: 'Tunisie Telecom, Orange Tunisie'
    },
    mobile5g: {
      available: true,
      quality: 'good',
      speed: 'jusqu\'à 200 Mb/s',
      provider: 'Orange Tunisie'
    },
    coordinates: { lat: 37.2746, lng: 9.8739 },
    coverageZones: [
      { lat: 37.2746, lng: 9.8739, radius: 1500, type: 'fiber', quality: 'good' },
      { lat: 37.2746, lng: 9.8739, radius: 1000, type: '5g', quality: 'good' }
    ]
  },
  'gabès': {
    fiber: {
      available: true,
      quality: 'good',
      speed: 'jusqu\'à 200 Mb/s',
      provider: 'Tunisie Telecom'
    },
    mobile5g: {
      available: true,
      quality: 'moderate',
      speed: 'jusqu\'à 120 Mb/s',
      provider: 'Ooredoo'
    },
    coordinates: { lat: 33.8815, lng: 10.0982 },
    coverageZones: [
      { lat: 33.8815, lng: 10.0982, radius: 1300, type: 'fiber', quality: 'good' },
      { lat: 33.8815, lng: 10.0982, radius: 900, type: '5g', quality: 'moderate' }
    ]
  },
  'ariana': {
    fiber: {
      available: true,
      quality: 'excellent',
      speed: 'jusqu\'à 1 Gb/s',
      provider: 'Tunisie Telecom, Orange Tunisie, Ooredoo'
    },
    mobile5g: {
      available: true,
      quality: 'excellent',
      speed: 'jusqu\'à 400 Mb/s',
      provider: 'Ooredoo, Orange Tunisie'
    },
    coordinates: { lat: 36.8625, lng: 10.1956 },
    coverageZones: [
      { lat: 36.8625, lng: 10.1956, radius: 1900, type: 'fiber', quality: 'excellent' },
      { lat: 36.8625, lng: 10.1956, radius: 1400, type: '5g', quality: 'excellent' }
    ]
  },
  'nabeul': {
    fiber: {
      available: true,
      quality: 'good',
      speed: 'jusqu\'à 300 Mb/s',
      provider: 'Tunisie Telecom, Orange Tunisie'
    },
    mobile5g: {
      available: true,
      quality: 'good',
      speed: 'jusqu\'à 200 Mb/s',
      provider: 'Ooredoo'
    },
    coordinates: { lat: 36.4561, lng: 10.7376 },
    coverageZones: [
      { lat: 36.4561, lng: 10.7376, radius: 1500, type: 'fiber', quality: 'good' },
      { lat: 36.4561, lng: 10.7376, radius: 1000, type: '5g', quality: 'good' }
    ]
  },
  'monastir': {
    fiber: {
      available: true,
      quality: 'excellent',
      speed: 'jusqu\'à 500 Mb/s',
      provider: 'Tunisie Telecom, Ooredoo'
    },
    mobile5g: {
      available: true,
      quality: 'good',
      speed: 'jusqu\'à 250 Mb/s',
      provider: 'Ooredoo, Orange Tunisie'
    },
    coordinates: { lat: 35.7643, lng: 10.8113 },
    coverageZones: [
      { lat: 35.7643, lng: 10.8113, radius: 1600, type: 'fiber', quality: 'excellent' },
      { lat: 35.7643, lng: 10.8113, radius: 1100, type: '5g', quality: 'good' }
    ]
  }
};

export function getCoverageByAddress(address: string): CoverageData | null {
  const normalizedAddress = address.toLowerCase().trim();

  for (const [city, data] of Object.entries(mockAddresses)) {
    if (normalizedAddress.includes(city)) {
      return data;
    }
  }

  return null;
}

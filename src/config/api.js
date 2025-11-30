// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://api.georide.com', // Replace with your actual API base URL
  API_KEY: 'your-api-key-here', // Replace with your actual API key
  TIMEOUT: 10000,
};

// Mock Mode Toggle
export const MOCK_MODE = true; // Set to false to use real API

// Map Configuration
export const MAP_CONFIG = {
  INITIAL_REGION: {
    latitude: 23.8103, // Dhaka, Bangladesh
    longitude: 90.4125,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  },
  DEFAULT_ZOOM: 15,
};

// App Configuration
export const APP_CONFIG = {
  APP_NAME: 'GeoRide',
  CURRENCY: 'BDT',
  CURRENCY_SYMBOL: '৳',
};

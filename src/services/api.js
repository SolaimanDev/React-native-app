import axios from 'axios';
import { API_CONFIG, MOCK_MODE } from '../config/api';

// Import mock data
import divisionsData from '../data/divisions.json';
import districtsData from '../data/districts.json';
import upazilasData from '../data/upazilas.json';
import unionsData from '../data/unions.json';
import landmarksData from '../data/landmarks.json';
import nearestDriversData from '../data/nearestDrivers.json';
import routesData from '../data/routes.json';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': API_CONFIG.API_KEY,
  },
});

// Helper function to simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data functions
const mockAPI = {
  reverseGeocode: async (lat, lon) => {
    await delay();
    // Find nearest upazila
    const nearest = upazilasData.reduce((prev, curr) => {
      const prevDist = Math.sqrt(
        Math.pow(prev.coordinates.latitude - lat, 2) +
        Math.pow(prev.coordinates.longitude - lon, 2)
      );
      const currDist = Math.sqrt(
        Math.pow(curr.coordinates.latitude - lat, 2) +
        Math.pow(curr.coordinates.longitude - lon, 2)
      );
      return currDist < prevDist ? curr : prev;
    });
    
    return {
      address: nearest.name,
      bnAddress: nearest.bnName,
      coordinates: { lat, lon },
      upazila: nearest.name,
      district: 'Dhaka',
      division: 'Dhaka',
    };
  },

  getNearestDrivers: async (lat, lon) => {
    await delay();
    // Return drivers sorted by distance
    return nearestDriversData.map(driver => ({
      ...driver,
      distance: Math.sqrt(
        Math.pow(driver.coordinates.latitude - lat, 2) +
        Math.pow(driver.coordinates.longitude - lon, 2)
      ) * 111, // Convert to km (approximate)
    })).sort((a, b) => a.distance - b.distance);
  },

  searchPlaces: async (query) => {
    await delay();
    const lowerQuery = query.toLowerCase();
    
    // Search in landmarks, upazilas, and districts
    const results = [
      ...landmarksData.filter(l => 
        l.name.toLowerCase().includes(lowerQuery) ||
        l.address.toLowerCase().includes(lowerQuery)
      ).map(l => ({ ...l, type: 'landmark' })),
      ...upazilasData.filter(u => 
        u.name.toLowerCase().includes(lowerQuery) ||
        u.bnName.includes(query)
      ).map(u => ({ ...u, type: 'upazila' })),
      ...districtsData.filter(d => 
        d.name.toLowerCase().includes(lowerQuery) ||
        d.bnName.includes(query)
      ).map(d => ({ ...d, type: 'district' })),
    ];
    
    return results.slice(0, 10);
  },

  getRoute: async (fromLat, fromLon, toLat, toLon) => {
    await delay();
    
    // Find a matching route or create a simple one
    const existingRoute = routesData.find(r => 
      Math.abs(r.from.latitude - fromLat) < 0.01 &&
      Math.abs(r.from.longitude - fromLon) < 0.01 &&
      Math.abs(r.to.latitude - toLat) < 0.01 &&
      Math.abs(r.to.longitude - toLon) < 0.01
    );
    
    if (existingRoute) {
      return existingRoute;
    }
    
    // Generate simple route
    const steps = 8;
    const polyline = [];
    for (let i = 0; i <= steps; i++) {
      const ratio = i / steps;
      polyline.push({
        latitude: fromLat + (toLat - fromLat) * ratio,
        longitude: fromLon + (toLon - fromLon) * ratio,
      });
    }
    
    const distance = Math.sqrt(
      Math.pow(toLat - fromLat, 2) + Math.pow(toLon - fromLon, 2)
    ) * 111; // Convert to km
    
    return {
      id: `route_${Date.now()}`,
      from: { latitude: fromLat, longitude: fromLon },
      to: { latitude: toLat, longitude: toLon },
      distance: distance.toFixed(1),
      duration: Math.ceil(distance * 3), // Assume 20 km/h average
      polyline,
    };
  },

  getLandmarks: async () => {
    await delay();
    return landmarksData;
  },

  getUnions: async () => {
    await delay();
    return unionsData;
  },
};

// API Service
export const apiService = {
  // Reverse Geocode
  reverseGeocode: async (lat, lon) => {
    if (MOCK_MODE) {
      return mockAPI.reverseGeocode(lat, lon);
    }
    
    try {
      const response = await apiClient.get('/v1/reverse-geocode', {
        params: { lat, lon },
      });
      return response.data;
    } catch (error) {
      console.error('Reverse geocode error:', error);
      throw error;
    }
  },

  // Get Nearest Drivers
  getNearestDrivers: async (lat, lon) => {
    if (MOCK_MODE) {
      return mockAPI.getNearestDrivers(lat, lon);
    }
    
    try {
      const response = await apiClient.get('/v1/nearest', {
        params: { lat, lon },
      });
      return response.data;
    } catch (error) {
      console.error('Get nearest drivers error:', error);
      throw error;
    }
  },

  // Search Places
  searchPlaces: async (query) => {
    if (MOCK_MODE) {
      return mockAPI.searchPlaces(query);
    }
    
    try {
      const response = await apiClient.get('/v1/search', {
        params: { query },
      });
      return response.data;
    } catch (error) {
      console.error('Search places error:', error);
      throw error;
    }
  },

  // Get Route
  getRoute: async (fromLat, fromLon, toLat, toLon) => {
    if (MOCK_MODE) {
      return mockAPI.getRoute(fromLat, fromLon, toLat, toLon);
    }
    
    try {
      const response = await apiClient.get('/v1/route', {
        params: { from_lat: fromLat, from_lon: fromLon, to_lat: toLat, to_lon: toLon },
      });
      return response.data;
    } catch (error) {
      console.error('Get route error:', error);
      throw error;
    }
  },

  // Get Landmarks
  getLandmarks: async () => {
    if (MOCK_MODE) {
      return mockAPI.getLandmarks();
    }
    
    try {
      const response = await apiClient.get('/v1/layers/landmarks');
      return response.data;
    } catch (error) {
      console.error('Get landmarks error:', error);
      throw error;
    }
  },

  // Get Unions
  getUnions: async () => {
    if (MOCK_MODE) {
      return mockAPI.getUnions();
    }
    
    try {
      const response = await apiClient.get('/v1/layers/unions');
      return response.data;
    } catch (error) {
      console.error('Get unions error:', error);
      throw error;
    }
  },
};

export default apiService;

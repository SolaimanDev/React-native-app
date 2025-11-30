import { create } from 'zustand';

const useStore = create((set, get) => ({
  // User location
  userLocation: null,
  setUserLocation: (location) => set({ userLocation: location }),

  // Selected locations
  selectedPickup: null,
  selectedDrop: null,
  setSelectedPickup: (location) => set({ selectedPickup: location }),
  setSelectedDrop: (location) => set({ selectedDrop: location }),
  clearLocations: () => set({ selectedPickup: null, selectedDrop: null, routeData: null }),

  // Route data
  routeData: null,
  setRouteData: (route) => set({ routeData: route }),

  // Nearest drivers
  nearestDrivers: [],
  setNearestDrivers: (drivers) => set({ nearestDrivers: drivers }),

  // Selected driver
  selectedDriver: null,
  setSelectedDriver: (driver) => set({ selectedDriver: driver }),

  // Landmarks
  landmarks: [],
  setLandmarks: (landmarks) => set({ landmarks }),

  // Unions (boundaries)
  unions: [],
  setUnions: (unions) => set({ unions }),

  // Map region
  mapRegion: null,
  setMapRegion: (region) => set({ mapRegion: region }),

  // UI states
  showSearchModal: false,
  setShowSearchModal: (show) => set({ showSearchModal: show }),
  
  searchType: null, // 'pickup' or 'drop'
  setSearchType: (type) => set({ searchType: type }),

  showRideSheet: false,
  setShowRideSheet: (show) => set({ showRideSheet: show }),

  // Loading states
  isLoadingRoute: false,
  setIsLoadingRoute: (loading) => set({ isLoadingRoute: loading }),

  isLoadingDrivers: false,
  setIsLoadingDrivers: (loading) => set({ isLoadingDrivers: loading }),

  // User info (for later authentication)
  user: null,
  setUser: (user) => set({ user }),
  
  // App state
  isAuthenticated: false,
  setIsAuthenticated: (auth) => set({ isAuthenticated: auth }),
}));

export default useStore;

# GeoRide - React Native Ride-Sharing App

A beautiful, modern ride-sharing application built with React Native, Expo, and React Native Maps.

## 🚀 Features

- **Beautiful Modern UI** - Uber/Bolt-inspired design with smooth animations
- **Live Map Integration** - React Native Maps with custom markers and polylines
- **Location Search** - Search for pickup and drop locations
- **Nearest Drivers** - Display nearby drivers with real-time updates
- **Route Visualization** - Draw routes between pickup and drop points
- **Landmarks & Boundaries** - Show landmarks and administrative boundaries
- **Mock Mode** - Development mode using local JSON data
- **API Ready** - Easy switch to production API endpoints

## 📦 Tech Stack

- **React Native** + **Expo** - Cross-platform mobile development
- **React Navigation** - Stack and Drawer navigation
- **React Native Maps** - Map integration (NOT Mapbox)
- **Zustand** - Global state management
- **Axios** - HTTP client for API calls
- **NativeWind** - Tailwind CSS for React Native
- **React Native Reanimated** - Smooth animations
- **@gorhom/bottom-sheet** - Bottom sheet component

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Google Maps API Keys:**
   - Get API keys from [Google Cloud Console](https://console.cloud.google.com/)
   - Update `app.json` with your API keys:
     - `ios.config.googleMapsApiKey`
     - `android.config.googleMaps.apiKey`

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on your device:**
   - **Android:** Press `a` or run `npm run android`
   - **iOS:** Press `i` or run `npm run ios`
   - **Web:** Press `w` or run `npm run web`

## 📁 Project Structure

```
georide-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── map/            # Map-related components
│   │   │   ├── Markers.js
│   │   │   ├── RoutePolyline.js
│   │   │   └── UnionBoundaries.js
│   │   ├── DriverCard.js
│   │   ├── LocationInput.js
│   │   ├── SearchModal.js
│   │   └── RideBottomSheet.js
│   ├── screens/            # App screens
│   │   ├── SplashScreen.js
│   │   ├── LoginScreen.js
│   │   └── HomeScreen.js
│   ├── navigation/         # Navigation setup
│   │   └── RootNavigator.js
│   ├── hooks/              # Custom React hooks
│   │   ├── useSearch.js
│   │   ├── useNearestDrivers.js
│   │   ├── useReverseGeocode.js
│   │   ├── useRoutePath.js
│   │   ├── useLandmarks.js
│   │   └── useUnions.js
│   ├── store/              # Zustand store
│   │   └── index.js
│   ├── services/           # API services
│   │   └── api.js
│   ├── data/               # Mock JSON data
│   │   ├── divisions.json
│   │   ├── districts.json
│   │   ├── upazilas.json
│   │   ├── unions.json
│   │   ├── landmarks.json
│   │   ├── nearestDrivers.json
│   │   └── routes.json
│   └── config/             # Configuration files
│       ├── api.js
│       └── theme.js
├── App.js                  # Entry point
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
└── babel.config.js        # Babel configuration
```

## 🔧 Configuration

### Mock Mode Toggle

In `src/config/api.js`:

```javascript
export const MOCK_MODE = true; // Set to false to use real API
```

### API Endpoints

When `MOCK_MODE = false`, the app will call these endpoints:

- `GET /v1/reverse-geocode?lat=&lon=` - Reverse geocoding
- `GET /v1/nearest?lat=&lon=` - Get nearest drivers
- `GET /v1/search?query=` - Search locations
- `GET /v1/route?from_lat=&from_lon=&to_lat=&to_lon=` - Get route
- `GET /v1/layers/landmarks` - Get landmarks
- `GET /v1/layers/unions` - Get union boundaries

Update `API_CONFIG.BASE_URL` and `API_CONFIG.API_KEY` in `src/config/api.js`.

## 🎨 Customization

### Colors

Edit `src/config/theme.js` to customize the color scheme:

```javascript
export const COLORS = {
  primary: '#6C63FF',
  secondary: '#FF6584',
  // ... more colors
};
```

### Initial Map Region

Edit `src/config/api.js`:

```javascript
export const MAP_CONFIG = {
  INITIAL_REGION: {
    latitude: 23.8103,  // Your latitude
    longitude: 90.4125, // Your longitude
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  },
};
```

## 📱 App Flow

1. **Splash Screen** - Animated logo and app name
2. **Login Screen** - Phone number + OTP verification (UI only)
3. **Home Screen** - Main map interface with:
   - User location marker
   - Search for pickup/drop locations
   - View nearby drivers
   - Select route and confirm ride

## 🗺️ Map Features

- **User Marker** - Shows current user location
- **Pickup/Drop Markers** - Custom markers for selected locations
- **Driver Markers** - Display nearby drivers with photos
- **Landmark Markers** - Show points of interest
- **Union Boundaries** - Administrative boundaries as polygons
- **Route Polyline** - Draw route between two points
- **Reverse Geocoding** - Tap map to get address

## 🔄 Switching to Production API

1. Set `MOCK_MODE = false` in `src/config/api.js`
2. Update `API_CONFIG.BASE_URL` with your API endpoint
3. Update `API_CONFIG.API_KEY` with your API key
4. Ensure your API returns data in the same format as mock data

## 📝 Mock Data Format

See files in `src/data/` for the expected JSON structure. Your API should return data in the same format.

## 🐛 Troubleshooting

### Maps not showing:
- Ensure Google Maps API keys are configured in `app.json`
- Enable Maps SDK for Android/iOS in Google Cloud Console

### Dependencies issues:
```bash
rm -rf node_modules
npm install
```

### Clear cache:
```bash
npm start -- --clear
```

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with ❤️ using React Native + Expo**

# 🚀 GeoRide - Quick Start Guide

## ⚡ Get Started in 3 Steps

### Step 1: Get Google Maps API Keys

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable these APIs:
   - Maps SDK for Android
   - Maps SDK for iOS
4. Create credentials (API Keys)
5. Copy your API keys

### Step 2: Configure API Keys

Open `app.json` and add your keys:

```json
{
  "expo": {
    "ios": {
      "config": {
        "googleMapsApiKey": "YOUR_IOS_API_KEY_HERE"
      }
    },
    "android": {
      "config": {
        "googleMaps": {
          "apiKey": "YOUR_ANDROID_API_KEY_HERE"
        }
      }
    }
  }
}
```

### Step 3: Run the App

```bash
npm start
```

Then press:
- `a` for Android
- `i` for iOS
- `w` for Web

---

## 📱 Testing the App

### Mock Mode (Default)

The app runs in **mock mode** by default, using local JSON data. You can test all features without a backend:

1. **Login:** Enter any phone number (10+ digits) → Enter any 6-digit OTP
2. **Home Screen:** The map will show Dhaka, Bangladesh
3. **Search:** Tap pickup/drop inputs → Search for locations
4. **Select Location:** Tap on the map or search results
5. **View Drivers:** Select both pickup and drop → See nearby drivers
6. **Book Ride:** Select a driver → Confirm ride

### Features to Test

✅ Splash screen animation  
✅ Login with OTP  
✅ Map with markers  
✅ Search locations  
✅ Tap map to select  
✅ View route polyline  
✅ See nearby drivers  
✅ Bottom sheet interaction  
✅ Drawer menu  

---

## 🎨 Customization

### Change App Colors

Edit `src/config/theme.js`:

```javascript
export const COLORS = {
  primary: '#YOUR_COLOR',
  secondary: '#YOUR_COLOR',
};
```

### Change Initial Location

Edit `src/config/api.js`:

```javascript
export const MAP_CONFIG = {
  INITIAL_REGION: {
    latitude: YOUR_LAT,
    longitude: YOUR_LON,
  },
};
```

### Switch to Production API

Edit `src/config/api.js`:

```javascript
export const MOCK_MODE = false;
export const API_CONFIG = {
  BASE_URL: 'https://your-api.com',
  API_KEY: 'your-api-key',
};
```

---

## 🐛 Troubleshooting

### Maps not showing?
- Check if API keys are added to `app.json`
- Enable Maps SDK in Google Cloud Console
- Restart the app: `npm start -- --clear`

### Dependencies error?
```bash
rm -rf node_modules
npm install
```

### App won't start?
```bash
npm start -- --clear
```

---

## 📚 Learn More

- [README.md](./README.md) - Full documentation
- [Walkthrough](../.gemini/antigravity/brain/*/walkthrough.md) - Complete feature guide
- [React Native Maps Docs](https://github.com/react-native-maps/react-native-maps)
- [Expo Docs](https://docs.expo.dev/)

---

## 🎉 You're Ready!

Your GeoRide app is fully configured and ready to use. Just add your Google Maps API keys and start exploring!

**Happy Coding! 🚗💨**

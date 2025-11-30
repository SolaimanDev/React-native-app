import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import MapView from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../config/theme';
import { MAP_CONFIG } from '../config/api';
import useStore from '../store';
import { useNearestDrivers } from '../hooks/useNearestDrivers';
import { useRoutePath } from '../hooks/useRoutePath';
import { useLandmarks } from '../hooks/useLandmarks';
import { useUnions } from '../hooks/useUnions';
import { useReverseGeocode } from '../hooks/useReverseGeocode';

import {
  UserMarker,
  PickupMarker,
  DropMarker,
  DriverMarker,
  LandmarkMarker,
} from '../components/map/Markers';
import RoutePolyline from '../components/map/RoutePolyline';
import UnionBoundaries from '../components/map/UnionBoundaries';
import LocationInput from '../components/LocationInput';
import SearchModal from '../components/SearchModal';
import RideBottomSheet from '../components/RideBottomSheet';

export const HomeScreen = ({ navigation }) => {
  const mapRef = useRef(null);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchType, setSearchType] = useState(null);
  const [showRideSheet, setShowRideSheet] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);

  // Store
  const userLocation = useStore((state) => state.userLocation);
  const setUserLocation = useStore((state) => state.setUserLocation);
  const selectedPickup = useStore((state) => state.selectedPickup);
  const selectedDrop = useStore((state) => state.selectedDrop);
  const setSelectedPickup = useStore((state) => state.setSelectedPickup);
  const setSelectedDrop = useStore((state) => state.setSelectedDrop);
  const clearLocations = useStore((state) => state.clearLocations);

  // Hooks
  const { drivers, loading: loadingDrivers, fetchNearestDrivers } = useNearestDrivers();
  const { route, loading: loadingRoute, fetchRoute } = useRoutePath();
  const { landmarks } = useLandmarks();
  const { unions } = useUnions();
  const { reverseGeocode } = useReverseGeocode();

  // Set initial user location (mock)
  useEffect(() => {
    setUserLocation(MAP_CONFIG.INITIAL_REGION);
  }, []);

  // Fetch route when both pickup and drop are selected
  useEffect(() => {
    if (selectedPickup && selectedDrop) {
      fetchRoute(
        selectedPickup.coordinates.latitude,
        selectedPickup.coordinates.longitude,
        selectedDrop.coordinates.latitude,
        selectedDrop.coordinates.longitude
      ).then((routeData) => {
        if (routeData) {
          // Fetch nearest drivers
          fetchNearestDrivers(
            selectedPickup.coordinates.latitude,
            selectedPickup.coordinates.longitude
          );
          setShowRideSheet(true);
        }
      });
    }
  }, [selectedPickup, selectedDrop]);

  const handleMapPress = async (e) => {
    const coordinate = e.nativeEvent.coordinate;
    const address = await reverseGeocode(coordinate.latitude, coordinate.longitude);

    if (!selectedPickup) {
      setSelectedPickup({
        name: address?.address || 'Selected Location',
        coordinates: coordinate,
        address: address?.address,
      });
    } else if (!selectedDrop) {
      setSelectedDrop({
        name: address?.address || 'Selected Location',
        coordinates: coordinate,
        address: address?.address,
      });
    }
  };

  const handleSearchLocation = (type) => {
    setSearchType(type);
    setShowSearchModal(true);
  };

  const handleSelectLocation = (location) => {
    if (searchType === 'pickup') {
      setSelectedPickup(location);
    } else if (searchType === 'drop') {
      setSelectedDrop(location);
    }
  };

  const handleCurrentLocation = () => {
    if (userLocation && mapRef.current) {
      mapRef.current.animateToRegion({
        ...userLocation,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  };

  const handleClearAll = () => {
    clearLocations();
    setShowRideSheet(false);
    setSelectedDriver(null);
  };

  const handleConfirmRide = () => {
    if (selectedDriver) {
      Alert.alert(
        'Ride Confirmed!',
        `Your ride with ${selectedDriver.name} has been confirmed. They will arrive in ${selectedDriver.eta} minutes.`,
        [
          {
            text: 'OK',
            onPress: () => {
              handleClearAll();
            },
          },
        ]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={MAP_CONFIG.INITIAL_REGION}
        onPress={handleMapPress}
        showsUserLocation={false}
        showsMyLocationButton={false}
      >
        {/* User Location */}
        {userLocation && <UserMarker coordinate={userLocation} />}

        {/* Pickup & Drop Markers */}
        {selectedPickup && <PickupMarker coordinate={selectedPickup.coordinates} />}
        {selectedDrop && <DropMarker coordinate={selectedDrop.coordinates} />}

        {/* Route Polyline */}
        {route && <RoutePolyline coordinates={route.polyline} />}

        {/* Driver Markers */}
        {drivers.map((driver) => (
          <DriverMarker key={driver.id} driver={driver} onPress={setSelectedDriver} />
        ))}

        {/* Landmark Markers */}
        {landmarks.map((landmark) => (
          <LandmarkMarker key={landmark.id} landmark={landmark} />
        ))}

        {/* Union Boundaries */}
        <UnionBoundaries unions={unions} />
      </MapView>

      {/* Top Controls */}
      <View style={styles.topControls}>
        <TouchableOpacity style={styles.menuButton} onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={24} color={COLORS.dark} />
        </TouchableOpacity>

        <View style={styles.searchContainer}>
          <LocationInput
            label="Pickup"
            value={selectedPickup?.name}
            placeholder="Where from?"
            onPress={() => handleSearchLocation('pickup')}
            icon="radio-button-on"
            iconColor={COLORS.primary}
          />
          <View style={{ height: 12 }} />
          <LocationInput
            label="Drop"
            value={selectedDrop?.name}
            placeholder="Where to?"
            onPress={() => handleSearchLocation('drop')}
            icon="location"
            iconColor={COLORS.secondary}
          />
        </View>
      </View>

      {/* Bottom Controls */}
      <View style={styles.bottomControls}>
        <TouchableOpacity style={styles.locationButton} onPress={handleCurrentLocation}>
          <Ionicons name="locate" size={24} color={COLORS.primary} />
        </TouchableOpacity>

        {(selectedPickup || selectedDrop) && (
          <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
            <Ionicons name="close-circle" size={20} color={COLORS.white} />
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Search Modal */}
      <SearchModal
        visible={showSearchModal}
        onClose={() => setShowSearchModal(false)}
        onSelectLocation={handleSelectLocation}
        title={searchType === 'pickup' ? 'Select Pickup' : 'Select Drop'}
      />

      {/* Ride Bottom Sheet */}
      <RideBottomSheet
        visible={showRideSheet}
        onClose={() => setShowRideSheet(false)}
        pickup={selectedPickup}
        drop={selectedDrop}
        route={route}
        drivers={drivers}
        selectedDriver={selectedDriver}
        onSelectDriver={setSelectedDriver}
        onConfirmRide={handleConfirmRide}
        loading={loadingDrivers || loadingRoute}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  map: {
    flex: 1,
  },
  topControls: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: SIZES.padding,
  },
  menuButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    ...SHADOWS.medium,
  },
  searchContainer: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    ...SHADOWS.heavy,
  },
  bottomControls: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    alignItems: 'flex-end',
  },
  locationButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    ...SHADOWS.medium,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.danger,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    ...SHADOWS.medium,
  },
  clearButtonText: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.white,
    marginLeft: 6,
  },
});

export default HomeScreen;

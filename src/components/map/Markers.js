import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Marker } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../config/theme';

export const UserMarker = ({ coordinate }) => {
  if (!coordinate) return null;

  return (
    <Marker coordinate={coordinate} anchor={{ x: 0.5, y: 0.5 }}>
      <View style={styles.userMarker}>
        <View style={styles.userMarkerInner} />
        <View style={styles.userMarkerPulse} />
      </View>
    </Marker>
  );
};

export const PickupMarker = ({ coordinate, onPress }) => {
  if (!coordinate) return null;

  return (
    <Marker coordinate={coordinate} onPress={onPress}>
      <View style={styles.pickupMarker}>
        <Ionicons name="location" size={32} color={COLORS.primary} />
      </View>
    </Marker>
  );
};

export const DropMarker = ({ coordinate, onPress }) => {
  if (!coordinate) return null;

  return (
    <Marker coordinate={coordinate} onPress={onPress}>
      <View style={styles.dropMarker}>
        <Ionicons name="location" size={32} color={COLORS.secondary} />
      </View>
    </Marker>
  );
};

export const DriverMarker = ({ driver, onPress }) => {
  if (!driver || !driver.coordinates) return null;

  return (
    <Marker 
      coordinate={driver.coordinates} 
      onPress={() => onPress && onPress(driver)}
      anchor={{ x: 0.5, y: 0.5 }}
    >
      <View style={styles.driverMarker}>
        {driver.photo ? (
          <Image source={{ uri: driver.photo }} style={styles.driverPhoto} />
        ) : (
          <Ionicons name="car" size={20} color={COLORS.white} />
        )}
      </View>
    </Marker>
  );
};

export const LandmarkMarker = ({ landmark, onPress }) => {
  if (!landmark || !landmark.coordinates) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'shopping': return 'cart';
      case 'airport': return 'airplane';
      case 'government': return 'business';
      case 'education': return 'school';
      case 'heritage': return 'star';
      case 'transport': return 'train';
      case 'museum': return 'library';
      default: return 'location';
    }
  };

  return (
    <Marker 
      coordinate={landmark.coordinates} 
      onPress={() => onPress && onPress(landmark)}
    >
      <View style={styles.landmarkMarker}>
        <Ionicons name={getIcon(landmark.type)} size={16} color={COLORS.white} />
      </View>
    </Marker>
  );
};

const styles = StyleSheet.create({
  userMarker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    borderWidth: 3,
    borderColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  userMarkerInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.primary,
  },
  userMarkerPulse: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    opacity: 0.2,
    top: -10,
    left: -10,
  },
  pickupMarker: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropMarker: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverMarker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  driverPhoto: {
    width: 34,
    height: 34,
    borderRadius: 17,
  },
  landmarkMarker: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
});

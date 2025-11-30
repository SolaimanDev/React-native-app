import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../config/theme';

export const DriverCard = ({ driver, onPress, selected }) => {
  return (
    <TouchableOpacity
      style={[styles.container, selected && styles.selectedContainer]}
      onPress={() => onPress && onPress(driver)}
      activeOpacity={0.7}
    >
      <Image source={{ uri: driver.photo }} style={styles.photo} />
      
      <View style={styles.info}>
        <Text style={styles.name}>{driver.name}</Text>
        <View style={styles.row}>
          <Ionicons name="star" size={14} color={COLORS.warning} />
          <Text style={styles.rating}>{driver.rating}</Text>
          <Text style={styles.rides}>({driver.totalRides} rides)</Text>
        </View>
        <Text style={styles.vehicle}>
          {driver.vehicleModel} • {driver.vehicleNumber}
        </Text>
      </View>

      <View style={styles.rightSection}>
        <View style={styles.etaBadge}>
          <Ionicons name="time-outline" size={16} color={COLORS.white} />
          <Text style={styles.etaText}>{driver.eta} min</Text>
        </View>
        <Text style={styles.distance}>{driver.distance.toFixed(1)} km</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    marginBottom: 12,
    ...SHADOWS.medium,
  },
  selectedContainer: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  photo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: SIZES.h4,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  rating: {
    fontSize: SIZES.caption,
    fontWeight: '600',
    color: COLORS.dark,
    marginLeft: 4,
  },
  rides: {
    fontSize: SIZES.caption,
    color: COLORS.gray[600],
    marginLeft: 4,
  },
  vehicle: {
    fontSize: SIZES.caption,
    color: COLORS.gray[600],
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  etaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 4,
  },
  etaText: {
    fontSize: SIZES.caption,
    fontWeight: '600',
    color: COLORS.white,
    marginLeft: 4,
  },
  distance: {
    fontSize: SIZES.caption,
    color: COLORS.gray[600],
  },
});

export default DriverCard;

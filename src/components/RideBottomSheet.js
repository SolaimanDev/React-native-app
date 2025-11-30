import React, { useMemo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../config/theme';
import { APP_CONFIG } from '../config/api';
import DriverCard from './DriverCard';

export const RideBottomSheet = ({
  visible,
  onClose,
  pickup,
  drop,
  route,
  drivers,
  selectedDriver,
  onSelectDriver,
  onConfirmRide,
  loading,
}) => {
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ['25%', '50%', '90%'], []);

  if (!visible) return null;

  const calculateFare = () => {
    if (!route || !route.distance) return 0;
    const basefare = 50;
    const perKm = 15;
    return basefare + (route.distance * perKm);
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={1}
      snapPoints={snapPoints}
      enablePanDownToClose
      onClose={onClose}
      backgroundStyle={styles.bottomSheetBackground}
      handleIndicatorStyle={styles.handleIndicator}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Select a Driver</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={COLORS.dark} />
          </TouchableOpacity>
        </View>

        {route && (
          <View style={styles.routeInfo}>
            <View style={styles.routeItem}>
              <Ionicons name="navigate" size={20} color={COLORS.primary} />
              <Text style={styles.routeText}>{route.distance} km</Text>
            </View>
            <View style={styles.routeItem}>
              <Ionicons name="time" size={20} color={COLORS.primary} />
              <Text style={styles.routeText}>{route.duration} min</Text>
            </View>
            <View style={styles.routeItem}>
              <Ionicons name="cash" size={20} color={COLORS.success} />
              <Text style={styles.routeText}>
                {APP_CONFIG.CURRENCY_SYMBOL}{calculateFare()}
              </Text>
            </View>
          </View>
        )}

        <ScrollView style={styles.driversList} showsVerticalScrollIndicator={false}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={COLORS.primary} />
              <Text style={styles.loadingText}>Finding nearby drivers...</Text>
            </View>
          ) : drivers.length > 0 ? (
            drivers.map((driver) => (
              <DriverCard
                key={driver.id}
                driver={driver}
                selected={selectedDriver?.id === driver.id}
                onPress={onSelectDriver}
              />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons name="car-outline" size={48} color={COLORS.gray[300]} />
              <Text style={styles.emptyText}>No drivers available</Text>
            </View>
          )}
        </ScrollView>

        {selectedDriver && (
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.confirmButton}
              onPress={onConfirmRide}
              activeOpacity={0.8}
            >
              <Text style={styles.confirmButtonText}>Confirm Ride</Text>
              <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    ...SHADOWS.heavy,
  },
  handleIndicator: {
    backgroundColor: COLORS.gray[300],
    width: 40,
  },
  container: {
    flex: 1,
    paddingHorizontal: SIZES.padding,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.dark,
  },
  routeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.gray[100],
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    marginBottom: 16,
  },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeText: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.dark,
    marginLeft: 6,
  },
  driversList: {
    flex: 1,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    fontSize: SIZES.body,
    color: COLORS.gray[600],
    marginTop: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: SIZES.body,
    color: COLORS.gray[500],
    marginTop: 12,
  },
  footer: {
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    ...SHADOWS.medium,
  },
  confirmButtonText: {
    fontSize: SIZES.h4,
    fontWeight: '600',
    color: COLORS.white,
    marginRight: 8,
  },
});

export default RideBottomSheet;

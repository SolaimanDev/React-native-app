import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../config/theme';

export const LocationInput = ({ 
  label, 
  value, 
  placeholder, 
  onPress, 
  icon = 'location-outline',
  iconColor = COLORS.primary 
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.iconContainer, { backgroundColor: `${iconColor}20` }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>
      
      <View style={styles.textContainer}>
        {label && <Text style={styles.label}>{label}</Text>}
        <Text style={value ? styles.value : styles.placeholder}>
          {value || placeholder}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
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
    borderWidth: 1,
    borderColor: COLORS.gray[200],
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: SIZES.caption,
    color: COLORS.gray[600],
    marginBottom: 2,
  },
  value: {
    fontSize: SIZES.body,
    color: COLORS.dark,
    fontWeight: '500',
  },
  placeholder: {
    fontSize: SIZES.body,
    color: COLORS.gray[400],
  },
});

export default LocationInput;

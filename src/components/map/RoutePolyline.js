import React from 'react';
import { Polyline } from 'react-native-maps';
import { COLORS } from '../../config/theme';

export const RoutePolyline = ({ coordinates }) => {
  if (!coordinates || coordinates.length < 2) return null;

  return (
    <Polyline
      coordinates={coordinates}
      strokeColor={COLORS.primary}
      strokeWidth={4}
      lineDashPattern={[0]}
    />
  );
};

export default RoutePolyline;

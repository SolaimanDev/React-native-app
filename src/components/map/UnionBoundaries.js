import React from 'react';
import { Polygon } from 'react-native-maps';
import { COLORS } from '../../config/theme';

export const UnionBoundary = ({ union }) => {
  if (!union || !union.coordinates || union.coordinates.length < 3) return null;

  return (
    <Polygon
      coordinates={union.coordinates}
      fillColor={`${COLORS.primary}20`}
      strokeColor={COLORS.primary}
      strokeWidth={2}
    />
  );
};

export const UnionBoundaries = ({ unions }) => {
  if (!unions || unions.length === 0) return null;

  return (
    <>
      {unions.map((union) => (
        <UnionBoundary key={union.id} union={union} />
      ))}
    </>
  );
};

export default UnionBoundaries;

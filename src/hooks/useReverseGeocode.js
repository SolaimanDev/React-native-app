import { useState, useCallback } from 'react';
import { apiService } from '../services/api';

export const useReverseGeocode = () => {
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const reverseGeocode = useCallback(async (lat, lon) => {
    if (!lat || !lon) return;

    setLoading(true);
    setError(null);

    try {
      const data = await apiService.reverseGeocode(lat, lon);
      setAddress(data);
      return data;
    } catch (err) {
      setError(err.message);
      setAddress(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { address, loading, error, reverseGeocode };
};

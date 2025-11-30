import { useState, useCallback } from 'react';
import { apiService } from '../services/api';

export const useNearestDrivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNearestDrivers = useCallback(async (lat, lon) => {
    if (!lat || !lon) return;

    setLoading(true);
    setError(null);

    try {
      const data = await apiService.getNearestDrivers(lat, lon);
      setDrivers(data);
      return data;
    } catch (err) {
      setError(err.message);
      setDrivers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return { drivers, loading, error, fetchNearestDrivers };
};

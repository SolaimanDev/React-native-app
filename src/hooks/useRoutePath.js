import { useState, useCallback } from 'react';
import { apiService } from '../services/api';

export const useRoutePath = () => {
  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRoute = useCallback(async (fromLat, fromLon, toLat, toLon) => {
    if (!fromLat || !fromLon || !toLat || !toLon) return;

    setLoading(true);
    setError(null);

    try {
      const data = await apiService.getRoute(fromLat, fromLon, toLat, toLon);
      setRoute(data);
      return data;
    } catch (err) {
      setError(err.message);
      setRoute(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearRoute = useCallback(() => {
    setRoute(null);
    setError(null);
  }, []);

  return { route, loading, error, fetchRoute, clearRoute };
};

import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const useLandmarks = () => {
  const [landmarks, setLandmarks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLandmarks = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await apiService.getLandmarks();
        setLandmarks(data);
      } catch (err) {
        setError(err.message);
        setLandmarks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLandmarks();
  }, []);

  return { landmarks, loading, error };
};

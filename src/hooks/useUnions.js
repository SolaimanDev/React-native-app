import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const useUnions = () => {
  const [unions, setUnions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUnions = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await apiService.getUnions();
        setUnions(data);
      } catch (err) {
        setError(err.message);
        setUnions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUnions();
  }, []);

  return { unions, loading, error };
};

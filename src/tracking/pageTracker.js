import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

export const usePageTracker = (callback) => {
  const location = useLocation();

  useEffect(() => {
    callback(location.pathname);
  }, [location]);
};

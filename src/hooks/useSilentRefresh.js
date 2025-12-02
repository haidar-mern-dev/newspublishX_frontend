import { useState, useEffect, useRef, useCallback } from 'react';
import { SILENT_REFRESH_INTERVAL } from '../utils/constants';

const useSilentRefresh = ({
  fetchFunction,
  fetchParams = {},
  interval = SILENT_REFRESH_INTERVAL,
  onDataReceived,
  enabled = true,
  respectVisibility = true,
}) => {
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [isTabVisible, setIsTabVisible] = useState(!document.hidden);
  const timerRef = useRef(null);
  const abortControllerRef = useRef(null);
  
  const performSilentRefresh = useCallback(async () => {
    if (respectVisibility && !isTabVisible) {
      return;
    }
    
    if (!fetchFunction || isRefreshing || !enabled) return;
    
    try {
      setIsRefreshing(true);
      setError(null);
      
      abortControllerRef.current = new AbortController();
      const { signal } = abortControllerRef.current;
      
      const result = await fetchFunction({
        ...fetchParams,
        signal,
        silentRefresh: true
      });
      
  
      if (result) {
        setLastUpdated(new Date());
        if (onDataReceived && typeof onDataReceived === 'function') {
          onDataReceived(result);
        }
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err);
        console.error('Silent refresh error:', err);
      }
    } finally {
      setIsRefreshing(false);
    }
  }, [respectVisibility, isTabVisible, fetchFunction, isRefreshing, enabled, fetchParams, onDataReceived]);
  
  const stopRefreshInterval = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startRefreshInterval = useCallback(() => {
    stopRefreshInterval();
    if (!enabled) return;
    
    timerRef.current = setInterval(() => {
      performSilentRefresh();
    }, interval);
  }, [enabled, interval, performSilentRefresh, stopRefreshInterval]);
  
  const forceRefresh = useCallback(() => {
    performSilentRefresh();
  }, [performSilentRefresh]);


  useEffect(() => {
    const handleVisibilityChange = () => {
      const isVisible = !document.hidden;
      setIsTabVisible(isVisible);
      
      if (isVisible && enabled) {
        performSilentRefresh();
        startRefreshInterval();
      } else if (!isVisible) {
        stopRefreshInterval();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [enabled, performSilentRefresh, startRefreshInterval, stopRefreshInterval]);


  useEffect(() => {
    if (enabled && isTabVisible) {
      startRefreshInterval();
    } else {
      stopRefreshInterval();
    }
    
    return () => {
      stopRefreshInterval();
      

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [enabled, isTabVisible, startRefreshInterval, stopRefreshInterval]);
  
  return {
    isRefreshing,
    lastUpdated,
    error,
    isTabVisible,
    forceRefresh,
    startRefreshInterval,
    stopRefreshInterval
  };
};

export default useSilentRefresh;

import { useCallback, useEffect, useRef, useState } from 'react';
import { useError } from '../contexts/ErrorContext';

/**
 * Custom hook to manage API calls with abort controllers and prevent infinite loops
 * @param {Function} apiFunction - The API function to call
 * @param {Object} dependencies - Dependencies object (will be JSON.stringify compared)
 * @param {Object} options - Options for the API call
 * @returns {Object} - { data, loading, error, refetch }
 */
export const useApiCallWithAbort = (apiFunction, dependencies = {}, options = {}) => {
  const { handleApiError } = useError();
  const abortControllerRef = useRef(null);
  const lastDependenciesRef = useRef('');
  const isMountedRef = useRef(true);
  
  const {
    immediate = true,
    onSuccess,
    onError,
    maxRetries = 0,
    retryDelay = 1000
  } = options;

  const [state, setState] = useState({
    data: null,
    loading: false,
    error: null
  });

  // Cleanup function
  const cleanup = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  // API call function with abort controller
  const makeApiCall = useCallback(async (retryCount = 0) => {
    // Cleanup previous request
    cleanup();
    
    // Create new AbortController
    abortControllerRef.current = new AbortController();
    
    if (!isMountedRef.current) return;
    
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const result = await apiFunction({
        signal: abortControllerRef.current.signal,
        ...dependencies
      });
      
      if (!isMountedRef.current) return;
      
      setState({
        data: result,
        loading: false,
        error: null
      });
      
      if (onSuccess) {
        onSuccess(result);
      }
    } catch (error) {
      if (!isMountedRef.current) return;
      
      // Don't handle aborted requests
      if (error.name === 'AbortError') {
        return;
      }
      
      // Retry logic
      if (retryCount < maxRetries && 
          (error.code === 'ECONNABORTED' || error.response?.status >= 500)) {
        console.warn(`API call failed, retrying... (${retryCount + 1}/${maxRetries})`);
        
        setTimeout(() => {
          if (isMountedRef.current) {
            makeApiCall(retryCount + 1);
          }
        }, retryDelay * Math.pow(2, retryCount)); // Exponential backoff
        
        return;
      }
      
      setState({
        data: null,
        loading: false,
        error
      });
      
      if (onError) {
        onError(error);
      } else {
        handleApiError(error);
      }
    }
  }, [apiFunction, JSON.stringify(dependencies), onSuccess, onError, maxRetries, retryDelay, handleApiError, cleanup]);

  // Refetch function
  const refetch = useCallback(() => {
    makeApiCall();
  }, [makeApiCall]);

  // Effect to handle dependency changes
  useEffect(() => {
    const currentDependencies = JSON.stringify(dependencies);
    
    // Only make API call if dependencies have actually changed
    if (immediate && currentDependencies !== lastDependenciesRef.current) {
      lastDependenciesRef.current = currentDependencies;
      makeApiCall();
    }
  }, [makeApiCall, immediate]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      cleanup();
    };
  }, [cleanup]);

  return {
    ...state,
    refetch
  };
};

export default useApiCallWithAbort; 
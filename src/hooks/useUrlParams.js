import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * Custom hook for managing URL parameters
 * @returns {Object} Object containing URL parameter utilities
 */
export const useUrlParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const getParam = useCallback((key, defaultValue = null) => {
    return searchParams.get(key) || defaultValue;
  }, [searchParams]);

  const setParam = useCallback((key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === null || value === undefined) {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  }, [searchParams, setSearchParams]);

  const deleteParam = useCallback((key) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete(key);
    setSearchParams(newParams);
  }, [searchParams, setSearchParams]);

  const clearParams = useCallback(() => {
    setSearchParams({});
  }, [setSearchParams]);

  const setMultipleParams = useCallback((params) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(params).forEach(([key, value]) => {
      if (value === null || value === undefined) {
        newParams.delete(key);
      } else {
        newParams.set(key, value);
      }
    });
    setSearchParams(newParams);
  }, [searchParams, setSearchParams]);

  const deleteMultipleParams = useCallback((keys) => {
    const newParams = new URLSearchParams(searchParams);
    keys.forEach(key => newParams.delete(key));
    setSearchParams(newParams);
  }, [searchParams, setSearchParams]);

  return {
    searchParams,
    getParam,
    setParam,
    deleteParam,
    clearParams,
    setMultipleParams,
    deleteMultipleParams,
  };
}; 
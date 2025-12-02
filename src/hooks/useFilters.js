import { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { 
  getFilters, 
  getFiltersForm, 
  updateFilterOrder, 
  deleteFilter as deleteFilterApi 
} from '../api/filters';

/**
 * Custom hook for managing filters
 * @param {string} filterCategory - The filter category
 * @param {Function} errorHandler - Optional error handler function
 * @returns {Object} Object containing filters state and operations
 */
export const useFilters = (filterCategory, errorHandler = null) => {
  const [filters, setFilters] = useState([]);
  const [fields, setFields] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const refreshFilters = useSelector((state) => state.list.refreshFilters);

  const fetchFilters = useCallback(async () => {
    if (!filterCategory) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await getFilters(filterCategory, errorHandler);
      const filtersData = response.data.data || [];
      setFilters(filtersData);
      
      // Set the first filter as active if available
      if (filtersData.length > 0) {
        setActiveTab(filtersData[0].f_id);
      }
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    } finally {
      setIsLoading(false);
    }
  }, [filterCategory, errorHandler]);

  const fetchFilterForm = useCallback(async () => {
    if (!filterCategory) return;
    
    try {
      const response = await getFiltersForm(filterCategory, errorHandler);
      setFields(response.data.data || []);
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    }
  }, [filterCategory, errorHandler]);

  const updateOrder = useCallback(async (order) => {
    try {
      await updateFilterOrder(order, errorHandler);
      // Refresh filters after order update
      await fetchFilters();
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    }
  }, [fetchFilters, errorHandler]);

  const deleteFilter = useCallback(async (filterId) => {
    try {
      await deleteFilterApi(filterId, errorHandler);
      // Refresh filters after deletion
      await fetchFilters();
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    }
  }, [fetchFilters, errorHandler]);

  const updateActiveTab = useCallback((newTabId) => {
    setActiveTab(newTabId);
  }, []);

  const updateFilters = useCallback((updatedFilters) => {
    setFilters(updatedFilters);
  }, []);

  // Initial fetch on mount
  useEffect(() => {
    if (filterCategory) {
      fetchFilters();
      fetchFilterForm();
    }
  }, [filterCategory, fetchFilters, fetchFilterForm]);

  // Refetch when refreshFilters counter changes
  useEffect(() => {
    if (filterCategory && refreshFilters > 0) {
      fetchFilters();
      fetchFilterForm();
    }
  }, [refreshFilters, filterCategory, fetchFilters, fetchFilterForm]);

  return {
    filters,
    fields,
    activeTab,
    isLoading,
    error,
    fetchFilters,
    fetchFilterForm,
    updateOrder,
    deleteFilter,
    updateActiveTab,
    updateFilters,
  };
}; 
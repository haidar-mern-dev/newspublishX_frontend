import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import {
  getAdAgencies,
  addAdAgency,
  editAdAgency,
  deleteAdAgency,
  getAdCategories,
  addAdCategory,
  editAdCategory,
  deleteAdCategory,
  getAdPages,
  addAdPage,
  editAdPage,
  deleteAdPage,
} from '../api/ads';

/**
 * Custom hook for managing ad agencies
 * @param {Object} params - Query parameters
 * @param {Function} errorHandler - Optional error handler function
 * @returns {Object} Object containing ad agencies state and operations
 */
export const useAdAgencies = (params = {}, errorHandler = null) => {
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAdAgencies = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getAdAgencies(params, errorHandler);
      setData(response.data || []);
      setPagination(response.pagination || {});
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    } finally {
      setLoading(false);
    }
  }, [params, errorHandler]);

  const createAdAgency = useCallback(async (payload) => {
    try {
      await addAdAgency(payload, errorHandler);
      toast.success('Ad Agency added successfully');
      await fetchAdAgencies();
    } catch (err) {
      toast.error('Unable to add Ad Agency');
      throw err;
    }
  }, [fetchAdAgencies, errorHandler]);

  const updateAdAgency = useCallback(async (payload) => {
    try {
      await editAdAgency(payload, errorHandler);
      toast.success('Ad Agency updated successfully');
      await fetchAdAgencies();
    } catch (err) {
      toast.error('Unable to update Ad Agency');
      throw err;
    }
  }, [fetchAdAgencies, errorHandler]);

  const removeAdAgency = useCallback(async (id) => {
    try {
      await deleteAdAgency({ id }, errorHandler);
      toast.success('Ad Agency deleted successfully');
      await fetchAdAgencies();
    } catch (err) {
      toast.error('Unable to delete Ad Agency');
      throw err;
    }
  }, [fetchAdAgencies, errorHandler]);

  // Initial fetch on mount
  useEffect(() => {
    fetchAdAgencies();
  }, [fetchAdAgencies]);

  return {
    data,
    pagination,
    loading,
    error,
    fetchAdAgencies,
    createAdAgency,
    updateAdAgency,
    removeAdAgency,
  };
};

/**
 * Custom hook for managing ad categories
 * @param {Object} params - Query parameters
 * @param {Function} errorHandler - Optional error handler function
 * @returns {Object} Object containing ad categories state and operations
 */
export const useAdCategories = (params = {}, errorHandler = null) => {
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAdCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getAdCategories(params, errorHandler);
      setData(response.data || []);
      setPagination(response.pagination || {});
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    } finally {
      setLoading(false);
    }
  }, [params, errorHandler]);

  const createAdCategory = useCallback(async (payload) => {
    try {
      await addAdCategory(payload, errorHandler);
      toast.success('Ad Category added successfully');
      await fetchAdCategories();
    } catch (err) {
      toast.error('Unable to add Ad Category');
      throw err;
    }
  }, [fetchAdCategories, errorHandler]);

  const updateAdCategory = useCallback(async (payload) => {
    try {
      await editAdCategory(payload, errorHandler);
      toast.success('Ad Category updated successfully');
      await fetchAdCategories();
    } catch (err) {
      toast.error('Unable to update Ad Category');
      throw err;
    }
  }, [fetchAdCategories, errorHandler]);

  const removeAdCategory = useCallback(async (id) => {
    try {
      await deleteAdCategory({ id }, errorHandler);
      toast.success('Ad Category deleted successfully');
      await fetchAdCategories();
    } catch (err) {
      toast.error('Unable to delete Ad Category');
      throw err;
    }
  }, [fetchAdCategories, errorHandler]);

  // Initial fetch on mount
  useEffect(() => {
    fetchAdCategories();
  }, [fetchAdCategories]);

  return {
    data,
    pagination,
    loading,
    error,
    fetchAdCategories,
    createAdCategory,
    updateAdCategory,
    removeAdCategory,
  };
};

/**
 * Custom hook for managing ad pages
 * @param {Object} params - Query parameters
 * @param {Function} errorHandler - Optional error handler function
 * @returns {Object} Object containing ad pages state and operations
 */
export const useAdPages = (params = {}, errorHandler = null) => {
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAdPages = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getAdPages(params, errorHandler);
      setData(response.data || []);
      setPagination(response.pagination || {});
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    } finally {
      setLoading(false);
    }
  }, [params, errorHandler]);

  const createAdPage = useCallback(async (payload) => {
    try {
      await addAdPage(payload, errorHandler);
      toast.success('Ad Page added successfully');
      await fetchAdPages();
    } catch (err) {
      toast.error('Unable to add Ad Page');
      throw err;
    }
  }, [fetchAdPages, errorHandler]);

  const updateAdPage = useCallback(async (payload) => {
    try {
      await editAdPage(payload, errorHandler);
      toast.success('Ad Page updated successfully');
      await fetchAdPages();
    } catch (err) {
      toast.error('Unable to update Ad Page');
      throw err;
    }
  }, [fetchAdPages, errorHandler]);

  const removeAdPage = useCallback(async (id) => {
    try {
      await deleteAdPage({ id }, errorHandler);
      toast.success('Ad Page deleted successfully');
      await fetchAdPages();
    } catch (err) {
      toast.error('Unable to delete Ad Page');
      throw err;
    }
  }, [fetchAdPages, errorHandler]);

  // Initial fetch on mount
  useEffect(() => {
    fetchAdPages();
  }, [fetchAdPages]);

  return {
    data,
    pagination,
    loading,
    error,
    fetchAdPages,
    createAdPage,
    updateAdPage,
    removeAdPage,
  };
}; 
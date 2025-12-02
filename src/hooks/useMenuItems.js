import { useState, useEffect, useCallback } from 'react';
import { getMenuItems } from '../api/menus';

/**
 * Custom hook for managing menu items
 * @param {Function} errorHandler - Optional error handler function
 * @returns {Object} Object containing menu items state and operations
 */
export const useMenuItems = (errorHandler = null) => {
  const [menuItems, setMenuItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMenuItems = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await getMenuItems(errorHandler);
      setMenuItems(response.data || []);
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    } finally {
      setIsLoading(false);
    }
  }, [errorHandler]);

  const updateMenuItems = useCallback((updatedItems) => {
    setMenuItems(updatedItems);
  }, []);

  const deleteMenuItem = useCallback((itemId) => {
    setMenuItems(prevItems => 
      prevItems.filter(item => item.f_id !== itemId)
    );
  }, []);

  const addMenuItem = useCallback((newItem) => {
    setMenuItems(prevItems => [...prevItems, newItem]);
  }, []);

  const updateMenuItem = useCallback((itemId, updatedItem) => {
    setMenuItems(prevItems =>
      prevItems.map(item => 
        item.f_id === itemId ? { ...item, ...updatedItem } : item
      )
    );
  }, []);

  // Initial fetch on mount
  useEffect(() => {
    fetchMenuItems();
  }, [fetchMenuItems]);

  return {
    menuItems,
    isLoading,
    error,
    fetchMenuItems,
    updateMenuItems,
    deleteMenuItem,
    addMenuItem,
    updateMenuItem,
  };
}; 
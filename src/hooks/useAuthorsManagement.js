import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import {
  getAuthorsManagement,
  deactivateAuthors,
  activateAuthors,
  deleteAuthors,
} from '../api/admin';

export const useAuthorsManagement = (initialParams = {}) => {
  const [params, setParams] = useState({
    per_page: 100,
    page: 1,
    ...initialParams,
  });
  const [tableData, setTableData] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  const fetchTableData = useCallback(async (queryParams) => {
    try {
      setLoading(true);
      const response = await getAuthorsManagement(queryParams);
      setTableData(response?.data || []);
      setPagination(response?.pagination || {});
    } catch (error) {
      console.error('Error fetching authors:', error);
      toast.error('Failed to load authors');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleConfirmDelete = async (deleteItem) => {
    if (!deleteItem) return false;

    try {
      await deleteAuthors({ author_ids: [deleteItem] });
      await fetchTableData(params);
      toast.success(`Author deleted successfully (ID: ${deleteItem})`);
      return true;
    } catch (error) {
      console.error('Error deleting author:', error);
      toast.error(`Failed to delete author (ID: ${deleteItem})`);
      return false;
    }
  };

  const deactivateSelectedAuthors = async () => {
    if (selectedItems.length === 0) {
      toast.error('Please select authors to deactivate');
      return;
    }

    try {
      await deactivateAuthors({ author_ids: selectedItems });
      await fetchTableData(params);
      toast.success(
        `Authors deactivated successfully (IDs: ${selectedItems.join(',')})`
      );
      setSelectedItems([]);
    } catch (error) {
      console.error('Error deactivating authors:', error);
      toast.error('Failed to deactivate authors');
    }
  };

  const deActivateSingleAuthor = async (authorId) => {
    try {
      await deactivateAuthors({ author_ids: [authorId] });
      await fetchTableData(params);
      toast.success(`Author deactivated successfully (ID: ${authorId})`);
    }
    catch (error) {
      console.error('Error deactivating author:', error);
      toast.error('Failed to deactivate author');
    }
  };

  const activateSingleAuthor = async (authorId) => {
    try {
      await activateAuthors({ author_ids: [authorId] });
      await fetchTableData(params);
      toast.success(`Author activated successfully (ID: ${authorId})`);
    } catch (error) {
      console.error('Error activating author:', error);
      toast.error('Failed to activate author');
    }
  };

  const handlePageChange = (event, page) => {
    event.preventDefault();
    setSelectedItems([]);
    setParams((prevParams) => ({ ...prevParams, page }));
  };

  const handleFilterChange = (filters) => {
    setSelectedItems([]);
    setParams({ ...filters, per_page: 10, page: 1 });
  };

  return {
    params,
    tableData,
    pagination,
    loading,
    selectedItems,
    setSelectedItems,
    fetchTableData,
    handleConfirmDelete,
    deactivateSelectedAuthors,
    activateSingleAuthor,
    deActivateSingleAuthor,
    handlePageChange,
    handleFilterChange,
  };
};

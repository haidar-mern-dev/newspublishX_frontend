import { useState, useCallback } from 'react';

export const useModalState = () => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [editPrint, setEditPrint] = useState(null);
  const [printModal, setPrintModal] = useState(false);

  const openDeleteModal = useCallback((item) => {
    setDeleteItem(item.id);
    setIsDeleteModalOpen(true);
  }, []);

  const closeDeleteModal = useCallback(() => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  }, []);

  const openEditModal = useCallback(() => {
    setEditPrint(true);
    setPrintModal(true);
  }, []);

  const openAddModal = useCallback(() => {
    setPrintModal(true);
    setEditPrint(false);
  }, []);

  const closePrintModal = useCallback(() => {
    setPrintModal(false);
    setEditPrint(null);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteItem) return;
    try {
      // API call would go here
      closeDeleteModal();
      return { success: true };
    } catch (error) {
      console.error('Error deleting data:', error);
      return { success: false, error };
    }
  }, [deleteItem, closeDeleteModal]);

  return {
    isDeleteModalOpen,
    deleteItem,
    editPrint,
    printModal,
    openDeleteModal,
    closeDeleteModal,
    openEditModal,
    openAddModal,
    closePrintModal,
    handleConfirmDelete,
  };
}; 
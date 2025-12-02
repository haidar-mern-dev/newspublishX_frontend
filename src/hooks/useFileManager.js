import { useState, useCallback } from 'react';
import { uploadGlobalFile, getGlobalFilesUrl } from '../api/digitalBuilder';

/**
 * Custom hook for managing file operations
 * @param {number} channelId - The channel ID
 * @param {Function} errorHandler - Optional error handler function
 * @returns {Object} Object containing file management state and operations
 */
export const useFileManager = (channelId, errorHandler = null) => {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);

  const uploadFile = useCallback(async (file) => {
    if (!channelId || !file) return;
    
    setUploading(true);
    setUploadError(null);
    setUploadedFile(null);

    try {
      const response = await uploadGlobalFile(channelId, file, errorHandler);
      setUploadedFile(response.data);
      return response.data;
    } catch (err) {
      setUploadError(err.message || 'Failed to upload file. Please try again.');
      if (errorHandler) {
        errorHandler(err);
      }
      throw err;
    } finally {
      setUploading(false);
    }
  }, [channelId, errorHandler]);

  const getFileManagerUrl = useCallback(() => {
    if (!channelId) return null;
    return getGlobalFilesUrl(channelId);
  }, [channelId]);

  const clearUploadError = useCallback(() => {
    setUploadError(null);
  }, []);

  const resetUploadState = useCallback(() => {
    setUploading(false);
    setUploadError(null);
    setUploadedFile(null);
  }, []);

  return {
    uploading,
    uploadError,
    uploadedFile,
    uploadFile,
    getFileManagerUrl,
    clearUploadError,
    resetUploadState,
  };
}; 
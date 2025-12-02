import PropTypes from 'prop-types';
import { createContext, useContext } from 'react';
import { toast } from 'sonner';

const ErrorContext = createContext();

export const ErrorProvider = ({ children }) => {
  const handleApiError = (error) => {
    console.error('API Error:', error);
    
    // Handle different error scenarios
    if (error?.response?.status === 401) {
      toast.error('Session expired. Please login again.');
      // Optionally redirect to login
    } else if (error?.response?.status === 403) {
      toast.error(
        error?.response?.data?.message ||
          'You do not have permission to perform this action.'
      );
    } else if (error?.response?.status === 404) {
      toast.error('The requested resource was not found.');
    } else if (error?.response?.status >= 500) {
      toast.error('Server error. Please try again later.');
    } else if (error?.message) {
      toast.error(error?.response?.data?.message || error?.message);
    } else {
      toast.error('An unexpected error occurred. Please try again.');
    }
  };

  const showSuccess = (message) => {
    toast.success(message);
  };

  const showWarning = (message) => {
    toast.warning(message);
  };

  const showInfo = (message) => {
    toast.info(message);
  };

  const showError = (message) => {
    toast.error(message);
  };

  const value = {
    handleApiError,
    showSuccess,
    showWarning,
    showInfo,
    showError,
  };

  return (
    <ErrorContext.Provider value={value}>
      {children}
    </ErrorContext.Provider>
  );
};

ErrorProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useError = () => {
  const context = useContext(ErrorContext);
  if (context === undefined) {
    throw new Error('useError must be used within an ErrorProvider');
  }
  return context;
}; 
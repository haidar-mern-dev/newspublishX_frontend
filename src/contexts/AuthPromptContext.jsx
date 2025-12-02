import PropTypes from 'prop-types';
import { createContext, useContext, useState, useEffect, useRef } from 'react';

const AuthPromptContext = createContext();

export const useAuthPrompt = () => {
  const context = useContext(AuthPromptContext);
  if (!context) {
    throw new Error('useAuthPrompt must be used within an AuthPromptProvider');
  }
  return context;
};

export const AuthPromptProvider = ({ children }) => {
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [redirectAfterLogin, setRedirectAfterLogin] = useState('/');
  const wasLoggedInRef = useRef(false);

  const showPrompt = (redirectPath = '/') => {
    setRedirectAfterLogin(redirectPath);
    setShowLoginPrompt(true);
  };

  const hidePrompt = () => {
    setShowLoginPrompt(false);
  };

  // Listen for token changes to detect logout from other tabs
  useEffect(() => {
    const checkAuthStatus = () => {
      const token = localStorage.getItem('token');
      const isCurrentlyLoggedIn = !!token;
      const currentPath = window.location.pathname;
      
      // Don't show modal if user is on auth-related pages
      const isOnAuthPage = ['/login', '/forgot-password', '/reset-password', '/two-factor-auth'].includes(currentPath);
      
      // If user was logged in but now isn't, they logged out from another tab
      if (wasLoggedInRef.current && !isCurrentlyLoggedIn && !showLoginPrompt && !isOnAuthPage) {
        console.log('User logged out from another tab, showing login prompt...');
        showPrompt(window.location.pathname);
      }
      
      // If user was not logged in but now is, they logged in from another tab
      if (!wasLoggedInRef.current && isCurrentlyLoggedIn && showLoginPrompt) {
        console.log('User logged in from another tab, hiding login prompt...');
        hidePrompt();
      }
      
      // Update the reference
      wasLoggedInRef.current = isCurrentlyLoggedIn;
    };

    const initialToken = localStorage.getItem('token');
    wasLoggedInRef.current = !!initialToken;

    const handleStorageChange = (e) => {
      if (e.key === 'token' || e.key === null) {
        checkAuthStatus();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Also check periodically in case user logs in/out from same tab
    const interval = setInterval(checkAuthStatus, 2000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [showLoginPrompt]);

  const value = {
    showLoginPrompt,
    redirectAfterLogin,
    showPrompt,
    hidePrompt,
  };

  return (
    <AuthPromptContext.Provider value={value}>
      {children}
    </AuthPromptContext.Provider>
  );
};

AuthPromptProvider.propTypes = {
  children: PropTypes.node.isRequired,
}; 
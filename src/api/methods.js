import serverClient from '../utils/serverClient';

export const apiErrorCode = {
  unauthorized: 401,
  accessDenied: 430,
  sessionExpired: 440,
  validationError: 400,
  emailNotVerified: 403,
};

export const checkUserValidation = (statusCode) => {
  if (statusCode) {
    return (
      statusCode === apiErrorCode.sessionExpired ||
      statusCode === apiErrorCode.unauthorized ||
      statusCode === apiErrorCode.accessDenied
    );
  }
  return false;
};

// Enhanced error handler that can work with error context
const handleApiError = (error, errorHandler = null, throwError = true) => {
  const errorMessage = error.response?.data?.message || 
                      (error.request ? 'Probably server is down' : 'Something went wrong');
  
  // If an error handler is provided (from useError hook), use it
  if (errorHandler && typeof errorHandler === 'function') {
    errorHandler(error, errorMessage);
  } else {
    // Fallback to console.error if no error handler
    console.error('API Error:', errorMessage);
  }
  
  // Only throw if explicitly requested
  if (throwError) {
    throw new Error(errorMessage);
  }
  
  return null;
};

// Original methods (backward compatible) - these throw errors
export const getApiCall = async (endPoint, params, allowPagination = false, errorHandler = null, options = {}) => {
  try {
    const config = { params };
    
    // Add AbortController signal if provided
    if (options.signal) {
      config.signal = options.signal;
    }
    
    const response = await serverClient.get(endPoint, config);

    if (allowPagination) {
      return {
        success: true,
        data: response.data,
        pagination: response.pagination,
      };
    }
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    handleApiError(error, errorHandler, true);
  }
};

export const postApiCall = async (url, data, config = {}, errorHandler = null, options = {}) => {
  try {
    const finalConfig = { ...config };
    
    // Add AbortController signal if provided
    if (options.signal) {
      finalConfig.signal = options.signal;
    }
    
    const response = await serverClient.post(url, data, finalConfig);
    return {
      success: true,
      data: response?.data,
      pagination: response?.pagination,
      message: response?.message,
    };
  } catch (error) {
    handleApiError(error, errorHandler, true);
  }
};

export const putApiCall = async (endPoint, payload, errorHandler = null) => {
  try {
    const response = await serverClient.put(endPoint, payload);
    return {
      success: true,
      data: response?.data,
      pagination: response?.pagination,
    };
  } catch (error) {
    handleApiError(error, errorHandler, true);
  }
};

export const patchApiCall = async (endPoint, payload, errorHandler = null) => {
  try {
    const response = await serverClient.patch(endPoint, payload);
    return {
      success: true,
      data: response?.data,
      pagination: response?.pagination,
    };
  } catch (error) {
    handleApiError(error, errorHandler, true);
  }
};

export const deleteApiCall = async (endPoint, params, errorHandler = null) => {
  try {
    const response = await serverClient.delete(endPoint, { params });
    return {
      success: true,
      data: response?.data,
    };
  } catch (error) {
    handleApiError(error, errorHandler, true);
  }
};


// NEW: Safe versions that DON'T throw errors (just handle them)
export const getApiCallSafe = async (endPoint, params, allowPagination = false, errorHandler = null) => {
  try {
    const response = await serverClient.get(endPoint, { params });

    if (allowPagination) {
      return {
        success: true,
        data: response.data,
        pagination: response.pagination,
      };
    }
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    handleApiError(error, errorHandler, false);
    return {
      success: false,
      data: null,
      pagination: null,
    };
  }
};

export const postApiCallSafe = async (url, data, config = {}, errorHandler = null) => {
  try {
    const response = await serverClient.post(url, data, config);
    return {
      success: true,
      data: response?.data,
      pagination: response?.pagination,
    };
  } catch (error) {
    handleApiError(error, errorHandler, false);
    return {
      success: false,
      data: null,
      pagination: null,
      message: error?.response?.data?.message || 'Something went wrong',
    };
  }
};

export const putApiCallSafe = async (endPoint, payload, errorHandler = null, config = {}) => {
  try {
    const response = await serverClient.put(endPoint, payload, config);
    return {
      success: true,
      data: response?.data,
      pagination: response?.pagination,
    };
  } catch (error) {
    handleApiError(error, errorHandler, false);
    return {
      success: false,
      data: null,
      pagination: null,
      message: error?.response?.data?.message || 'Something went wrong',
    };
  }
};

export const patchApiCallSafe = async (endPoint, payload, errorHandler = null) => {
  try {
    const response = await serverClient.patch(endPoint, payload);
    return {
      success: true,
      data: response?.data,
      pagination: response?.pagination,
    };
  } catch (error) {
    handleApiError(error, errorHandler, false);
    return {
      success: false,
      data: null,
      pagination: null,
    };
  }
};

export const deleteApiCallSafe = async (endPoint, params, errorHandler = null) => {
  try {
    const response = await serverClient.delete(endPoint, { params });
    return {
      success: true,
      data: response?.data,
      message: response?.message,
    };
  } catch (error) {
    handleApiError(error, errorHandler, false);
    return {
      success: false,
      data: null,
    };
  }
};

import { useEffect, useRef } from 'react';

/**
 * A safer version of useEffect that prevents infinite loops by detecting
 * rapid consecutive re-runs and logging warnings
 * 
 * @param {Function} effect - The effect function to run
 * @param {Array} deps - Dependency array
 * @param {Object} options - Configuration options
 * @param {number} options.maxCalls - Maximum calls within time window (default: 5)
 * @param {number} options.timeWindow - Time window in ms to track calls (default: 1000)
 * @param {string} options.debugName - Name for debugging purposes
 * @returns {void}
 */
export const useSafeEffect = (effect, deps, options = {}) => {
  const {
    maxCalls = 5,
    timeWindow = 1000,
    debugName = 'Unknown Effect'
  } = options;

  const callTimestamps = useRef([]);
  const isBlocked = useRef(false);

  useEffect(() => {
    const now = Date.now();
    
    // Clean old timestamps outside the time window
    callTimestamps.current = callTimestamps.current.filter(
      timestamp => now - timestamp < timeWindow
    );
    
    // Add current timestamp
    callTimestamps.current.push(now);
    
    // Check if we've exceeded the maximum calls within the time window
    if (callTimestamps.current.length > maxCalls) {
      if (!isBlocked.current) {
        console.error(
          `🚨 Infinite loop detected in ${debugName}! ` +
          `Effect called ${callTimestamps.current.length} times in ${timeWindow}ms. ` +
          `Blocking further calls for safety.`,
          {
            callTimestamps: callTimestamps.current,
            deps,
            debugName
          }
        );
        isBlocked.current = true;
        
        // Reset block after a longer period
        setTimeout(() => {
          isBlocked.current = false;
          callTimestamps.current = [];
          console.warn(`🔄 Unblocking ${debugName} effect after cooldown period`);
        }, timeWindow * 3);
      }
      return;
    }
    
    // If we previously blocked but now we're within limits, unblock
    if (isBlocked.current && callTimestamps.current.length <= maxCalls / 2) {
      isBlocked.current = false;
      console.warn(`🔄 ${debugName} effect unblocked - call rate normalized`);
    }
    
    // Only run the effect if not blocked
    if (!isBlocked.current) {
      return effect();
    }
  }, deps);
};

/**
 * A hook specifically for API calls that prevents infinite loops
 * and provides additional safety measures
 * 
 * @param {Function} apiCall - The API call function
 * @param {Array} deps - Dependency array
 * @param {Object} options - Configuration options
 * @returns {void}
 */
export const useSafeApiEffect = (apiCall, deps, options = {}) => {
  const {
    debounceMs = 300,
    debugName = 'API Call',
    ...safeEffectOptions
  } = options;

  const debounceTimer = useRef(null);

  useSafeEffect(() => {
    // Clear previous debounce timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Debounce the API call
    debounceTimer.current = setTimeout(() => {
      if (typeof apiCall === 'function') {
        apiCall();
      }
    }, debounceMs);

    // Cleanup function
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, deps, {
    debugName: `${debugName} (API)`,
    ...safeEffectOptions
  });
};

export default useSafeEffect; 
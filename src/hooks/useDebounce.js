import { useState, useEffect } from 'react';

/**
 * Delays updating a value until after the specified delay.
 * Prevents excessive API calls while the user is typing.
 * @param {any} value - Value to debounce
 * @param {number} delay - Delay in ms (default 500)
 */
const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;

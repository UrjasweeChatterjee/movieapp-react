import { createContext, useContext } from 'react';
import useCompare from '../hooks/useCompare';

const CompareContext = createContext(null);

export const CompareProvider = ({ children }) => {
  const compareValue = useCompare();
  return <CompareContext.Provider value={compareValue}>{children}</CompareContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCompareContext = () => {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompareContext must be used inside CompareProvider');
  return ctx;
};

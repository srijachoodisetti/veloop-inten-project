import { useContext } from 'react';
import { XPContext } from '../context/xpContextDefinition';

export const useXP = () => {
  const context = useContext(XPContext);
  if (!context) {
    throw new Error('useXP must be used within an XPProvider');
  }
  return context;
};

export default useXP;

import { useDev as useDevFromContext } from '../context/DevContext';

export const useDev = () => {
  return useDevFromContext();
};

export default useDev;

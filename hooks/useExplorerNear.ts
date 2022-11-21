import { useConnection } from '../providers';
import { useCallback } from 'react';

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
const useExplorerNear = () => {
  const { configNear } = useConnection();

  const generateLink = useCallback(
    (payload: string) => `${configNear.explorerUrl}/${payload}`,
    [configNear.explorerUrl],
  );

  return {
    generateLink,
  };
};

export default useExplorerNear;

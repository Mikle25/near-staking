import { useConnection } from '../providers';
import { useState } from 'react';

const useExplorerNear = (id: string, entity = 'accounts'): string => {
  const { initialNear } = useConnection();
  const [walletUrl, setWalletUrl] = useState<string>();

  initialNear.then((e) => {
    setWalletUrl(e.configNear.explorerUrl);
  });

  return `${walletUrl}/${entity}/${id}`;
};

export default useExplorerNear;

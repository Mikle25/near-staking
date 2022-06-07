import { useConnection } from '../providers';
import { useEffect, useState } from 'react';

const useExplorerNear = (id: string, entity = 'accounts'): string => {
  const { initialNear } = useConnection();
  const [walletUrl, setWalletUrl] = useState<string>();

  useEffect(() => {
    if (initialNear) {
      initialNear().then((e) => {
        setWalletUrl(e.configNear.explorerUrl);
      });
    }
  }, [initialNear]);

  return `${walletUrl}/${entity}/${id}`;
};

export default useExplorerNear;

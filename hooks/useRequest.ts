import { Stats } from 'providers/stats';
import { useState } from 'react';

interface RequestProps {
  resp: Stats;
  loading: boolean;
  request: () => Promise<void>;
}

const useRequest = (url: string): RequestProps => {
  const [loading, setLoading] = useState<boolean>(false);
  const [resp, setResp] = useState({} as Stats);

  const request = async () => {
    try {
      setLoading(true);
      const f = await fetch(url);
      const data = await f.json();

      setResp(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return {
    resp,
    loading,
    request,
  };
};

export default useRequest;

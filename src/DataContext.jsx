import { useCallback, useEffect, useState } from 'react';
import seed from '../server/data.json';
import { DataContext } from './useData';

/* The seed shipped with the bundle keeps the page readable if the API is
   unreachable, so visitors never land on an empty site. */
export function DataProvider({ children }) {
  const [data, setData] = useState(seed);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  const reload = useCallback(async () => {
    try {
      const res = await fetch('/api/data');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setData(await res.json());
      setOffline(false);
    } catch {
      setOffline(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  return (
    <DataContext.Provider value={{ data, setData, loading, offline, reload }}>
      {children}
    </DataContext.Provider>
  );
}

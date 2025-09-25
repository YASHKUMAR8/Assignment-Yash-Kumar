import { useState, useEffect } from 'react';
import { WorkerType } from '@/types/workers';

export default function useWorkers() {
  const [data, setData] = useState<WorkerType[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // AbortController prevents memory leaks if the component unmounts
    // before the fetch completes. 
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/workers', { signal });
        if (!response.ok) {
          throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
        const result = await response.json();
        setData(result);
      } catch (err: unknown) {
if (err instanceof Error) {
if (err.name !== 'AbortError') {
setError(err.message || 'An unknown error occurred while fetching data.');
}
} else {
setError('An unknown error occurred.');
}
} finally {
        setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, []); 

  return { data, isLoading, error };
}
import { useCallback, useEffect, useState } from 'react';

export function useFetch(fetcher, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    Promise.resolve()
      .then(() => {
        if (controller.signal.aborted) return null;
        setLoading(true);
        setError('');
        return fetcher({ signal: controller.signal });
      })
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch((reason) => {
        if (reason.name !== 'AbortError') setError(reason.message || 'The request failed.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
    // `dependencies` lets page components refresh the request when their query changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher, attempt, ...dependencies]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);
  return { data, loading, error, retry };
}

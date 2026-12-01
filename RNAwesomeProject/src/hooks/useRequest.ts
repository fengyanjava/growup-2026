import { useCallback, useEffect, useState } from 'react';

type RequestState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

export default function useRequest<T>(
  load: (signal: AbortSignal) => Promise<T>,
) {
  const [state, setState] = useState<RequestState<T>>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => setAttempt(value => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading' });
    load(controller.signal)
      .then(data => {
        if (!controller.signal.aborted) {
          setState({ status: 'success', data });
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setState({
            status: 'error',
            message:
              error instanceof Error ? error.message : '加载失败，请稍后重试。',
          });
        }
      });
    return () => controller.abort();
  }, [load, attempt]);

  return { state, retry };
}

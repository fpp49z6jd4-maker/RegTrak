// @polaris/generated — edit with caution
import { useCallback, useRef, useState } from 'react';

import type { FetchState } from '@polaris/types';

export interface UseApiOptions<T> {
  onSuccess?: (data: T) => void;
  onError?: (error: string) => void;
}

export interface UseApiResult<T, TArgs extends unknown[]> extends FetchState<T> {
  execute: (...args: TArgs) => Promise<void>;
  reset: () => void;
}

/**
 * Generic hook for managing async API calls with loading/error state.
 *
 * @example
 * const { data, isLoading, error, execute } = useApi(userService.getUser);
 * useEffect(() => { execute(userId); }, [userId]);
 */
export function useApi<T, TArgs extends unknown[]>(
  fn: (...args: TArgs) => Promise<T>,
  options?: UseApiOptions<T>,
): UseApiResult<T, TArgs> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    isLoading: false,
    error: null,
  });

  const optionsRef = useRef(options);
  optionsRef.current = options;

  const execute = useCallback(
    async (...args: TArgs): Promise<void> => {
      setState({ data: null, isLoading: true, error: null });
      try {
        const data = await fn(...args);
        setState({ data, isLoading: false, error: null });
        optionsRef.current?.onSuccess?.(data);
      } catch (err) {
        const error = err instanceof Error ? err.message : 'An unexpected error occurred';
        setState({ data: null, isLoading: false, error });
        optionsRef.current?.onError?.(error);
      }
    },
    [fn],
  );

  const reset = useCallback((): void => {
    setState({ data: null, isLoading: false, error: null });
  }, []);

  return { ...state, execute, reset };
}

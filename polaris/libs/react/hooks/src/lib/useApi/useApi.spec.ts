// @polaris/generated — edit with caution
import { act, renderHook } from '@testing-library/react';

import { useApi } from './useApi';

describe('useApi', () => {
  it('initialises with empty state', () => {
    const fn = jest.fn().mockResolvedValue(null);
    const { result } = renderHook(() => useApi(fn));

    expect(result.current.data).toBeNull();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('sets isLoading to true during execution', () => {
    const fn = jest.fn(
      () => new Promise((resolve) => setTimeout(() => resolve('data'), 100)),
    );
    const { result } = renderHook(() => useApi(fn));

    act(() => {
      void result.current.execute();
    });

    expect(result.current.isLoading).toBe(true);
  });

  it('populates data on success', async () => {
    const fn = jest.fn().mockResolvedValue({ id: '1', name: 'Test' });
    const { result } = renderHook(() => useApi(fn));

    await act(async () => {
      await result.current.execute();
    });

    expect(result.current.data).toEqual({ id: '1', name: 'Test' });
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('captures error message on failure', async () => {
    const fn = jest.fn().mockRejectedValue(new Error('Network error'));
    const { result } = renderHook(() => useApi(fn));

    await act(async () => {
      await result.current.execute();
    });

    expect(result.current.error).toBe('Network error');
    expect(result.current.data).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });

  it('calls onSuccess callback with data', async () => {
    const onSuccess = jest.fn();
    const fn = jest.fn().mockResolvedValue('result');
    const { result } = renderHook(() => useApi(fn, { onSuccess }));

    await act(async () => {
      await result.current.execute();
    });

    expect(onSuccess).toHaveBeenCalledWith('result');
  });

  it('calls onError callback with message', async () => {
    const onError = jest.fn();
    const fn = jest.fn().mockRejectedValue(new Error('fail'));
    const { result } = renderHook(() => useApi(fn, { onError }));

    await act(async () => {
      await result.current.execute();
    });

    expect(onError).toHaveBeenCalledWith('fail');
  });

  it('resets state to initial on reset()', async () => {
    const fn = jest.fn().mockResolvedValue('data');
    const { result } = renderHook(() => useApi(fn));

    await act(async () => {
      await result.current.execute();
    });

    act(() => {
      result.current.reset();
    });

    expect(result.current.data).toBeNull();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });
});

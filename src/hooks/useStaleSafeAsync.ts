import { useRef, useState } from "react";

type AsyncState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export function useStaleSafeAsync<T>() {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const requestIdRef = useRef(0);

  async function run(task: () => Promise<T>) {
    const requestId = ++requestIdRef.current;

    setState({
      data: null,
      loading: true,
      error: null,
    });

    try {
      const result = await task();

      if (requestId !== requestIdRef.current) return;

      setState({
        data: result,
        loading: false,
        error: null,
      });
    } catch (err) {
      if (requestId !== requestIdRef.current) return;

      setState({
        data: null,
        loading: false,
        error: err instanceof Error ? err.message : "Something went wrong",
      });
    }
  }

  function cancel() {
    requestIdRef.current++;

    setState({
      data: null,
      loading: false,
      error: null,
    });
  }

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    run,
    cancel,
  };
}
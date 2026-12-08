import { useCallback, useEffect, useState } from "react";
import { fetchProducts } from "../api/products";

export function useProducts({ query = "", category = "", limit = 12 } = {}) {
  const [result, setResult] = useState({
    status: "idle",
    data: null,
    error: null,
  });
  const [requestKey, setRequestKey] = useState(0);

  const refetch = useCallback(() => {
    setRequestKey((current) => current + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const hasPreviousData = Boolean(result.data);

    setResult((previous) => ({
      status: previous.data ? "refreshing" : "loading",
      data: previous.data,
      error: null,
    }));

    fetchProducts({
      query,
      category,
      limit,
      skip: 0,
      signal: controller.signal,
    })
      .then((data) => {
        setResult({
          status: data.products.length === 0 ? "empty" : "success",
          data,
          error: null,
        });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setResult((previous) => ({
          status: previous.data ? "stale-with-error" : "error",
          data: previous.data,
          error,
        }));
      });

    return () => controller.abort();
    // result.data is intentionally not a dependency: the request is driven by filters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, category, limit, requestKey]);

  const isFetching = result.status === "loading" || result.status === "refreshing";

  return {
    ...result,
    isFetching,
    refetch,
  };
}

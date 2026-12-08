import { useEffect, useState } from "react";
import { fetchProduct } from "../api/products";

export function useProduct(id) {
  const [result, setResult] = useState({
    status: "idle",
    data: null,
    error: null,
  });

  useEffect(() => {
    if (!id) {
      setResult({ status: "idle", data: null, error: null });
      return undefined;
    }

    const controller = new AbortController();
    setResult({ status: "loading", data: null, error: null });

    fetchProduct(id, controller.signal)
      .then((data) => setResult({ status: "success", data, error: null }))
      .catch((error) => {
        if (!controller.signal.aborted) {
          setResult({ status: "error", data: null, error });
        }
      });

    return () => controller.abort();
  }, [id]);

  return result;
}

import { useEffect, useState } from "react";

export function useDelayedFlag(flag, delay = 300) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!flag) {
      setShow(false);
      return undefined;
    }

    const timerId = window.setTimeout(() => setShow(true), delay);
    return () => window.clearTimeout(timerId);
  }, [flag, delay]);

  return show;
}

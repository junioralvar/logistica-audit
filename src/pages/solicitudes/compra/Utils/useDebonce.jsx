import { useEffect, useState } from "react";

export function useDebounceTerm(value, delay) {
  const [useDebonceTerm, setDebonceTerm] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebonceTerm(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return useDebonceTerm;
}

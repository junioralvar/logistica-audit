import { useEffect } from "react";

export function useDebonce(value, delay) {
  const [useDebonceValue, setDebonceValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebonceValue(value);
    }, value);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return useDebonceValue;
}

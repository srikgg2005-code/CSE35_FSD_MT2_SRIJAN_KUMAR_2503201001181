import { useEffect, useState } from "react";
import { http } from "./http";

export function useProducts(search) {
  const [state, setState] = useState({ status: "loading", products: [] });

  useEffect(() => {
    let cancelled = false;
    const term = search.trim();
    const path = term
      ? `/products/search?q=${encodeURIComponent(term)}`
      : "/products";

    // wait until the user stops typing before asking the backend
    const timer = setTimeout(
      async () => {
        try {
          const products = await http("GET", path);
          if (!cancelled) setState({ status: "ready", products, term });
        } catch (err) {
          if (!cancelled) {
            setState({ status: "error", products: [], error: err.message });
          }
        }
      },
      term ? 300 : 0
    );

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [search]);

  return state;
}

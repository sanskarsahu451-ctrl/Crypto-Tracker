import { useEffect, useState } from "react";
import { getGlobalData } from "../services/coinService";

const CACHE_KEY = "global_data";
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

const useGlobalData = () => {
  const [global, setGlobal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { data, timestamp } = JSON.parse(cached);
          const isExpired = Date.now() - timestamp > CACHE_TTL;

          if (!isExpired) {
            setGlobal(data);
            setLoading(false);
            return; // ✅ skip fetch
          }
        }

        const data = await getGlobalData();
        localStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
        setGlobal(data);

      } catch (err) {
        console.error(err);

        // Serve stale cache on error
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          setGlobal(JSON.parse(cached).data);
          setError("Showing cached data — live fetch failed");
        } else {
          setError("Failed to fetch global data");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { global, loading, error };
};

export default useGlobalData;
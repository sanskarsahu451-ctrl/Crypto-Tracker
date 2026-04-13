import { useEffect, useState } from "react";
import { getCoinListings } from "../services/coinService";
import { useCurrency } from "../context/CurrencyContext";

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

const useCoinData = () => {
  const { currency } = useCurrency();

  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      // Each currency gets its own cache key: "coin_data_usd", "coin_data_inr" etc.
      const cacheKey = `coin_data_${currency}`;

      try {
        // Check cache first
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
          const { data, timestamp } = JSON.parse(cached);
          const isExpired = Date.now() - timestamp > CACHE_TTL;

          if (!isExpired) {
            setCoins(data);
            setLoading(false);
            return; // ✅ skip fetch
          }
        }

        // Cache miss or expired — fetch fresh
        const listings = await getCoinListings(currency);
        localStorage.setItem(cacheKey, JSON.stringify({ data: listings, timestamp: Date.now() }));
        setCoins(listings);

      } catch (err) {
        console.error(err);

        // Serve stale cache on error rather than showing nothing
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
          setCoins(JSON.parse(cached).data);
          setError("Showing cached data — live fetch failed");
        } else {
          setError("Failed to fetch coin data");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currency]);

  return { coins, loading, error };
};

export default useCoinData;
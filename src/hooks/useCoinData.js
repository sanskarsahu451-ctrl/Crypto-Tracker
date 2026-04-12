import { useEffect, useState } from "react";
import { getCoinListings } from "../services/coinService";
import { useCurrency } from "../context/CurrencyContext";

const useCoinData = () => {
  const { currency } = useCurrency();

  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // ✅ added error state

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        // ✅ single API call with currency
        const listings = await getCoinListings(currency);
        setCoins(listings);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch coin data"); // ✅ better error handling
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currency]);

  return { coins, loading, error }; // ✅ return error also
};

export default useCoinData;
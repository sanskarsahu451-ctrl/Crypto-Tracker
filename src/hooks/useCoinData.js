import { useEffect, useState } from "react";
import { getCoinListings } from "../services/coinService";
import { useCurrency } from "../context/CurrencyContext";

const useCoinData = () => {
  const { currency } = useCurrency();

  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const listings = await getCoinListings(currency);
        setCoins(listings);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch coin data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currency]);

  return { coins, loading, error }; 
};

export default useCoinData;
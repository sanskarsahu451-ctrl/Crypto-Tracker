import { useEffect, useState } from "react";
import { getCoinListings, getCoinPrice } from "../services/coinService";
import { useCurrency } from "../context/CurrencyContext";

const useCoinData = () => {
  const { currency } = useCurrency(); 

  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const listings = await getCoinListings();
        const prices = await getCoinPrice(currency);

        // (optional merge logic depending on your API)
        setCoins(listings);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currency]); 

  return { coins, loading };
};

export default useCoinData;
import axios from "axios";

export const getCoinListings = async () => {
  const res = await axios.get(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
  );

  return res.data;
};

export const getGlobalData = async () => {
  const res = await axios.get(
    "https://api.coingecko.com/api/v3/global"
  );

  return res.data.data;
};

export const getCoinPrice = async (currency = "usd") => {
  const res = await axios.get(
    "https://api.coingecko.com/api/v3/coins/markets",
    {
      params: {
        vs_currency: currency,
      },
    }
  );

  return res.data;
};



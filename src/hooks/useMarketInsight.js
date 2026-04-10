import { useMemo } from "react";

export const useMarketInsights = (coins = []) => {
  return useMemo(() => {
    if (!coins.length) return { gainers: [], losers: [], sentiment: 0 };

    const gainers = coins
      .filter(c => c.price_change_percentage_24h > 0)
      .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
      .slice(0, 5);

    const losers = coins
      .filter(c => c.price_change_percentage_24h < 0)
      .sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
      .slice(0, 5);

    const sentiment = gainers.length / coins.length;

    return { gainers, losers, sentiment };
  }, [coins]);
};

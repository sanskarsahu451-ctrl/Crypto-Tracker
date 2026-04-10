import React from "react";
import useCoinData from "../hooks/useCoinData"; // ✅ default import fixed
import { useMarketInsights } from "../hooks/useMarketInsight";
import { generateInsight } from "../utils/insightEngine";
import { useCurrency } from "../context/CurrencyContext";
import Navbar from "../Components/navbar";
import Footer from "../Components/Footer";

const formatCurrency = (value, currency) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(value);
};

const MarketInsights = () => {
  const { coins, loading } = useCoinData();
  const { gainers, losers, sentiment } = useMarketInsights(coins);
  const { currency } = useCurrency();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
        <Navbar />
        <div className="p-6">Loading...</div>
        <Footer />
      </div>
    );
  }

   return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar />


      <main className="p-6 max-w-6xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Market Insights</h1>


        {/* Market Sentiment */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow">
          <h2 className="text-lg font-semibold mb-2">Market Sentiment</h2>
          <p className="text-xl">
            {sentiment > 0.6
              ? "Bullish 🚀"
              : sentiment < 0.4
              ? "Bearish 🔻"
              : "Neutral ⚖️"}
          </p>
        </div>


        {/* Top Gainers */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow">
          <h2 className="text-lg font-semibold mb-4">Top Gainers</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {gainers.map((coin) => (
              <div key={coin.id} className="p-4 rounded-lg bg-gray-100 dark:bg-gray-700">
                <div className="flex justify-between font-medium">
                  <span>{coin.name}</span>
                  <span className="text-green-500">
                    +{coin.price_change_percentage_24h.toFixed(2)}%
                  </span>
                </div>
                <p className="text-sm mt-1">
                  {formatCurrency(coin.current_price, currency)}
                </p>
                <p className="text-xs mt-2 text-gray-500 dark:text-gray-300">
                  {generateInsight(coin)}
                </p>
              </div>
            ))}
          </div>
        </div>


        {/* Top Losers */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow">
          <h2 className="text-lg font-semibold mb-4">Top Losers</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {losers.map((coin) => (
              <div key={coin.id} className="p-4 rounded-lg bg-gray-100 dark:bg-gray-700">
                <div className="flex justify-between font-medium">
                  <span>{coin.name}</span>
                  <span className="text-red-500">
                    {coin.price_change_percentage_24h.toFixed(2)}%
                  </span>
                </div>
                <p className="text-sm mt-1">
                  {formatCurrency(coin.current_price, currency)}
                </p>
                <p className="text-xs mt-2 text-gray-500 dark:text-gray-300">
                  {generateInsight(coin)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>


      <Footer />
    </div>
  );
};


export default MarketInsights;
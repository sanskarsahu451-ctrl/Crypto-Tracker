import useGlobalData from "../hooks/useGlobalData";

const GlobalStats = () => {
  const { global: data, loading, error } = useGlobalData();

  if (loading) return <p className="text-center text-gray-400 mt-10">Loading...</p>;
  if (error)   return <p className="text-center text-red-400 mt-10">{error}</p>;
  if (!data)   return null;

  return (
    <div className="flex items-center justify-center gap-6 text-gray-400 mt-10 flex-wrap">

      <h1 className="text-3xl font-bold">Top Crypto Prices by Market Cap</h1>

      <p className="font-bold ms-14 text-centre">
        The worldwide cryptocurrency market capitalization today stands at an estimated ${data.total_market_cap.usd.toLocaleString()},
        over the last 24 hours. The total cryptocurrency trading volume in the past day is roughly ${data.total_volume.usd.toLocaleString()}.
        Bitcoin's market dominance is at about {data.market_cap_percentage.btc.toFixed(1)}%.
      </p>

      <p className="bg-[#111827] text-2xl px-4 py-2 rounded-lg">
        Market Cap: ${data.total_market_cap.usd.toLocaleString()}
      </p>

      <p className="bg-[#111827] text-2xl px-4 py-2 rounded-lg">
        Volume: ${data.total_volume.usd.toLocaleString()}
      </p>

      <p className="bg-[#111827] text-2xl px-4 py-2 rounded-lg">
        BTC Dominance: {data.market_cap_percentage.btc.toFixed(1)}%
      </p>

    </div>
  );
};

export default GlobalStats;
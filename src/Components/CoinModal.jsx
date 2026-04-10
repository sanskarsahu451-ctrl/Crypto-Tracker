import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

const CoinModal = ({ coin, onClose }) => {
  const [chart, setChart] = useState([]);

  useEffect(() => {
    if (!coin) return;

    axios
      .get(
        `https://api.coingecko.com/api/v3/coins/${coin.id}/market_chart?vs_currency=usd&days=7`
      )
      .then((res) => {
        const raw = res.data.prices;

        const sampled = raw.filter((_, i) => i % 10 === 0); // take every 10th point

        const data = res.data.prices.map((p) => ({
         price: p[1],
         time: new Date(p[0]).toLocaleDateString(), 
         }));
        setChart(data);
      });
  }, [coin]);

  if (!coin) return null;

  const isPositive = coin.price_change_percentage_24h > 0;

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-[#0f172a] w-[700px] rounded-2xl p-6 shadow-2xl border border-gray-800"
        onClick={(e) => e.stopPropagation()}
      >

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <img src={coin.image} className="w-8 h-8" />
            <div>
              <h2 className="text-xl font-semibold">{coin.name}</h2>
              <p className="text-gray-400 text-sm uppercase">
                {coin.symbol}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* PRICE */}
        <div className="mb-6">
          <p className="text-3xl font-bold">
            ${coin.current_price.toLocaleString()}
          </p>

          <p
            className={`text-sm mt-1 ${
              isPositive ? "text-green-400" : "text-red-400"
            }`}
          >
            {coin.price_change_percentage_24h.toFixed(2)}%
          </p>
        </div>

        {/* STATS GRID */}
        <div className="grid grid-cols-3 gap-4 mb-8">

          <div className="bg-gray-800/40 p-4 rounded-xl">
            <p className="text-gray-400 text-sm">Market Cap</p>
            <p className="font-semibold">
              ${coin.market_cap.toLocaleString()}
            </p>
          </div>

          <div className="bg-gray-800/40 p-4 rounded-xl">
            <p className="text-gray-400 text-sm">Volume</p>
            <p className="font-semibold">
              ${coin.total_volume.toLocaleString()}
            </p>
          </div>

          <div className="bg-gray-800/40 p-4 rounded-xl">
            <p className="text-gray-400 text-sm">Market Rank</p>
            <p className="font-semibold">
              #{coin.market_cap_rank}
            </p>
          </div>

        </div>

        {/* CHART */}
        <div className="h-64 bg-[#020617] rounded-xl p-4">

          <ResponsiveContainer>
  <LineChart data={chart}>

    {/* GRID */}
    <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />

    {/* X AXIS */}
    <XAxis
      dataKey="time"
      tick={{ fill: "#9ca3af", fontSize: 12 }}
      tickFormatter={(v) => {
        const date = new Date(v);
        return date.toLocaleDateString();
      }}

    />

    {/* Y AXIS */}
    <YAxis
      domain={["dataMin", "dataMax"]} // 🔥 KEY FIX
      tick={{ fill: "#9ca3af", fontSize: 12 }}
      tickFormatter={(v) => `$${v.toFixed(0)}`}
    />

    {/* TOOLTIP */}
    <Tooltip
      contentStyle={{
        backgroundColor: "#111827",
        border: "none",
      }}
      formatter={(value) => `$${value.toFixed(2)}`}
    />

    {/* LINE */}
    <Line
      type="monotone"
      dataKey="price"
      stroke="#22c55e"
      strokeWidth={2.5}
      dot={false}
    />

  </LineChart>
</ResponsiveContainer>

        </div>

      </div>
    </div>
  );
};

export default CoinModal;
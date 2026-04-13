import useCoinData from "../hooks/useCoinData";
import {
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";
import { useNavigate } from "react-router-dom";
import Crypto from "../Pages/Cryptos";

const CoinsTable = () => {
  const { coins, loading } = useCoinData();
  const navigate = useNavigate();

  if (loading) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <div className="px-10 mt-20 text-white">

      {/* HEADER */}
      <div className="flex gap-6 mb-6 text-gray-400 text-sm">
        <h1 className="text-orange-500 border-b-2 border-orange-500 pb-1">Coins</h1>
      </div>

      {/* TABLE */}
      <div className="bg-[#111827] mx-auto rounded-2xl p-3 w-250 shadow-xl">

        {/* HEAD ROW */}
        <div className="grid grid-cols-4 text-gray-400 text-sm pb-4 border-b border-gray-700">
          <p>#</p>
          <p>Name</p>
          <p>Price</p>
          <p>24h</p>
        </div>

        {/* DATA */}
        {coins.slice(0, 5).map((coin, index) => {
         const price = coin.current_price;
         const change = coin.price_change_percentage_24h;

          return (
            <div
              key={coin.id}
              className="grid grid-cols-4 items-center py-4 border-b border-gray-800 hover:bg-gray-800/40 transition"
            >

              {/* INDEX */}
              <p>{index + 1}</p>

              {/* NAME */}
              <div className="flex items-center gap-2">
                <img
                  src={coin.image}
                  className="w-6 h-6"
                />
                <p>{coin.name}</p>
              </div>

              {/* PRICE */}
              <p>${price.toFixed(2)}</p>

              {/* CHANGE */}
              <p
                className={`px-2 py-1 rounded text-sm w-fit ${
                  change > 0
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {change.toFixed(2)}%
              </p>

              
            </div>
          );
        })}

      </div>

      {/* BUTTON */}
      <div className="flex justify-center mt-6">
        <button onClick={() => navigate("/cryptos")} className="px-6 py-3 rounded-full cursor-pointer border border-gray-600 hover:border-orange-500 transition">
          See More Coins
        </button>
      </div>

    </div>
  );
};

export default CoinsTable;
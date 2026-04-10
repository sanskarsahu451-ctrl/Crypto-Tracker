import { useState } from "react";
import useCoinData from "../hooks/useCoinData";
import CoinModal from "./CoinModal";

const CryptoTable = () => {
  const { coins, loading } = useCoinData();
  const [selected, setSelected] = useState(null);
  const [sortType, setSortType] = useState("market_cap");

  if (loading) return <p className="p-10">Loading...</p>;

  const sortedCoins = [...coins]
    .sort((a, b) => b[sortType] - a[sortType])
    .slice(0, 100);

  return (
    <div className="p-10">

      {/* TABLE */}
      <div className="bg-[#111827] rounded-xl p-6">

        <div className="grid grid-cols-7 text-gray-400 text-sm pb-4 border-b border-gray-700">
          <p>#</p>
          <p>Name</p>
          <p>Price</p>
          <p>Market Cap</p>
          <p>Volume</p>
          <p>24h</p>
          <p>7d</p>
        </div>

        {sortedCoins.map((coin, i) => (
          <div
            key={coin.id}
            onClick={() => setSelected(coin)}
            className="grid grid-cols-7 py-4 border-b border-gray-800 cursor-pointer hover:bg-gray-800/40"
          >
            <p>{i + 1}</p>

            <div className="flex gap-2 items-center">
              <img src={coin.image} className="w-6" />
              {coin.name}
            </div>

            <p>${coin.current_price.toFixed(2)}</p>

            <p>${coin.market_cap.toLocaleString()}</p>

            <p>${coin.total_volume.toLocaleString()}</p>

            <p className={`px-2 py-1 rounded text-sm w-fit ${
                  coin.price_change_percentage_24h > 0
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}>{coin.price_change_percentage_24h.toFixed(2)}%</p>

                <p className={`px-2 py-1 rounded text-sm w-fit ${
                  coin.price_change_percentage_7d > 0
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}>{coin.price_change_percentage_7d?.toFixed(2)}%</p>
          </div>
        ))}
      </div>

      <CoinModal coin={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

export default CryptoTable;
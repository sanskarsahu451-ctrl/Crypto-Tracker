import React, { useState } from "react";
import SearchBar from "./searchbar.jsx";
import LoginModal from "./loginmodal.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useCurrency } from "../context/CurrencyContext";
import Crypto from "../Pages/Cryptos.jsx";
import MarketInsight from "../Pages/MarketInsight.jsx";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { currency, changeCurrency } = useCurrency();

  return (
    <>
      <div className="sticky top-0 z-50 backdrop-blur bg-black/70 border-b border-gray-800">

        <div className="flex justify-between items-center px-8 py-4">

      {/* LOGO */}
      <button onClick={() => navigate("/")} className="text-xl font-bold text-orange-500 cursor-pointer">
        CryptoTracker
      </button>

      {/* MENU */}
      <div className="cursor-pointer hidden md:flex gap-6 text-gray-300">
        <p className='hover:border-b hover:border-orange-500'>Portfolio Tracker</p>
        <p className='hover:border-b hover:border-orange-500'>Swap</p>
        <a onClick={() => navigate("/cryptos")} className='hover:border-b hover:border-orange-500'>Cryptocurrencies</a>
        <Link to="/market-insight" className='hover:border-b hover:border-orange-500'>
          Market Insight
        </Link>
      </div>

      {/* SEARCH */}
          <div className="hidden md:block">
            <SearchBar />
          </div>

      <div className="flex justify-between items-center px-8 py-4 border-b border-gray-800">

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">

        {/* 🌙 THEME TOGGLE */}
        <button
          onClick={toggleTheme}
          className="px-3 py-1 rounded-lg bg-gray-800 dark:bg-white dark:text-black"
        >
          {theme === "dark" ? "🌙" : "☀️"}
        </button>

        {/* 💱 CURRENCY SELECT */}
        <select
          value={currency}
          onChange={(e) => changeCurrency(e.target.value)}
          className="bg-gray-800 px-3 py-1 rounded-lg"
        >
          <option value="usd">USD</option>
          <option value="inr">INR</option>
          <option value="eur">EUR</option>
        </select>

      </div>
    </div>

          {/* ACTIONS */}
          <div className="flex gap-4 items-center">

            <button
              onClick={() => setOpen(true)}
              className="text-gray-300 hover:text-orange-500 transition"
            >
              Login
            </button>

            <button className="bg-orange-500 px-4 py-2 rounded-lg text-black font-semibold hover:bg-orange-600 transition">
              Get Started
            </button>

          </div>

        </div>
      </div>

      {/* MODAL */}
      {open && <LoginModal onClose={() => setOpen(false)} />}
    </>
  );
};

export default Navbar;
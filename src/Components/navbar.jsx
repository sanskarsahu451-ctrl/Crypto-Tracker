import React, { useState } from "react";
import SearchBar from "./searchbar.jsx";
import LoginModal from "./loginmodal.jsx";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useCurrency } from "../context/CurrencyContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { currency, changeCurrency } = useCurrency();

  const navItems = [
    { label: "Portfolio Tracker", path: "/portfolio" },
    { label: "Swap", path: "/swap" },
    { label: "Cryptocurrencies", path: "/cryptos" },
    { label: "Market Insight", path: "/market-insight" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/80 border-b border-white/[0.07] px-8 h-16 flex items-center justify-between gap-4">

        {/* LOGO */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2.5 flex-shrink-0"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-black text-sm">
            C
          </div>
          <span className="text-orange-500 font-bold text-[17px] tracking-tight">
            CryptoTracker
          </span>
        </button>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-0.5">
          {navItems.map(({ label, path }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 whitespace-nowrap border
                  ${isActive
                    ? "text-gray-100 bg-white/[0.08] border-white/10"
                    : "text-gray-400 border-transparent hover:text-gray-100 hover:bg-white/[0.06]"
                  }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* SEARCH */}
        <div className="hidden md:flex flex-1 max-w-xs items-center gap-2 bg-white/[0.06] border border-white/[0.09] rounded-lg px-3 focus-within:border-orange-500/40 transition-colors">
          <span className="text-gray-500 text-sm">🔍</span>
          <input
            className="bg-transparent border-none outline-none text-gray-100 text-sm w-full py-2 placeholder:text-gray-600"
            placeholder="Assets, Wallets, Domains"
          />
          <kbd className="bg-white/[0.08] border border-white/10 rounded px-1.5 py-0.5 text-[11px] text-gray-500 font-mono flex-shrink-0">
            /
          </kbd>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-2 flex-shrink-0">

          {/* Icon buttons */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-gray-100 hover:bg-white/10 transition-all"
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>

          {/* Currency */}
          <select
            value={currency}
            onChange={(e) => changeCurrency(e.target.value)}
            className="bg-white/[0.06] border border-white/[0.09] text-gray-300 text-sm font-medium px-2.5 py-1.5 rounded-lg outline-none cursor-pointer appearance-none"
          >
            <option value="usd">USD</option>
            <option value="inr">INR</option>
            <option value="eur">EUR</option>
          </select>

          {/* Divider */}
          <div className="w-px h-6 bg-white/[0.08]" />

          {/* Login */}
          <button
            onClick={() => setOpen(true)}
            className="px-3.5 py-1.5 rounded-lg text-sm font-medium text-gray-300 border border-white/10 hover:border-white/20 hover:text-white hover:bg-white/[0.05] transition-all"
          >
            Login
          </button>

          {/* Get Started */}
          <button className="px-4 py-2 rounded-lg text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600 transition-all shadow-[0_0_20px_rgba(249,115,22,0.25)] hover:shadow-[0_0_28px_rgba(249,115,22,0.4)] hover:-translate-y-px">
            Get Started
          </button>

        </div>
      </nav>

      {open && <LoginModal onClose={() => setOpen(false)} />}
    </>
  );
};

export default Navbar;
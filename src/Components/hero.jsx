import React from 'react';
import WalletCards from './walletcards';

const Hero = () => {
  return (
    <div className="relative bg-black min-h-screen text-white overflow-hidden">

      {/* 🌌 Background Glow */}
      <div className="absolute inset-0 flex justify-center items-center">
        <div className="w-[500px] h-[500px] bg-purple-600/20 blur-3xl rounded-full animate-pulse"></div>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center justify-center pt-24">

        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold text-center py-6 leading-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Welcome to CryptoTracker
        </h1>

        {/* SUBTITLE */}
        <h3 className="text-lg md:text-xl text-gray-400 text-center mb-10 max-w-xl">
          Track your cryptocurrency investments in real-time with powerful analytics
        </h3>

        {/* CARDS */}
        <WalletCards />

      </div>
    </div>
  );
};

export default Hero;
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="bg-black text-gray-400 border-t border-gray-800 mt-20">

      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* LOGO + DESC */}
        <div>
          <h1 className="text-xl font-bold text-orange-500 mb-4">
            CryptoTracker
          </h1>
          <p className="text-sm">
            Track, analyze, and manage your cryptocurrency portfolio with ease.
          </p>
        </div>

        {/* NAVIGATION */}
        <div>
          <h2 className="text-white mb-4 font-semibold">Navigation</h2>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-orange-500">Home</Link></li>
            <li><a href="#" className="hover:text-orange-500">Markets</a></li>
            <li><a href="#" className="hover:text-orange-500">Portfolio</a></li>
            <li><a href="#" className="hover:text-orange-500">Analytics</a></li>
          </ul>
        </div>

        {/* RESOURCES */}
        <div>
          <h2 className="text-white mb-4 font-semibold">Resources</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-orange-500">API</a></li>
            <li><a href="#" className="hover:text-orange-500">Docs</a></li>
            <li><a href="#" className="hover:text-orange-500">Support</a></li>
            <li><a href="#" className="hover:text-orange-500">Privacy Policy</a></li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h2 className="text-white mb-4 font-semibold">Follow Us</h2>

          <div className="flex gap-4">

            <div className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-orange-500 transition cursor-pointer">
              🐦
            </div>

            <div className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-orange-500 transition cursor-pointer">
              💼
            </div>

            <div className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-orange-500 transition cursor-pointer">
              📷
            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} CryptoTracker. All rights reserved.
      </div>

    </div>
  );
};

export default Footer;
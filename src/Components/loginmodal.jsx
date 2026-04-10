import { useState } from "react";

const LoginModal = ({ onClose }) => {
  const [tab, setTab] = useState("login");

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">
      
      {/* MODAL BOX */}
      <div className="bg-[#111827] w-[400px] rounded-2xl p-6 relative shadow-xl">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          ✕
        </button>

        {/* TABS */}
        <div className="flex gap-6 mb-6">
          <button
            onClick={() => setTab("login")}
            className={`${
              tab === "login"
                ? "text-white border-b-2 border-orange-500"
                : "text-gray-400"
            } pb-1`}
          >
            Log In
          </button>

          <button
            onClick={() => setTab("signup")}
            className={`${
              tab === "signup"
                ? "text-white border-b-2 border-orange-500"
                : "text-gray-400"
            } pb-1`}
          >
            Sign Up
          </button>
        </div>

        {/* INPUTS */}
        <div className="space-y-4">
          
          <input
            type="email"
            placeholder="user@mail.com"
            className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white outline-none"
          />
        </div>

        {/* BUTTON */}
        <button className="w-full mt-6 bg-orange-500 text-black py-3 rounded-lg font-semibold hover:opacity-90">
          {tab === "login" ? "Log In" : "Sign Up"}
        </button>

        {/* DIVIDER */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-700"></div>
          <span className="px-3 text-gray-400 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-700"></div>
        </div>

        {/* WALLET BUTTON */}
        <button className="w-full border border-gray-700 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
          Continue with Wallet
        </button>

        {/* SOCIALS */}
        <div className="flex justify-center gap-4 mt-4">
          <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
          <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
          <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
          <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
        </div>

      </div>
    </div>
  );
};

export default LoginModal;
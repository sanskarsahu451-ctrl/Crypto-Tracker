import React from 'react';

const SearchBar = () => {
  return (
    <div className="flex justify-center mt-7 px-4">
      
      <div className="relative w-full max-w-xl">

        {/* ICON */}
        <img
          src="/src/assets/Noun_project_Search_icon_151781_000000.svg.png"
          alt="search_icon"
          className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 opacity-60"
        />

        {/* INPUT */}
        <input
          type="text"
          placeholder="Search prices of any blockchain"
          className="
            w-full
            pl-12 pr-6 py-4
            rounded-full
            bg-[#111827]
            text-white
            border border-gray-700
            outline-none
            transition-all duration-300
            focus:border-orange-500
            focus:ring-2 focus:ring-orange-500/30
            hover:border-gray-500
          "
        />

      </div>

    </div>
  );
};

export default SearchBar;
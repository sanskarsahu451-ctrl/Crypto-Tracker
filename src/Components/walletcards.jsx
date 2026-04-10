// import React from 'react';

const cards =[
    {
        name: "Binance",
        image: "../src/assets/Binance_Logo.svg.png",
        description: "Binance is a cryptocurrency exchange platform that allows users to trade various digital assets. It was founded in 2017 by Changpeng Zhao and has become one of the largest cryptocurrency exchanges in the world.",
        link: "https://www.binance.com/en"
    },
    {
        name: "Metamask",
        image: "../src/assets/MetaMask_Fox.svg.png",
        description: "Metamask is a cryptocurrency wallet and browser extension that allows users to interact with the Ethereum blockchain. It provides a simple and secure way to manage Ethereum-based tokens and decentralized applications (DApps).",
        link: "https://metamask.io/"
    },
    {
        name: "CoinBase",
        image: "../src/assets/Coinbase.svg.png",
        description: "CoinBase is a cryptocurrency exchange platform that allows users to buy, sell, and store various digital assets. It was founded in 2012 and has become one of the most popular cryptocurrency exchanges in the world.",
        link: "https://www.coinbase.com/"
    },
    {
        name: "OKX",
        image: "../src/assets/OKX_Logo.svg",
        description: "OKX is a cryptocurrency exchange platform that allows users to trade various digital assets. It was founded in 2017 and has become one of the largest cryptocurrency exchanges in the world.",
        link: "https://www.okx.com/"
    }
]

// const WalletCards = () => {
//     return (
//         <div className="flex justify-center items-center gap-6 flex-wrap mt-10">
//             {cards.map((card, index) => (
//                 <div key={index} className="bg-[#111827] w-44 h-40 rounded-2xl flex flex-col items-center justify-centertext-center
//                  cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
//                    <img src={card.image} alt={card.name} className="w-12 h-12 object-contain mb-4 bg-transparent" />
//                     <h3 className="text-xl font-bold text-white mb-2">{card.name}</h3>
//                 </div>
//             ))}
//         </div>
//     );
// }

// export default WalletCards;

const WalletCards = () => {
  return (
    <div className="flex justify-center items-center gap-6 flex-wrap">
      
      {cards.map((card, index) => (
        <div
          key={index}
          className="
            bg-[#111827]
            w-44 h-52
            rounded-2xl
            flex flex-col items-center justify-center
            text-center
            cursor-pointer
            transition-all duration-300
            hover:scale-105
            hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]
            hover:bg-[#1f2937]
          "
        >
          
          {/* ICON */}
          <img
            src={card.image}
            alt={card.name}
            className="w-12 h-12 object-contain mb-4"
          />

          {/* NAME */}
          <p className="text-white font-semibold">
            {card.name}
          </p>

          {/* CONNECT CTA */}
          <a href={card.link} target="_blank" rel="noopener noreferrer" className="text-orange-400 text-sm mt-2 hover:underline">
            Find more →
          </a>

        </div>
      ))}

    </div>
  );
};

export default WalletCards;
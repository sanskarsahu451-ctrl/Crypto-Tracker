import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home.jsx";
import Cryptos from "./Pages/Cryptos.jsx";
import MarketInsight from "./Pages/MarketInsight.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cryptos" element={<Cryptos />} />
      <Route path="/market-insight" element={<MarketInsight />} />
    </Routes>
  );
};

export default App;

import {Routes , Route} from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../Components/navbar.jsx";
import Hero from "../Components/hero.jsx";
import CoinsTable from "../Components/CoinsTable";
import Footer from "../Components/Footer.jsx";

const Home = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <Hero/>
      <CoinsTable /> 
      <Footer />
    </div>
  );
};

export default Home;
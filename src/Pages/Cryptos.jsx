import Navbar from "../Components/navbar";
import CryptoTable from "../Components/CryptoTable";
import Footer from "../Components/Footer";
import GlobalStats from "../Components/globalStats";

const Crypto = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <GlobalStats />
      <CryptoTable />
      <Footer />
    </div>
  );
};

export default Crypto;
import { useEffect, useState } from "react";
import { getGlobalData } from "../services/coinService";

const useGlobalData = () => {
  const [global, setGlobal] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      const data = await getGlobalData();
      setGlobal(data);
    };

    fetch();
  }, []);

  return global;
};

export default useGlobalData;
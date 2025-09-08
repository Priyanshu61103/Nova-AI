import React, { useState } from "react";
import HomePage from "./Components/HomePage";
import Sidebar from "./Components/Sidebar";
import User from "./Components/User";
import { createContext } from "react";
import { homeContext } from "./context/context";
import Answer from "./Components/Answer";

const MainPage = () => {
  
  const [ans, setAns] = useState(false);

  const handleSubmit = () => {
      setAns(true);
  }
  return (
    <div>
        <homeContext.Provider value={{ans,setAns,handleSubmit}}>
          <div className="flex">
            <Sidebar />
            <HomePage />
            {ans && <Answer/>}
          </div>
          </homeContext.Provider>
    </div>
  );
};

export default MainPage;

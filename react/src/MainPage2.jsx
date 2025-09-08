import React, { useState } from "react";
import HomePage from "./Components/HomePage";
import Sidebar from "./Components/Sidebar";
import User from "./Components/User";
import { store } from "./Redux/store/store";
import { Provider } from "react-redux";
import Answer from "./Components/Answer";

const MainPage2 = () => {

  return (
    <div>
      <Provider store={store}>
            <Sidebar />
            <HomePage />
            <Answer/>
      </Provider>
    </div>
  );
};

export default MainPage2;

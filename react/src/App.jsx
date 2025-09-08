import React from "react";
import MainPage from "./MainPage";
import Answer from "./Components/Answer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { store } from "./Redux/store/store";
import { Provider } from "react-redux";

const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<MainPage />}></Route>
          <Route path="/:id" element={<Answer />}></Route>
        </Routes>
      </Router>
    </Provider>
  );
};

export default App;

import React, { useEffect, useState } from "react";
import User from "./User";
import Answer from "./Answer";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { homeContext } from "../context/context";
import Header from "./Header";
import { useSelector,useDispatch } from "react-redux";
import { setPrompt } from "../Redux/slice/slice2";
import { toggleSideBar } from "../Redux/slice/slice4"
const HomePage = () => {
  const obj = useContext(homeContext);
  const prompt  = useSelector((state) => state.prompt.value);
  const dispatch = useDispatch();
  const questionSetter = (e) => {
    dispatch(setPrompt(e.target.value));
    console.log(prompt);
  };
  const ansSubmit = () => {
     obj.handleSubmit();
  }
  return (
    <div className="h-150 w-270">
      <Header/>
      <div className="mt-30 lg:ml-80 ml-5">
        <div>
          <div className="lg:text-6xl text-4xl flex justify-center items-center">
            <h1 className="homeText">Hello Dev</h1>
          </div>
        </div>

        <div className="lg:h-20 h-10 p-5 flex border-4 border-white items-center rounded-full outline-0 fixed top-55 lg:left-70 left-0 ml-6 lg:ml-0">
          <input
            type="text"
            placeholder="Enter a prompt here"
            className="lg:w-150 w-36 lg:h-15 h-5 ml-2 lg:m-0 outline-0 text-white"
            onChange={(e) => questionSetter(e)}
          />
          <button>
            <img src="gallery_icon.png" alt="" className="searchicon h-5 w-5 lg:ml-50 ml-5" />
          </button>
          <button>
            <img src="mic_icon.png" alt="" className="searchicon h-5 w-5 ml-5" />
          </button>
          <button>
            <Link to={`/${prompt.payload}`}>
              <img src="send_icon.png" alt="" className="searchicon h-7 w-7 ml-4" onClick={ansSubmit}/>
            </Link>
          </button>
        </div>

        <div className="fixed lg:top-80 lg:left-95 top-150 left-8 lg:text-sm text-xs text-white">
          <p>
            Nova may display inaccurate info, including about people so
            double-check its responses.Your privacy and Nova Apps
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

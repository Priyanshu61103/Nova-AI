import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useContext } from "react";
import { homeContext } from "../context/context";
import { useSelector,useDispatch } from "react-redux";
import { toggleSideBar } from "../Redux/slice/slice4";
import { Link } from "react-router-dom";
const Sidebar = () => {
  const { id } = useParams();
  const enlarged = useSelector((state) => state.enlarged.value);
  const tab = useSelector((state) => state.tab.value);
  const location = useLocation();
  const navigate = useNavigate();
  const obj = useContext(homeContext);
  const tablocate = useSelector((state) => state.tablocate.value);
  const dispatch = useDispatch();
  console.log(enlarged);

  const slide = () => {
     console.log("sidebar");
     dispatch(toggleSideBar());
  }
  return (
    <div
      id="sidebar"
      className={
        enlarged
          ? "min-h-162 w-58 bg-gray-100 z-60 fixed top-0 left-0 bottom-0"
          : "min-h-162 w-15 bg-gray-100 fixed top-0 left-0 bottom-0 z-40 hidden md:block"
      }
    >
      <div>
        <div className="flex justify-center">
          {!enlarged && (
            <button>
              <img
                src="../menu_icon.png"
                alt=""
                className="menuImage h-5 w-5 mt-10"
                onClick={slide}
              />
            </button>
          )}

          {enlarged && (
            <button className="w-20 flex gap-2 flex-start">
              <img
                src="../menu_icon.png"
                alt=""
                className="menuImage h-5 w-5 mt-10"
                onClick={slide}
              />
            </button>
          )}
        </div>

        <div className="flex justify-center mt-10 m-1">
          {!enlarged && (
            <div>
              <Link to="/">
                <button
                  id="plusButton"
                  className="flex justify-center items-center h-12 w-12 rounded-full bg-gray-900"
                >
                  <img
                    id="plusImage"
                    src="../plus_icon.png"
                    alt=""
                    className="searchicon h-7 w-5"
                  />
                </button>
              </Link>
            </div>
          )}

          {enlarged && (
            <div>
              <Link to="/">
                <button
                  id="plusButton"
                  className="flex justify-center items-center h-12 w-35 rounded-full bg-gray-900 gap-1 p-2"
                >
                  <img
                    id="plusImage"
                    src="../plus_icon.png"
                    alt=""
                    className="searchicon h-7 w-5"
                  />
                  <p className="text-white">New Chat</p>
                </button>
              </Link>
            </div>
          )}
        </div>

        <div>
          {enlarged && (
            <div>
              <p className="font-semibold relative left-4 top-10 mb-4">
                Recent
              </p>
              {tablocate != "" && (
                <div className="recentDiv mt-10 flex flex-wrap gap-2">
                  {(tablocate).map((data) => (
                    <div
                      className="h-10 w-50 ml-5 flex items-center gap-4"
                      onClick={() => navigate(data.payload.locate)}
                    >
                      <img src="../message_icon.png" alt="" className="h-5 w-5"/>
                      <p className="text-sm">{data.payload.name}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col items-center mt-90 gap-3">
          {!enlarged && (
            <button id="questionButton">
              <img
                src="../question_icon.png"
                alt=""
                id="questionImage"
                className="h-6 w-6"
              />
            </button>
          )}

          {enlarged && (
            <button id="questionButton" className="w-20 flex gap-2 flex-start">
              <img
                src="../question_icon.png"
                alt=""
                id="questionImage"
                className="h-6 w-6"
              />
              <p>Help</p>
            </button>
          )}

          {!enlarged && (
            <button id="sendButton">
              <img
                src="../send_icon.png"
                alt=""
                id="sendImage"
                className="h-6 w-6"
              />
            </button>
          )}

          {enlarged && (
            <button id="sendButton" className="w-20 flex gap-2 flex-start">
              <img
                src="../send_icon.png"
                alt=""
                id="sendImage"
                className="h-6 w-6"
              />
              <p>Activity</p>
            </button>
          )}

          {!enlarged && (
            <button id="settingButton">
              <img
                src="../setting_icon.png"
                alt=""
                id="settingImage"
                className="h-6 w-6"
              />
            </button>
          )}

          {enlarged && (
            <button id="settingButton" className="w-20 flex gap-2 flex-start">
              <img
                src="../setting_icon.png"
                alt=""
                id="settingImage"
                className="h-6 w-6"
              />
              <p>Settings</p>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

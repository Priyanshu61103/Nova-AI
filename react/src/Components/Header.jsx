import React, { useEffect, useState } from "react";
import User from "./User";
import { useDispatch, useSelector } from "react-redux";
import { toggleSideBar } from "../Redux/slice/slice4"

const Header = () => {
  const enlarged = useSelector((state) => state.enlarged.value);
  const dispatch = useDispatch();
  console.log(enlarged);
  const slide = () => {
     console.log("Header");
     dispatch(toggleSideBar());
  }
  return (
    <div>
      <div className="h-10 lg:h-20 w-100 lg:w-250 flex justify-between items-center fixed top-0 right-0 left-60 z-20" style={{backgroundColor:"#252422"}}>
        {!enlarged && <button className="flex justify-center items-center bg-gray-300 h-10 w-10 relative right-55 top-5 rounded-full block md:hidden" onClick={slide}><img src="../menu_icon.png" alt="" className="h-8 w-8"/></button>}
        <h1 className="text-white text-2xl font-semibold relative right-80 top-5 lg:right-0 lg:top-0">Nova</h1>
        <User />
      </div>
    </div>
  );
};

export default Header;

import React, { useState, useEffect } from "react";
import { GoogleGenAI } from "@google/genai";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import User from "./User";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom";
import Header from "./Header";
import { useSelector, useDispatch } from "react-redux";
import { update } from "../Redux/slice/slice";
import { setPrompt } from "../Redux/slice/slice2";
import { update2 } from "../Redux/slice/slice3";
const Answer = () => {
  const { id } = useParams();
  const prompt = useSelector((state) => state.prompt.value);
  const tab = useSelector((state) => state.tab.value);
  const dispatch = useDispatch();
  const [result, setResult] = useState("");
  const [loader, setLoader] = useState(true);
  const tablocate = useSelector((state) => state.tablocate.value);
  const navigate = useNavigate();
  const location = useLocation();
  const questionSetter = (e) => {
    dispatch(setPrompt(e.target.value));
  };

  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResult((prev) => prev + nextWord);
    }, 75 * index);
  };

  const pageAdder = () => {
    const obj = {};
    obj.name= id;
    obj.locate = location.pathname;
    dispatch(update2(obj));
    console.log(tablocate);
  };

  useEffect(() => {
    setTimeout(() => {
      setLoader(false);
    }, "12000");

    const ai = new GoogleGenAI({
      apiKey: "AIzaSyBoqrd0CC70byqV_1yS6a5RZ9PrcmB5Kqg",
    });
    const main = async () => {
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: id,
      });
      let response2 = response.text;
      let newResponseArray = response2.split("**");
      let newResponse = "";
      for (let i = 0; i < newResponseArray.length; i++) {
        if (i == 0 || i % 2 != 1) newResponse += newResponseArray[i];
        else {
          newResponse += "<b>" + newResponseArray[i] + "</b>";
        }
      }
      let newResponse2 = newResponse.split("*").join("</br>");
      console.log(response);
      setResult("");
      let newResponse3 = newResponse2.split(" ");
      for (let i = 0; i < newResponse3.length; i++) {
        let nextWord = newResponse3[i];
        delayPara(i, nextWord + " ");
      }
    };
    setLoader(true);
    main();
  }, [id]);

  return (
    <div>
      <div className="flex">
        <Sidebar />
        <Header />
      </div>
      <div className="flex items-center">
        <div className="relative lg:top-40 lg:left-90 top-30 left-10 z-10">
          <div className="lg:w-100 w-50 flex items-center gap-x-2">
            <User />
            <p className="text-white">{id}</p>
          </div>
          <div className="w-250 h-100 flex flex-start mt-7 gap-x-4">
            {loader && (
              <div>
                <div className="h-11 w-11 rounded-full border-4 border-white animate-ping z-0"></div>
                <img
                  src="../aisearch.png"
                  alt=""
                  className="searchicon h-8 w-8 z-10  relative bottom-9 left-2"
                />
              </div>
            )}

            {!loader && (
              <div>
                <img
                  src="../aisearch.png"
                  alt=""
                  className="searchicon h-11 w-11 z-10"
                />
              </div>
            )}
            {!loader && (
              <p
                className=" text-white resultDiv lg:w-150 w-60 mb-100"
                dangerouslySetInnerHTML={{ __html: result }}
              ></p>
            )}
          </div>
        </div>
        <div
          className="h-500 lg:w-250 w-100 z-20 fixed lg:top-120 lg:right-10 right-162 top-130"
          style={{ backgroundColor: "#252422" }}
        >
          <div className="w-80 lg:w-240 lg:h-15 h-10 p-5 flex border-4 border-white items-center rounded-full outline-0 ml-12 lg:m-0">
            <input
              type="text"
              placeholder="Enter a prompt here"
              className="lg:w-150 w-36 lg:h-15 h-5 ml-2 lg:m-0 outline-0 text-white"
              onChange={(e) => questionSetter(e)}
            />
            <button>
              <img
                src="gallery_icon.png"
                alt=""
                className="searchicon h-5 w-5 lg:ml-50 ml-5"
              />
            </button>
            <button>
              <img
                src="mic_icon.png"
                alt=""
                className="searchicon h-5 w-5 ml-5"
              />
            </button>
            <button>
              <Link to={`/${prompt.payload}`}>
                <img
                  src="send_icon.png"
                  alt=""
                  className="searchicon h-7 w-7 ml-4"
                  onClick={pageAdder}
                />
              </Link>
            </button>
          </div>

          <div className="w-70 lg:w-240 lg:text-sm text-xs text-white m-2 lg:ml-25 ml-15">
            <p>
              Nova may display inaccurate info, including about people so
              double-check its responses.Your privacy and Nova Apps
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Answer;

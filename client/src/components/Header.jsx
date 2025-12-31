import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Header = () => {
  const { userData } = useContext(AppContext);

  return (
    <div className="flex flex-col items-center mt-20 px-4 text-center text-gray-800">
      {/* Header Welcome */}
      <img
        src={assets.header_img}
        alt="Header Image"
        className="w-36 h-36 rounded-full mb-6"
      />
      <h1 className="flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2">
        Hey {userData?.name || "Developer"}
        <img
          src={assets.hand_wave}
          alt="Hand Wave"
          className="w-8 aspect-square"
        />
      </h1>

      {/* Header Text */}
      <h2 className="text-3xl sm:text-5xl font-semibold mb-4">
        Welcome to our app
      </h2>
      <p className="mb-8 max-w-md">Lets build something amazing together!</p>
      <button className="border border-gray-500 rounded-full px-8 p-2.5 hover:bg-gray-100 transition-all">
        Get Started
      </button>
    </div>
  );
};

export default Header;

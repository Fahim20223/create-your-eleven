import React from "react";

import navImg from "../../assets/logo.png";
import dollarImg from "../../assets/dollar1.png";
const Navbar = ({ availableBalance }) => {
  return (
    <div>
      <div class="navbar max-w-7xl mx-auto">
        <div class="flex-1">
          <a class=" text-xl">
            <img className="w-15 h-15" src={navImg} alt="" />
          </a>
        </div>
        <div class="flex items-center">
          <span className="mr-1">{availableBalance}</span>
          <span className="mr-1">Coin</span>
          <img src={dollarImg} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;

import React, { useState } from "react";
import userImg from "../../assets/user1.png";
import reportImg from "../../assets/report1.png";

const PlayerCard = ({
  player,
  setAvailableBalance,
  availableBalance,
  purchasedPlayers,
  setPurchasedPlayers,
}) => {
  const [isSelected, setSelected] = useState(false);
  const handleSelected = (playerData) => {
    const playersPrice = parseInt(
      playerData.price.split("USD").join("").split(",").join("")
    );
    if (availableBalance < playersPrice) {
      alert("Not enough coins");
      return;
    }
    setSelected(true);
    setAvailableBalance(availableBalance - playersPrice);
    setPurchasedPlayers([...purchasedPlayers, playerData]);
  };
  return (
    <div>
      <div class="card bg-base-100 w-96 shadow-sm p-4 h-[500px]">
        <figure>
          <img
            className="w-full h-[220px] object-cover"
            src={player.player_image}
            alt="Shoes"
          />
        </figure>
        <div class="card-body">
          <div className="flex gap-1 items-center">
            <img className="w-5 h-5" src={userImg} alt="" />
            <h2 class="card-title">{player.player_name}</h2>
          </div>
          <div className="flex justify-between">
            <div className="flex gap-1 items-center ">
              <img className="w-3 h-3" src={reportImg} alt="" />
              <p>{player.player_country}</p>
            </div>
            <button className="btn">{player.player_role}</button>
          </div>
          <hr className="text-gray-300" />
          <div className="flex justify-between items-center">
            <h1 className="font-bold ">Rating</h1>
            <span>{player.rating}⭐</span>
          </div>
          <div className="flex gap-22 mt-2">
            <p className="font-bold ">{player.batting_style}</p>
            <p className="text-gray-400">{player.bowling_style}</p>
          </div>
          <div className="flex justify-between items-center mt-2">
            <p className="font-bold ">Price :$ {player.price}</p>
            <button
              disabled={isSelected}
              onClick={() => {
                handleSelected(player);
              }}
              className="btn"
            >
              {isSelected === true ? "Selected" : "Choose Players"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;

import React from "react";

const SelectedCard = ({ player }) => {
  console.log(player);
  return (
    <div className="border-1 border-gray-300 flex p-3 justify-between items-center mt-5">
      <div className="flex gap-3 items-center">
        <img
          className="h-10 w-10 bg-cover rounded-xl"
          src={player.player_image}
          alt=""
        />
        <div>
          <h1>{player.player_name}</h1>
          <p className="text-xs">{player.player_role}</p>
        </div>
      </div>
      <div>
        <img src="https://i.ibb.co.com/mCwQZCSG/Frame.png" alt="" />
      </div>
    </div>
  );
};

export default SelectedCard;

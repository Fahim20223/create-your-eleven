import "./App.css";

import AvailablePlayers from "./Components/AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "./Components/SelectedPlayers/SelectedPlayers";
import Navbar from "./Components/Navbar/Navbar";
import { Suspense, useState } from "react";

const fetchPlayers = fetch("./Players.json").then((res) => res.json());

function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(600000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);
  // console.log(purchasedPlayers);
  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>
      <div className=" max-w-7xl mx-auto flex justify-between items-center ">
        <h1 className="font-bold text-2xl">
          {toggle === true
            ? "Available Players"
            : `Selected Players ${purchasedPlayers.length}/6`}
        </h1>
        <div className="font-bold">
          <button
            onClick={() => setToggle(true)}
            className={`btn py-3 px-5  border-gray-400 rounded-l-2xl border-r-0 border-none ${
              toggle === true ? "bg-lime-400" : ""
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`border-none btn py-3 px-4 border-1 border-gray-400 rounded-r-2xl border-l-0 ${
              toggle === false ? "bg-lime-400" : ""
            }`}
          >
            Selected <span>({purchasedPlayers.length})</span>
          </button>
        </div>
      </div>

      {toggle === true ? (
        <Suspense
          fallback={<span class="loading loading-spinner loading-xl"></span>}
        >
          <AvailablePlayers
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers}
            availableBalance={availableBalance}
            setAvailableBalance={setAvailableBalance}
            fetchPlayers={fetchPlayers}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers purchasedPlayers={purchasedPlayers}></SelectedPlayers>
      )}
    </>
  );
}

export default App;

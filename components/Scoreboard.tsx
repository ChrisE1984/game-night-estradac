"use client";

import { useEffect, useState } from "react";

const Scoreboard = () => {
  console.log("Scoreboard rendering");

  let playerOne = 0;
  let playerTwo = 0;

  const [statePlayerOne, setStatePlayerOne] = useState(0);
  const [statePlayerTwo, setStatePlayerTwo] = useState(0);

  const handleClickOne = () => {
    playerOne++;
    setStatePlayerOne(statePlayerOne + 1);
    console.log(
      "Player One count is now",
      playerOne,
      "and state count is",
      statePlayerOne,
    );
  };

  const handleClickTwo = () => {
    playerTwo++;
    setStatePlayerTwo(statePlayerTwo + 1);
    console.log(
      "Player Two count is now",
      playerTwo,
      "and state count is",
      statePlayerTwo,
    );
  };

  const resetScore = () => {
    setStatePlayerOne(0);
    setStatePlayerTwo(0);
    console.log("Scores reset to 0");
  };

  useEffect(() => {
    console.log("player one scored");
  }, [statePlayerOne]);

  useEffect(() => {
    console.log("player two scored");
  }, [statePlayerTwo]);

  useEffect(() => {
    console.log("scoreboard mounted");
  }, []);

  return (
    <div>
      <h2 className="text-4xl font-bold flex justify-center pt-10">
        Scoreboard:
      </h2>
      <div className="flex justify-between">
      <p className="font-bold text-2xl text-amber-300">
        Player One: {statePlayerOne}
      </p>
      <p className="font-bold text-2xl text-green-300">
        Player Two: {statePlayerTwo}
      </p>
      </div>
      <div className="flex justify-between">
      <button
        className="border rounded-2xl bg-amber-300 font-bold text-2xl m-2 p-4 text-gray-900"
        onClick={handleClickOne}
      >
        Add a Point
      </button>
      
      <button
        className="border rounded-2xl bg-green-300 font-bold text-2xl m-2 p-4 text-gray-900"
        onClick={handleClickTwo} 
      >
        Add a Point
      </button>
      </div>
      <div className="flex justify-center">
      <button
        className="border rounded-2xl bg-red-700 font-bold text-2xl m-2 p-4 flex justify-center"
        onClick={resetScore}
      >
        Reset Score
      </button>
      </div>
    </div>
  );
};

export default Scoreboard;

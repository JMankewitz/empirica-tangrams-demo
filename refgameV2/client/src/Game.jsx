import { Chat, useGame, useRound, usePlayer } from "@empirica/core/player/classic/react";
import { Loading } from "@empirica/core/player/react";

import React from "react";
import { Profile } from "./Profile";
import { Task } from "./Task";

// const roundSound = new Audio("experiment/round-sound.mp3");
// const gameSound = new Audio("experiment/bell.mp3");

export function Game() {
  const game = useGame();
  const round = useRound();
  const player = usePlayer();

  // Show loading state during reconnection when data is not available
  if (!game || !player) {
    return <Loading />;
  }

  // Make some noise
  // if (game.get("justStarted")) {
  //   gameSound.play();
  //   game.set("justStarted", false);
  // } else {
  //   roundSound.play();
  // }

  return (
    <div className="h-full w-full flex">
      <div className="h-full w-full flex flex-col">
        <Profile />
        <div className="h-full flex items-center justify-center">
          <Task />
        </div>
      </div>

      <div className="h-full w-128 border-l flex justify-center items-center">
        <Chat scope={round} player={player} attribute="chat" />
      </div>
    </div>
  );
}

import React from "react";
export function Avatar({ player }) {
  return (
    <img
      className="h-full w-full rounded-md shadow bg-white p-1"
      src={player.get("avatar") || `https://api.dicebear.com/8.x/rings/svg?seed=${player.get("name")}`}
      alt={player.get("avatarName") || "Avatar"}
    />
  );
}

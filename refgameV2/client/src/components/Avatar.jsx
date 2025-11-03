import React from "react";
export function Avatar({ player }) {
  const [imgError, setImgError] = React.useState(false);
  const displayName = player.get("avatarName") || player.get("name") || "Player";
  const initials = (displayName || "P")
    .split(" ")
    .map((s) => s.trim().charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const color = player.get("nameColor") || "#888888";
  const bg = "#FFFFFF";

  const svg = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='128' height='128'>
      <rect width='100%' height='100%' rx='12' ry='12' fill='${bg}' />
      <circle cx='64' cy='64' r='56' fill='${color}' fill-opacity='0.18' />
      <text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif' font-size='44' font-weight='700' fill='${color}'>${initials}</text>
    </svg>`
  );

  const fallbackSrc = `data:image/svg+xml;utf8,${svg}`;
  const remoteSrc = player.get("avatar") || `https://api.dicebear.com/8.x/rings/svg?seed=${player.get("name")}`;

  return (
    <img
      className="h-full w-full rounded-md shadow bg-white p-1"
      src={imgError ? fallbackSrc : remoteSrc}
      alt={displayName}
      onError={() => setImgError(true)}
    />
  );
}

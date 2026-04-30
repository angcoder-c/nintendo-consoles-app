import { Link } from "react-router";
import React from "react";

const CONSOLE_LOGOS: Record<string, string> = {
  "nintendo-switch": "ns-icon.png",
  "nintendo-64": "n64-icon.png",
  gamecube: "gamecube-icon.png",
  snes: "snes-icon.png",
  nes: "nes-icon.png",
  "game-boy-advance": "gba-icon.png",
  "game-boy-color": "gbc-icon.png",
  "game-boy": "gb-icon.png",
  wii: "wii-icon.png",
};

export default function ConsoleCard({
  name,
  slug,
}: {
  name: string;
  slug: string;
}) {
  const logoFile = CONSOLE_LOGOS[slug];

  return (
    <Link
      to={`/items/${slug}`}
      className="block rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700"
    >
      <div className="flex flex-col items-center justify-center p-6 min-h-48 gap-4">
        {logoFile ? (
          <img
            src={`/${logoFile}`}
            alt={name}
            className="w-20 h-20 object-contain drop-shadow-lg"
          />
        ) : (
          <div className="w-20 h-20 flex items-center justify-center bg-gray-700 rounded-lg">
            {name.split(" ").map((s) => s[0]).slice(0, 2).join("")}
          </div>
        )}
        <div className="text-center">
          <div className="font-bold text-white text-lg">{name}</div>
          <div className="text-sm text-gray-400 mt-1">Ver juegos</div>
        </div>
      </div>
    </Link>
  );
}

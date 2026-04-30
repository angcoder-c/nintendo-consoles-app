import { useState } from "react";
import { Link } from "react-router";

interface GameCardProps {
  game: any;
}

const CONSOLE_COLORS: Record<string, { bg: string; accent: string }> = {
  "nes": { bg: "#3d3d3d", accent: "#e52521" },
  "snes": { bg: "#8b8b8b", accent: "#2f2f9e" },
  "nintendo-64": { bg: "#2d2d2d", accent: "#008000" },
  "gamecube": { bg: "#4a4a6a", accent: "#5533ff" },
  "wii": { bg: "#555555", accent: "#ffffff" },
  "game-boy": { bg: "#8b8b7e", accent: "#000000" },
  "game-boy-color": { bg: "#b0b0b0", accent: "#cc00ff" },
  "game-boy-advance": { bg: "#9c9c8e", accent: "#ff6600" },
};

function getConsoleColors(platforms?: any[]): { bg: string; accent: string } {
  if (!platforms || platforms.length === 0) {
    return { bg: "#4a4a4a", accent: "#0066cc" };
  }
  const slug = platforms[0]?.platform?.slug || "";
  return CONSOLE_COLORS[slug] || { bg: "#4a4a4a", accent: "#0066cc" };
}

export default function GameCard({ game }: GameCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const colors = getConsoleColors(game.platforms);
  const rating = game.rating ? game.rating.toFixed(1) : "—";

  return (
    <Link
      to={`/items/${game.id}`}
      className="block transition-all duration-300 ease-out hover:cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? "scale(1.12) translateY(-12px)" : "scale(1) translateY(0)",
      }}
    >
      <div
        className="relative w-56 h-64 rounded-lg transition-shadow duration-300"
        style={{
          background: `linear-gradient(135deg, ${colors.bg} 0%, ${colors.bg}dd 100%)`,
          boxShadow: isHovered
            ? `0 35px 60px -15px rgba(0, 0, 0, 0.6), 0 0 40px ${colors.accent}60`
            : "0 12px 24px -8px rgba(0, 0, 0, 0.4)",
        }}
      >
        {/* Top indent */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-3 rounded-b-lg"
          style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
        />

        {/* Main label area */}
        <div className="absolute top-8 left-4 right-4 h-42 rounded-sm overflow-hidden bg-black/30">
          {/* Game cover */}
          {game.background_image ? (
            <img
              src={game.background_image}
              alt={game.name}
              className="w-full h-24 object-cover transition-all duration-300"
              style={{
                filter: isHovered ? "contrast(1.3) saturate(1.3) brightness(1.08)" : "contrast(1.2) saturate(1.2) brightness(1)",
              }}
            />
          ) : (
            <div className="w-full h-24 bg-gray-600 flex items-center justify-center">
              <span className="text-[7px] text-white/60">No image</span>
            </div>
          )}

          {/* Title */}
          <div className="p-2 text-center">
            <div
              className="leading-snug text-white uppercase font-black truncate"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.7)" }}
            >
              {game.name}
            </div>
            <div className="mt-1.5 text-md text-yellow-300 font-semibold">
              ★ {rating}
            </div>
          </div>
        </div>

        {/* Bottom grip ridges */}
        <div className="absolute bottom-3 left-3 right-3 h-5 flex gap-0.5">
          {[...Array(14)].map((_, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
            />
          ))}
        </div>

        {/* Side curves */}
        <div
          className="absolute top-10 left-0 w-1.5 h-40 rounded-r-full"
          style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
        />
        <div
          className="absolute top-10 right-0 w-1.5 h-40 rounded-l-full"
          style={{ backgroundColor: "rgba(0,0,0,0.2)" }}
        />

        {/* Gloss overlay effect */}
        <div
          className="absolute inset-0 rounded-lg pointer-events-none transition-opacity duration-300"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%)",
            opacity: isHovered ? 1 : 0.4,
          }}
        />

        {/* Accent border glow */}
        <div
          className="absolute inset-0 rounded-lg pointer-events-none transition-opacity duration-300"
          style={{
            boxShadow: `inset 0 0 24px ${colors.accent}30`,
            opacity: isHovered ? 1 : 0,
          }}
        />
      </div>
    </Link>
  );
}

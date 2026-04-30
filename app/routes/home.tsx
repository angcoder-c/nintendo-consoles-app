import type { Route } from "./+types/home";
import { useEffect } from "react";
import Banner from "../components/Banner";
import ConsoleCard from "../components/ConsoleCard";
import GameCard from "~/components/GameCard";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import { GamesProvider, useGames, PLATFORMS } from "../stores/games";

export function meta({}: Route.MetaArgs) {
    return [
      { title: "Nintendo Games" },
      { name: "description", content: "Browse Nintendo games by console" },
    ];
}

function HomeContent() {
    const { state, fetchGames } = useGames();

    useEffect(() => {
      fetchGames({ platform: "nintendo-switch" });
    }, []);

    return (
      <main className="pt-16 p-4 container mx-auto">
        <Banner games={state.games.slice(0, 5)} />
        
        <h1 className="text-2xl font-bold mb-4">Consolas</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
            {[
              { name: "Nintendo Switch", slug: "nintendo-switch" },
              { name: "Nintendo 64", slug: "nintendo-64" },
              { name: "GameCube", slug: "gamecube" },
              { name: "SNES", slug: "snes" },
              { name: "NES", slug: "nes" },
              { name: "Game Boy Advance", slug: "game-boy-advance" },
              { name: "Game Boy Color", slug: "game-boy-color" },
              { name: "Game Boy", slug: "game-boy" },
              { name: "Wii", slug: "wii" },
            ].map((c) => (
              <ConsoleCard key={c.slug} name={c.name} slug={c.slug} />
            ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <SearchBar />
            <Filters />
        </div>

        <h2 className="text-3xl font-bold mb-6">
          Juegos
        </h2>

        {
          state.loading && 
          <div className="text-center py-8">
            Loading…
          </div>
        }

        {
          state.error && 
          <div className="text-red-600 text-center py-8">
            {state.error}
          </div>
        }

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
          {
            state.games.slice(0, 12).map((g) => (
              <GameCard key={g.id} game={g} />
            ))
          }
        </div>
      </main>
  );
}

export default function Home() {
  return (
    <GamesProvider>
      <HomeContent />
    </GamesProvider>
  );
}

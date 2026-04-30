import React from "react";
import { useGames } from "../stores/games";

export default function SearchBar() {
  const { state, dispatch, fetchGames } = useGames();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchGames({ search: state.query, platform: state.platform ?? undefined });
  };

  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <input
        value={state.query}
        onChange={(e) => dispatch({ type: "setQuery", payload: e.target.value })}
        placeholder="Buscar juegos..."
        className="flex-1 rounded-md border px-3 py-2"
      />
      <button className="bg-blue-600 text-white px-4 rounded-md">Buscar</button>
    </form>
  );
}

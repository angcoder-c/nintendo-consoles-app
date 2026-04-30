import React from "react";
import { ChevronDown } from "lucide-react";
import { PLATFORMS, useGames } from "../stores/games";

export default function Filters() {
  const { state, dispatch, fetchGames } = useGames();

  const onChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value || null;

    dispatch({ type: "setPlatform", payload: val });
    fetchGames({
      platform: val ?? undefined,
      search: state.query,
    });
  };

  return (
    <div className="relative w-72">
      <select
        value={state.platform ?? ""}
        onChange={onChange}
        className="w-full appearance-none rounded-xl border border-zinc-700
          bg-zinc-900 px-4 py-3 pr-12 text-white text-sm
          font-medium shadow-lg outline-none transition-all
          duration-200 hover:border-zinc-500 focus:border-blue-500
          focus:ring-2 focus:ring-blue-500/30 cursor-pointer"
      >
        <option value="">Todas las plataformas</option>

        {Object.keys(PLATFORMS).map((slug) => (
          <option
            key={slug}
            value={slug}
            className="bg-zinc-900 text-white"
          >
            {slug.replace(/-/g, " ")}
          </option>
        ))}
      </select>

      <ChevronDown
        size={18}
        className="
          pointer-events-none absolute
          right-4 top-1/2 -translate-y-1/2 text-zinc-400
        "
      />
    </div>
  );
}
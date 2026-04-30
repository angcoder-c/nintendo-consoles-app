import React from "react";
import type { ReactNode } from "react";
import { useReducer, createContext, useContext } from "react";

type Game = {
  id: number | string;
  name: string;
  background_image?: string;
  rating?: number;
  [k: string]: any;
};

type State = {
  games: Game[];
  loading: boolean;
  error: string | null;
  query: string;
  platform: string | null;
};

type Action =
  | { type: "loading" }
  | { type: "error"; payload: string }
  | { type: "setGames"; payload: Game[] }
  | { type: "setQuery"; payload: string }
  | { type: "setPlatform"; payload: string | null };

const initialState: State = {
  games: [],
  loading: false,
  error: null,
  query: "",
  platform: null,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "loading":
      return { ...state, loading: true, error: null };
    case "error":
      return { ...state, loading: false, error: action.payload };
    case "setGames":
      return { ...state, loading: false, games: action.payload, error: null };
    case "setQuery":
      return { ...state, query: action.payload };
    case "setPlatform":
      return { ...state, platform: action.payload };
    default:
      return state;
  }
}



const GamesContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
  fetchGames: (opts?: { 
    platform?: string | null; 
    search?: string 
}) => Promise<void>;
  fetchGameById: (id: string | number) => Promise<Game | null>;
}>({
  state: initialState,
  dispatch: () => null,
  fetchGames: async () => {},
  fetchGameById: async () => null,
});

const PLATFORMS: Record<string, { id: number; slug: string }> = {
  "nintendo-switch": { 
    id: 7, 
    slug: "nintendo-switch" 
  },
  "nintendo-64": { 
    id: 83, 
    slug: "nintendo-64" 
  },
  gamecube: { 
    id: 105, 
    slug: "gamecube" 
  },
  snes: { 
    id: 79, 
    slug: "snes" 
  },
  nes: { 
    id: 49, 
    slug: "nes" 
  },
  "game-boy-advance": { 
    id: 24, 
    slug: "game-boy-advance" 
  },
  "game-boy-color": { 
    id: 43, 
    slug: "game-boy-color" 
  },
  "game-boy": { 
    id: 26, 
    slug: "game-boy" 
  },
  wii: { 
    id: 11, 
    slug: "wii" 
  },
};

function getApiKey() {
    return import.meta.env.VITE_API_KEY || "";
}

export function GamesProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(reducer, initialState);
    
    async function fetchGames(opts?: { 
        platform?: string | null; 
        search?: string 
    }) {
        dispatch({ type: "loading" });
        try {
            const key = getApiKey();
            const qs: Record<string, string> = { key };
            
            if (opts?.platform) {
                const p = PLATFORMS[opts.platform];
                if (p) qs.platforms = String(p.id);
            }
            if (opts?.search) qs.search = opts.search;
            const query = new URLSearchParams(qs).toString();
            const res = await fetch(`https://rawg.io/api/games?${query}`);
            const json = await res.json();
            const games: Game[] = json.results || json.result || [];
            dispatch({ type: "setGames", payload: games });
        } catch (err: any) {
            dispatch({ type: "error", payload: String(err?.message || err) });
        }
  }

  async function fetchGameById(id: string | number) {
    dispatch({ type: "loading" });
    try {
        const key = getApiKey();
        const res = await fetch(`https://rawg.io/api/games/${id}?key=${key}`);
        const json = await res.json();
        dispatch({ type: "loading" });
        return json;
    } catch (err: any) {
        dispatch({ type: "error", payload: String(err?.message || err) });
        return null;
    }
  }

  return (
    <GamesContext.Provider value={{ state, dispatch, fetchGames, fetchGameById }}>
      {children}
    </GamesContext.Provider>
  );
}

export function useGames() {
  return useContext(GamesContext);
}

export { PLATFORMS };

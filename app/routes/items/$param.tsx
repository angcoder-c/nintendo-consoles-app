import React from "react";
import { useParams, useNavigate } from "react-router";
import { useEffect } from "react";
import { GamesProvider, useGames, PLATFORMS } from "../../stores/games";
import GameCard from "../../components/GameCard";

function ItemContent() {
  const { param } = useParams();
  const navigate = useNavigate();
  const { state, fetchGames, fetchGameById } = useGames();
  const [detail, setDetail] = React.useState<any | null>(null);
  const [notFound, setNotFound] = React.useState(false);

  useEffect(() => {
    if (!param) return;
    
    // Check if param is a platform first
    if (PLATFORMS[param as string]) {
      setNotFound(false);
      fetchGames({ platform: param });
      return;
    }

    // Otherwise treat as game id and fetch details
    (async () => {
      const d = await fetchGameById(param);
      if (d === null || (d && !d.name)) {
        setNotFound(true);
      } else {
        setDetail(d);
        setNotFound(false);
      }
    })();
  }, [param]);

  if (!param) return null;

  if (PLATFORMS[param as string]) {
    return (
      <main className="pt-16 p-4 container mx-auto">
        <button
          onClick={() => navigate("/")}
          className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2"
        >
          ← Volver
        </button>
        <h1 className="text-3xl font-bold mb-6">Plataforma: {param}</h1>
        {state.loading && <div className="text-center py-8">Loading…</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
          {state.games.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      </main>
    );
  }

  if (detail) {
    const releaseYear = detail.released ? new Date(detail.released).getFullYear() : "N/A";
    const platforms = detail.platforms?.map((p: any) => p.platform.name) || [];

    return (
      <main className="pt-16 p-4 container mx-auto">
        <button
          onClick={() => navigate("/")}
          className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2"
        >
          ← Volver
        </button>
        <h1 className="text-4xl font-bold mb-2">{detail.name}</h1>
        <div className="flex flex-wrap gap-4 items-center mb-6 text-sm">
          <span className="px-3 py-1 bg-blue-600 text-white rounded-full font-semibold">
            {releaseYear}
          </span>
          <span className="text-yellow-400 font-semibold">★ {detail.rating}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            {detail.background_image && (
              <img src={detail.background_image} alt={detail.name} className="w-full rounded-lg shadow-lg" />
            )}
          </div>
          <div className="md:col-span-2 space-y-6">
            {detail.description && (
              <div className="prose prose-invert max-w-none text-sm leading-relaxed">
                <div dangerouslySetInnerHTML={{ __html: detail.description }} />
              </div>
            )}

            {platforms.length > 0 && (
              <div>
                <h3 className="text-lg font-bold mb-3">Plataformas</h3>
                <div className="flex flex-wrap gap-2">
                  {platforms.map((platform: string) => (
                    <span
                      key={platform}
                      className="px-3 py-1 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700 transition"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    );
  }

  if (notFound) {
    return (
      <main className="pt-16 p-4 container mx-auto">
        <button
          onClick={() => navigate("/")}
          className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2"
        >
          ← Volver
        </button>
        <div className="text-center py-20">
          <h1 className="text-6xl font-bold text-red-600 mb-4">404</h1>
          <h2 className="text-3xl font-bold mb-2">Juego no encontrado</h2>
          <p className="text-gray-400 mb-8">El juego que buscas no existe o no está disponible.</p>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Ir al inicio
          </button>
        </div>
      </main>
    );
  }

  return <div className="pt-16 p-4 text-center">Loading…</div>;
}

export default function ItemRoute() {
  return (
    <GamesProvider>
      <ItemContent />
    </GamesProvider>
  );
}

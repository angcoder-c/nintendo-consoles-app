import React, { useState, useEffect } from "react";
import { Link } from "react-router";

interface BannerItem {
  id: string | number;
  name: string;
  background_image?: string;
  rating: number;
}

export default function Banner({ games }: { games: BannerItem[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay || games.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % games.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [autoPlay, games.length]);

  if (games.length === 0) {
    return (
      <div className="relative w-full mb-12 overflow-hidden rounded-2xl">
        <div className="h-96 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 animate-pulse flex items-center justify-center">
          <p className="text-gray-400 text-lg">Cargando banner...</p>
        </div>
      </div>
    );
  }

  const current = games[currentIndex];

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setAutoPlay(false);
    setTimeout(() => setAutoPlay(true), 5000);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % games.length);
    setAutoPlay(false);
    setTimeout(() => setAutoPlay(true), 5000);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + games.length) % games.length);
    setAutoPlay(false);
    setTimeout(() => setAutoPlay(true), 5000);
  };

  return (
    <div className="relative w-full mb-12 overflow-hidden rounded-2xl">
      {/* Banner principal */}
      <div className="relative h-96 bg-gray-900">
        {/* Imagen de fondo */}
        {current.background_image && (
          <img
            src={current.background_image}
            alt={current.name}
            className="w-full h-full object-cover absolute inset-0"
            style={{
              filter: "brightness(0.6) contrast(1.1)",
            }}
          />
        )}

        {/* Overlay gradiente */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-60" />

        {/* Contenido */}
        <div className="relative h-full flex items-center justify-between px-8 md:px-16">
          <div className="max-w-xl z-10">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-4 drop-shadow-lg">
              {current.name}
            </h2>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl text-yellow-400 font-bold">★ {current.rating}</span>
            </div>
            <Link
              to={`/items/${current.id}`}
              className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg font-bold text-lg hover:bg-blue-700 transition transform hover:scale-105 shadow-lg"
            >
              Ver Detalles
            </Link>
          </div>

          {/* Decoración de consola */}
          <div className="hidden lg:block">
            <div
              className="w-64 h-64 rounded-3xl shadow-2xl border-4 border-gray-700 transform rotate-12 hover:rotate-0 transition"
              style={{
                backgroundImage: `url(${current.background_image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/30 rounded-3xl" />
            </div>
          </div>
        </div>

        {/* Botones de navegación */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition backdrop-blur"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition backdrop-blur"
        >
          ›
        </button>
      </div>

      {/* Indicadores (dots) */}
      <div className="flex justify-center items-center gap-2 py-4 bg-gray-900 rounded-b-2xl">
        {games.slice(0, 5).map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? "bg-blue-600 w-8 h-3"
                : "bg-gray-600 w-3 h-3 hover:bg-gray-500"
            }`}
          />
        ))}
        {games.length > 5 && (
          <span className="text-gray-400 text-sm ml-2">+{games.length - 5}</span>
        )}
      </div>
    </div>
  );
}

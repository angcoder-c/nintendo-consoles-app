import React from "react";
import { useNavigate } from "react-router";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="pt-16 p-4 container mx-auto h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-red-600 mb-4">404</h1>
        <h2 className="text-4xl font-bold mb-4">Página no encontrada</h2>
        <p className="text-gray-400 text-lg mb-8">La ruta solicitada no existe. Vuelve al inicio para continuar explorando juegos de Nintendo.</p>
        <button
          onClick={() => navigate("/")}
          className="px-8 py-4 bg-blue-600 text-white rounded-lg font-bold text-lg hover:bg-blue-700 transition transform hover:scale-105"
        >
          ← Ir al inicio
        </button>
      </div>
    </main>
  );
}

# Nintendo Games App

![React Router](https://img.shields.io/badge/Framework-React%20Router-14532d?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.4-0ea5e9?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/UI-Tailwind%20CSS-0891b2?style=for-the-badge)
![RAWG API](https://img.shields.io/badge/API-RAWG%20Games-7c2d12?style=for-the-badge)
![Vite](https://img.shields.io/badge/Build-Vite-334155?style=for-the-badge)
![Context API](https://img.shields.io/badge/State-Context%20API-1f2937?style=for-the-badge)

Una app de exploración de juegos Nintendo, con  filtrado por plataforma y búsqueda en tiempo real.

![run.gif](https://github.com/angcoder-c/nintendo-consoles-app/blob/main/demo/run.gif)

[Video demo](https://youtu.be/97YptZtyMLo)

## Stack

| Capa | Tecnología | Propósito |
|---|---|---|
| Frontend | React 19 + React Router 7 | Routing y componentes |
| Styling | Tailwind CSS 4 | Estilos rápidos y responsive |
| State | Context API + useReducer | Estado global sin dependencias |
| API | RAWG.io | Base de datos de juegos |
| Build | Vite | Dev server y bundling |
| Deployment | Docker | Containerización |

## Quick Start

### Opción 1: Con Docker (Recomendado)

```bash
docker compose up --build -d
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### Opción 2: Local sin Docker

```bash
# 1. Instalar dependencias
npm install

# 2. Crear archivo .env con tu API key
echo "VITE_API_KEY=tu_api_key_aqui" > .env

# 3. Iniciar dev server
npm run dev
```

## Variables de Entorno

```env
# Requerido: API key de RAWG.io (gratuito en https://rawg.io/api)
VITE_API_KEY=
```

## Rutas

| Ruta | Descripción |
|---|---|
| `/` | Home con 9 consolas, banner y juegos |
| `/items/:slug` | Catálogo de juegos de una plataforma |
| `/items/:id` | Detalle completo de un juego |
| `*` | Página 404 |

## Características Principales


### 🎪 Plataformas
- Logos de consolas desde `/public`
- Grid responsive (1, 2, 3 o 4 columnas)
- Efectos hover con escala y sombra

### 🔍 Búsqueda y Filtros
- Búsqueda en tiempo real
- Filtro por plataforma
- Resultados limitados a 12 por página

### 📄 Detalle de Juego
- Año de lanzamiento
- Rating destacado
- Descripción HTML
- Plataformas donde se lanzó
- Botón volver al inicio

## Scripts

```bash
# Development
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Lint (si está configurado)
npm run lint
```


## Estado Global

El store global usa **Context API + useReducer** con las siguientes acciones:

```typescript
type State = {
  games: Game[]           // Array de juegos
  loading: boolean        // Estado de carga
  error: string | null    // Mensajes de error
  query: string          // Búsqueda actual
  platform: string | null // Plataforma seleccionada
}
```

## Deployment

### Docker
```bash
docker compose up -d --build
```

### Vercel / Netlify
```bash
npm run build
```


## API Integration

La app consume **RAWG.io API** (gratuito):

```
GET https://rawg.io/api/games?platforms=7&key=API_KEY
GET https://rawg.io/api/games/{id}?key=API_KEY
```

Documentación: https://rawg.io/api

## Troubleshooting

### "API Key inválida"
Asegúrate de que `VITE_API_KEY` esté en `.env` y sea válida en https://rawg.io/api

### "Juegos no cargan"
- Verifica la conexión a internet
- Revisa la API key en el tab Network
- Intenta recargar la página

### Puerto 5173 en uso
```bash
npm run dev -- --port 3000
```

## Licencia

MIT 

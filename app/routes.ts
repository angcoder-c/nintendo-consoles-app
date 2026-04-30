import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    
    route("items/:param", "routes/items/$param.tsx"),
    route("*", "routes/not-found.tsx"), 
] satisfies RouteConfig;
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// El sitio es exclusivamente modo oscuro — fuerza data-bs-theme="dark" en cada
// cambio de ruta para que ninguna lógica externa (OS preference, localStorage
// de sesiones anteriores) pueda aplicar el tema claro.
export default function ThemeRouteSync() {
    const pathname = useLocation().pathname;

    useEffect(() => {
        document.documentElement.setAttribute("data-bs-theme", "dark");
    }, [pathname]);

    return null;
}

import { useEffect, useRef, useState } from "react";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export default function PwaInstallBanner() {
    const [canInstall, setCanInstall] = useState(false);
    const [installed, setInstalled] = useState(false);
    const [platform, setPlatform] = useState<"ios" | "android" | "other">("other");
    const promptRef = useRef<Event & { prompt: () => void; userChoice: Promise<{ outcome: string }> } | null>(null);

    useEffect(() => {
        const ua = navigator.userAgent;
        if (/iphone|ipad|ipod/i.test(ua)) setPlatform("ios");
        else if (/android/i.test(ua)) setPlatform("android");

        const onPrompt = (e: Event) => {
            e.preventDefault();
            promptRef.current = e as typeof promptRef.current;
            setCanInstall(true);
        };
        const onInstalled = () => setInstalled(true);

        window.addEventListener("beforeinstallprompt", onPrompt);
        window.addEventListener("appinstalled", onInstalled);
        return () => {
            window.removeEventListener("beforeinstallprompt", onPrompt);
            window.removeEventListener("appinstalled", onInstalled);
        };
    }, []);

    if (installed) return null;

    // iOS: already running as standalone PWA
    if (platform === "ios" && (window.navigator as unknown as { standalone?: boolean }).standalone) return null;

    // iOS Safari: show manual share instructions
    if (platform === "ios") {
        return (
            <p style={{ fontSize: 12, marginTop: 16, opacity: 0.6, lineHeight: 1.5 }}>
                En iPhone: toca <strong>Compartir</strong> y luego <strong>"Agregar a inicio"</strong> para guardar en tu pantalla.
            </p>
        );
    }

    // Android / Chrome: show install button when browser offers prompt
    if (canInstall) {
        return (
            <button
                className="at-btn text-white rounded-0 mt-20"
                onClick={async () => {
                    if (!promptRef.current) return;
                    promptRef.current.prompt();
                    const { outcome } = await promptRef.current.userChoice;
                    if (outcome === "accepted") setInstalled(true);
                    setCanInstall(false);
                }}
            >
                <span>Instalar en tu celular</span>
                <i>{ARROW_SVG}{ARROW_SVG}</i>
            </button>
        );
    }

    return null;
}

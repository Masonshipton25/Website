import { createContext, useContext, useState } from "react";

const MotionContext = createContext({ paused: false, togglePaused: () => {} });
const KEY = "animationsPaused";

function getInitialPaused() {
    try {
        const saved = localStorage.getItem(KEY);
        if (saved !== null) return saved === "true";
    } catch {}
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function MotionProvider({ children }) {
    const [paused, setPaused] = useState(getInitialPaused);

    const togglePaused = () => {
        const next = !paused;
        setPaused(next);
        try { localStorage.setItem(KEY, String(next)); } catch {}
    };

    return (
        <MotionContext.Provider value={{ paused, togglePaused }}>
        {children}
        </MotionContext.Provider>
    );
}

export const useMotion = () => useContext(MotionContext);
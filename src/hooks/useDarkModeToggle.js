import { useEffect, useState } from "react";
import { STORAGE_KEY, STORAGE_ENABLED_VALUE, DARK_MODE_CLASS, TOGGLE_ICONS, SKILLS_SCROLL_BACKGROUND } from "../constants/darkModeToggleConstants.js";

export function useDarkModeToggle() {
    const [isDarkMode, setIsDarkMode] = useState(
        () => localStorage.getItem(STORAGE_KEY) === STORAGE_ENABLED_VALUE
    );

    useEffect(() => {
        document.body.classList.toggle(DARK_MODE_CLASS, isDarkMode);

        if (isDarkMode) {
        localStorage.setItem(STORAGE_KEY, STORAGE_ENABLED_VALUE);
        } else {
        localStorage.removeItem(STORAGE_KEY);
        }
    }, [isDarkMode]);

    const theme = isDarkMode ? "dark" : "light";

    return {
        isDarkMode,
        toggleDarkMode: () => setIsDarkMode((previous) => !previous),
        toggleIcon: TOGGLE_ICONS[theme],
        skillsBackground: SKILLS_SCROLL_BACKGROUND[theme],
    };
}
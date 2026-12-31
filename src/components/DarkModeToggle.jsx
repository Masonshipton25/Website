import { useDarkModeToggle } from "../hooks/useDarkModeToggle.js";

function DarkModeToggle() {
    const { toggleDarkMode, toggleIcon } = useDarkModeToggle();

    return (
        <button type="button" className="header-toggle" onClick={toggleDarkMode}>
            <img src={toggleIcon} alt="Toggle dark mode" />
        </button>
    );
}

export default DarkModeToggle;
import { useTypingEffect } from "../hooks/useTypingEffect.js";

function Header() {
    const text = useTypingEffect();

    return (
        <header>
            <p className="site-name">Mason Shipton</p>
            <p>
                {text || "\u00A0"}
            </p>
        </header>
    );
}

export default Header;
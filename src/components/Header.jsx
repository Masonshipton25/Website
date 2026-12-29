import { useTypingEffect } from "../hooks/useTypingEffect.js";

function Header() {
    const text = useTypingEffect();

    return (
        <header>
            <h1 id="h1-dark-mode-change">Mason Shipton</h1>
            <p>
                {text || "\u00A0"}
            </p>
        </header>
    );
}

export default Header;
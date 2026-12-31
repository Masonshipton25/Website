import { useTypingEffect } from "../hooks/useTypingEffect.js";
import { useMotion } from "../context/MotionContext.jsx";
import { TEXT_ARRAY } from "../constants/typingEffectConstants.js";

import DarkModeToggle from "./DarkModeToggle.jsx";
import AnimationToggle from "./AnimationToggle.jsx";

function Header() {
    const { paused } = useMotion();
    const text = useTypingEffect(TEXT_ARRAY, { paused });
    const allText = TEXT_ARRAY.join(", ");

    return (
        <header>
            <div className="header-top">
                <p className="site-name">Mason Shipton</p>
                <div className="header-toggles">
                    <AnimationToggle />
                    <DarkModeToggle />
                </div>
            </div>
            <p className="sr-only">{allText}</p>
            <p aria-hidden="true">{paused ? allText : text || "\u00A0"}</p>
        </header>
    );
}

export default Header;
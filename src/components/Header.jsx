import { useTypingEffect } from "../hooks/useTypingEffect.js";
import { useMotion } from "../context/MotionContext.jsx";
import { TEXT_ARRAY } from "../constants/typingEffectConstants.js";

import AnimationToggle from "./AnimationToggle.jsx";

function Header() {
    const { paused } = useMotion();
    const text = useTypingEffect(TEXT_ARRAY, { paused });
    const allText = TEXT_ARRAY.join(", ");

    return (
        <header>
            <p className="site-name">Mason Shipton</p>
            <p className="sr-only">{allText}</p>
            <p aria-hidden="true">{paused ? allText : text || "\u00A0"}</p>
            <AnimationToggle>
                {paused ? "Play animations" : "Pause animations"}
            </AnimationToggle>
        </header>
    );
}

export default Header;
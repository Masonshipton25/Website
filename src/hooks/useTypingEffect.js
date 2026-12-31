import { useEffect, useState } from "react";
import { TEXT_ARRAY, TYPING_SPEED, ERASING_SPEED, DELAY_BETWEEN_TEXTS } from "../constants/typingEffectConstants.js";

export function useTypingEffect(texts = TEXT_ARRAY, 
    { typingSpeed = TYPING_SPEED, erasingSpeed = ERASING_SPEED, delayBetweenTexts = DELAY_BETWEEN_TEXTS, paused = false } = {}) {
        const [displayText, setDisplayText] = useState("");
        const [textIndex, setTextIndex] = useState(0);
        const [isErasing, setIsErasing] = useState(false);

        const textCount = texts.length;
        const currentText = texts[textIndex % textCount] ?? "";

        useEffect(() => {
            if (paused || textCount === 0) return;

            let delay = isErasing ? erasingSpeed : typingSpeed;
            let step = () =>
            setDisplayText(
                currentText.slice(0, displayText.length + (isErasing ? -1 : 1))
            );

            if (!isErasing && displayText === currentText) {
            delay = delayBetweenTexts;
            step = () => setIsErasing(true);
            } else if (isErasing && displayText === "") {
            delay = 0;
            step = () => {
                setIsErasing(false);
                setTextIndex((index) => (index + 1) % textCount);
            };
            }

            const timeoutId = setTimeout(step, delay);
            return () => clearTimeout(timeoutId);
        }, [
            displayText,
            isErasing,
            currentText,
            textCount,
            typingSpeed,
            erasingSpeed,
            delayBetweenTexts,
            paused
        ]);

        return displayText;
}
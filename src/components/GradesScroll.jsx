import { createPortal } from "react-dom";
import { GRADES, GRADES_SPEED, FRAME_MS } from "../constants/gradesScrollConstants.js";
import { useMotion } from "../context/MotionContext.jsx";
import { useAutoScroll } from "../hooks/useAutoScroll.js";

function GradesScroll() {
  const { paused } = useMotion();
  
  const { scrollRef, tooltip, showTooltip, hideTooltip } =
    useAutoScroll(GRADES_SPEED, FRAME_MS);

  return (
    <div className="grades-container">
      <div className={`grades-scroll${paused ? " paused" : ""}`} ref={scrollRef}>
        {[...GRADES, ...GRADES].map((grade, i) => {
            const isCopy = i >= GRADES.length;
            const label = `${grade.code}: ${grade.description}`;
            const show = (e) => showTooltip(e, label, "top");

            return (
              <span key={i} className="grade-item" aria-hidden={isCopy || undefined} tabIndex={isCopy ? undefined : 0}
              onMouseEnter={show} onMouseLeave={hideTooltip}
              onTouchStart={show} onTouchEnd={hideTooltip}
              onFocus={show} onBlur={hideTooltip}
            >
              {grade.name} - {grade.grade}
              <span className="sr-only">, {label}</span>
            </span>
            );
        })}
      </div>

      {tooltip && createPortal(
        <div className="grade-tooltip" style={{ top: tooltip.top, left: tooltip.left, transform: tooltip.transform }}>{tooltip.text}</div>,
        document.body
      )}
    </div>
  );
}

export default GradesScroll;
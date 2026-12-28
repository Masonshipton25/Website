import { createPortal } from "react-dom";
import { GRADES, GRADES_SPEED, FRAME_MS } from "../constants/gradesScrollConstants.js";
import { useAutoScroll } from "../hooks/useAutoScroll.js";

function GradesScroll() {
  const { scrollRef, tooltip, showTooltip, hideTooltip } =
    useAutoScroll(GRADES_SPEED, FRAME_MS);

  return (
    <div className="grades-container">
      <div className="grades-scroll" ref={scrollRef}>
        {[...GRADES, ...GRADES].map((grade, i) => (
          <span key={i} className="grade-item"
            onMouseEnter={(e) => showTooltip(e, `${grade.code}: ${grade.description}`, "top")} onMouseLeave={hideTooltip}
            onTouchStart={(e) => showTooltip(e, `${grade.code}: ${grade.description}`, "top")} onTouchEnd={hideTooltip}
          >
            {grade.name} - {grade.grade}
          </span>
        ))}
      </div>

      {tooltip && createPortal(
        <div className="grade-tooltip" style={{ top: tooltip.top, left: tooltip.left, transform: tooltip.transform }}>{tooltip.text}</div>,
        document.body
      )}
    </div>
  );
}

export default GradesScroll;
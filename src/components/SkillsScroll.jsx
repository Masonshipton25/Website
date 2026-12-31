
import { createPortal } from "react-dom";
import { SKILLS, SKILLS_SPEED, FRAME_MS } from "../constants/skillsScrollConstants.js";
import { useMotion } from "../context/MotionContext.jsx";
import { useAutoScroll } from "../hooks/useAutoScroll.js";
import { assetPath } from "../utils/assetPath.js";

function SkillsScroll() {
  const { paused } = useMotion();

  const { scrollRef, tooltip, showTooltip, hideTooltip } = useAutoScroll(SKILLS_SPEED, FRAME_MS);

  return (
    <div className="skills-container">
      <div className={`skills-scroll${paused ? " paused" : ""}`} ref={scrollRef}>
        {[...SKILLS, ...SKILLS].map((skill, i) => {
            const isCopy = i >= SKILLS.length;
            const label = `${skill.name}: ${skill.description}`;
            const show = (e) => showTooltip(e, label, "bottom");

            return (
              <img key={i} src={assetPath(`images/skills_scroll/${skill.image}`)} alt={isCopy ? "" : label} className="skill-item" aria-hidden={isCopy || undefined} tabIndex={isCopy ? undefined : 0}
                onMouseEnter={show} onMouseLeave={hideTooltip}
                onTouchStart={show} onTouchEnd={hideTooltip}
                onFocus={show} onBlur={hideTooltip}
              />
            );
        })}
      </div>

      {tooltip && createPortal(
        <div className="skill-tooltip" style={{ top: tooltip.top, left: tooltip.left, transform: tooltip.transform }}>{tooltip.text}</div>,
        document.body
      )}
    </div>
  );
}

export default SkillsScroll;
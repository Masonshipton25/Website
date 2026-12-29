
import { createPortal } from "react-dom";
import { SKILLS, SKILLS_SPEED, FRAME_MS } from "../constants/skillsScrollConstants.js";
import { useAutoScroll } from "../hooks/useAutoScroll.js";
import { assetPath } from "../utils/assetPath.js";

function SkillsScroll() {
  const { scrollRef, tooltip, showTooltip, hideTooltip } = useAutoScroll(SKILLS_SPEED, FRAME_MS);

  return (
    <div className="skills-container">
      <div className="skills-scroll" ref={scrollRef}>
        {[...SKILLS, ...SKILLS].map((skill, i) => (
          <img key={i} src={assetPath(`images/skills_scroll/${skill.image}`)} alt={`${skill.name} Logo`} className="skill-item"
            onMouseEnter={(e) => showTooltip(e, `${skill.name}: ${skill.description}`, "bottom")} onMouseLeave={hideTooltip}
            onTouchStart={(e) => showTooltip(e, `${skill.name}: ${skill.description}`, "bottom")} onTouchEnd={hideTooltip}
          />
        ))}
      </div>

      {tooltip && createPortal(
        <div className="skill-tooltip" style={{ top: tooltip.top, left: tooltip.left, transform: tooltip.transform }}>{tooltip.text}</div>,
        document.body
      )}
    </div>
  );
}

export default SkillsScroll;
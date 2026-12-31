import { useMotion } from "../context/MotionContext.jsx";
import { assetPath } from "../utils/assetPath.js";

function AnimationToggle() {
  const { paused, togglePaused } = useMotion();
  const label = paused ? "Play animations" : "Pause animations";
  const icon = assetPath(`images/animation_toggle/${paused ? "play" : "pause"}.jpg`);

  return (
    <button type="button" className="header-toggle" onClick={togglePaused} title={label}>
      <img src={icon} alt={label} />
    </button>
  );
}

export default AnimationToggle;
// The loader gallery is CSS-driven. This script adds a small visibility
// preference hook so users who prefer reduced motion can pause animations.
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function applyMotionPreference() {
  document.documentElement.classList.toggle("reduce-motion", motionQuery.matches);
}
motionQuery.addEventListener?.("change", applyMotionPreference);
applyMotionPreference();

import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useMotionValue, a as useSpring } from "../_libs/framer-motion.mjs";
function NumberTicker({ value }) {
  const ref = reactExports.useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    stiffness: 60,
    damping: 15
  });
  reactExports.useEffect(() => {
    motionValue.set(value);
  }, [value, motionValue]);
  reactExports.useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.round(latest).toLocaleString();
      }
    });
  }, [springValue]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { ref, children: value });
}
export {
  NumberTicker as N
};

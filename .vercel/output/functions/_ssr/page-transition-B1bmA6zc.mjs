import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 }
};
function PageTransition({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      variants: pageVariants,
      initial: "initial",
      animate: "animate",
      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
      children
    }
  );
}
export {
  PageTransition as P
};

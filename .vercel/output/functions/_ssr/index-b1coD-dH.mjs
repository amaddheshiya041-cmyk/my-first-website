import { j as jsxRuntimeExports } from "../_libs/react.mjs";
const SplitErrorComponent = ({
  error
}) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 text-center text-destructive", children: [
  "Dashboard error: ",
  error.message
] });
export {
  SplitErrorComponent as errorComponent
};

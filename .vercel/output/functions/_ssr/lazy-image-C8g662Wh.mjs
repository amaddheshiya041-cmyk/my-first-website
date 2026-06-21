import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as cn } from "./router-BNrGAtEU.mjs";
function LazyImageImpl({ src, alt, className, wrapperClassName, onLoad, ...rest }) {
  const [loaded, setLoaded] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("relative h-full w-full overflow-hidden", wrapperClassName), children: [
    !loaded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 shimmer", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        ...rest,
        src,
        alt,
        loading: "lazy",
        decoding: "async",
        onLoad: (e) => {
          setLoaded(true);
          onLoad?.(e);
        },
        className: cn(
          "h-full w-full object-cover transition-opacity duration-500 will-change-[opacity,transform]",
          loaded ? "opacity-100" : "opacity-0",
          className
        ),
        style: { contentVisibility: "auto", ...rest.style }
      }
    )
  ] });
}
const LazyImage = reactExports.memo(LazyImageImpl);
export {
  LazyImage as L
};

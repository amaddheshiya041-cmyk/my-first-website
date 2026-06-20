import { memo, useState, type ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface Props extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  wrapperClassName?: string;
}

/**
 * Lazy image with shimmer skeleton placeholder + GPU-friendly fade-in.
 * Prevents layout shift (caller sets aspect ratio on the parent) and
 * avoids janky pop-in when scrolling long lists of TMDB posters.
 */
function LazyImageImpl({ src, alt, className, wrapperClassName, onLoad, ...rest }: Props) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn("relative h-full w-full overflow-hidden", wrapperClassName)}>
      {!loaded && <div className="absolute inset-0 shimmer" aria-hidden="true" />}
      <img
        {...rest}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={cn(
          "h-full w-full object-cover transition-opacity duration-500 will-change-[opacity,transform]",
          loaded ? "opacity-100" : "opacity-0",
          className,
        )}
        style={{ contentVisibility: "auto", ...rest.style }}
      />
    </div>
  );
}

export const LazyImage = memo(LazyImageImpl);

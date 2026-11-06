import type { CSSProperties } from "react";
import fullLogo from "@/assets/mexwrld-logo-white.png.asset.json";
import compactLogo from "@/assets/mexwrld-logo-compact.png.asset.json";
import { cn } from "@/lib/utils";

type Props = {
  /** "full" = complete emblem (home), "compact" = name + wings (header, menu, footer) */
  variant?: "full" | "compact";
  className?: string;
  /** Delay before the first light sweep, e.g. "0.6s" */
  glintDelay?: string;
};

/** White chrome MEXWRLD logo with a light sweep and soft glow. */
export function Logo({ variant = "compact", className, glintDelay }: Props) {
  const src = variant === "full" ? fullLogo.url : compactLogo.url;
  const style = {
    "--logo-mask": `url("${src}")`,
    ...(glintDelay ? { "--glint-delay": glintDelay } : {}),
  } as CSSProperties;

  return (
    <span className={cn("logo-chrome", variant === "full" && "logo-fluid", className)} style={style}>
      <img
        src={src}
        alt="MEXWRLD"
        draggable={false}
        width={variant === "full" ? 1500 : 1500}
        height={variant === "full" ? 880 : 300}
      />
    </span>
  );
}

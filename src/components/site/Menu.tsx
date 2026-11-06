import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useLang, type TKey } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";

const links: { to: "/toekomst" | "/shop" | "/personaliseren" | "/contact" | "/legal"; k: TKey }[] = [
  { to: "/toekomst", k: "nav.future" },
  { to: "/shop", k: "nav.shop" },
  { to: "/personaliseren", k: "nav.custom" },
  { to: "/contact", k: "nav.contact" },
  { to: "/legal", k: "nav.legal" },
];

export function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLang();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label="Menu"
      className={cn(
        "fixed inset-0 z-50 grain bg-background/97 backdrop-blur-md transition-all duration-700 ease-[var(--ease-out)]",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <div className="mx-auto flex h-full max-w-6xl flex-col px-6 py-6">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center">
          <span />
          <span
            className={cn(
              "transition-all duration-700 ease-[var(--ease-out)]",
              open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
            )}
          >
            <Logo className="h-10 md:h-12" glintDelay="0.4s" />
          </span>
          <button
            onClick={onClose}
            aria-label={t("nav.close")}
            className="justify-self-end p-2 transition-opacity hover:opacity-60"
            tabIndex={open ? 0 : -1}
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center gap-2 md:gap-4">
          {links.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={onClose}
              tabIndex={open ? 0 : -1}
              className={cn(
                "group flex items-baseline gap-4 border-b border-border/60 py-3 transition-all duration-700 ease-[var(--ease-out)]",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
            >
              <span className="label-tech w-8">0{i + 1}</span>
              <span className="nav-display text-2xl group-hover:translate-x-2 group-hover:tracking-[0.08em] group-hover:[text-shadow:0_0_18px_var(--chrome-glow)] group-focus-visible:tracking-[0.08em] sm:text-4xl md:text-5xl">
                {t(l.k)}
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-between pb-2">
          <span className="label-tech">Rotterdam — NL</span>
          <LangSwitch />
        </div>
      </div>
    </div>
  );
}

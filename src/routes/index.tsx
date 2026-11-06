import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { images } from "@/lib/products";
import { LangSwitch } from "@/components/site/LangSwitch";
import { Logo } from "@/components/site/Logo";
import { Menu } from "@/components/site/Menu";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MEXWRLD — Urban techno streetwear" },
      { name: "description", content: "MEXWRLD: nachtelijke streetwear en custom kleding uit Rotterdam." },
      { property: "og:title", content: "MEXWRLD — Urban techno streetwear" },
      { property: "og:description", content: "Nachtelijke streetwear en custom kleding uit Rotterdam." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  return (
    <main className="relative grain flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-background px-6">
      <img
        src={images.hoodie}
        alt=""
        aria-hidden
        width={896}
        height={1152}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.12]"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_75%)]" />

      <div className="absolute right-5 top-5 z-10">
        <LangSwitch />
      </div>
      <span className="label-tech absolute left-5 top-6 z-10">Drop 01 — 2026</span>

      <button
        onClick={() => setOpen(true)}
        aria-label={t("nav.open")}
        className="animate-logo-in relative z-10 w-[min(94vw,58rem)] transition-opacity duration-500 hover:opacity-85"
      >
        <Logo variant="full" className="w-full" glintDelay="1.7s" />
      </button>

      <p className="relative z-10 mt-4 max-w-sm text-center text-sm text-muted-foreground animate-in fade-in duration-1000 delay-700 fill-mode-both">
        {t("home.tagline")}
      </p>

      <span className="label-tech absolute bottom-8 z-10 animate-pulse">{t("home.enter")}</span>

      <Menu open={open} onClose={() => setOpen(false)} />
    </main>
  );
}

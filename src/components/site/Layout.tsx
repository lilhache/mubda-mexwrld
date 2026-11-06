import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu as MenuIcon, ShoppingBag } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";
import { Menu } from "./Menu";
import { Reveal } from "./Reveal";

function Header() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();
  const { count } = useCart();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-5 md:h-20">
          <button
            onClick={() => setOpen(true)}
            aria-label={t("nav.open")}
            className="-ml-2 justify-self-start p-2 transition-opacity hover:opacity-60"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <Link
            to="/"
            aria-label="MEXWRLD — home"
            className="block transition-[opacity,transform] duration-500 hover:scale-[1.03] hover:opacity-90"
          >
            <span className="animate-logo-drop block">
              <Logo className="h-10 md:h-14" glintDelay="0.9s" />
            </span>
          </Link>

          <div className="flex items-center gap-1 justify-self-end">
            <div className="hidden sm:block">
              <LangSwitch />
            </div>
            <Link
              to="/winkelwagen"
              aria-label={t("nav.cart")}
              className="relative -mr-2 p-2 transition-opacity hover:opacity-60"
            >
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-medium text-background">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>
      <Menu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

export function Layout({
  title,
  intro,
  index,
  children,
}: {
  title: string;
  intro?: string;
  index: string;
  children: ReactNode;
}) {
  const { t } = useLang();
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:pt-40">
        <Reveal>
          <p className="label-tech mb-4">{index} / MEXWRLD</p>
          <h1 className="text-5xl leading-none md:text-8xl">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-muted-foreground">{intro}</p>}
        </Reveal>
        <div className="mt-14 md:mt-20">{children}</div>
      </main>
      <footer className="border-t border-border/50">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <Logo className="h-8" glintDelay="3s" />
          <span>© 2026 MEXWRLD. {t("footer.rights")}</span>
        </div>
      </footer>
    </div>
  );
}

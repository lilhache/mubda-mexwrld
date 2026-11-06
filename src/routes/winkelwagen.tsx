import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { Layout } from "@/components/site/Layout";
import { PaymentSoon } from "@/components/site/PaymentSoon";

export const Route = createFileRoute("/winkelwagen")({
  head: () => ({
    meta: [
      { title: "Winkelmand — MEXWRLD" },
      { name: "description", content: "Bekijk je MEXWRLD winkelmand." },
      { property: "og:title", content: "Winkelmand — MEXWRLD" },
      { property: "og:description", content: "Bekijk je MEXWRLD winkelmand." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Cart,
});

function Cart() {
  const { t, lang } = useLang();
  const { items, setQty, remove, subtotal } = useCart();
  const [soon, setSoon] = useState(false);

  return (
    <Layout index="—" title={t("cart.title")}>
      {items.length === 0 ? (
        <div className="space-y-6">
          <p className="text-muted-foreground">{t("cart.empty")}</p>
          <Link
            to="/shop"
            className="enamel inline-flex h-12 items-center border border-ring/30 px-6 text-xs uppercase tracking-[0.2em]"
          >
            {t("cart.continue")}
          </Link>
        </div>
      ) : (
        <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
          <ul className="divide-y divide-border border-y border-border">
            {items.map((i) => (
              <li key={i.key} className="flex gap-4 py-5">
                <img src={i.image} alt={i.name} width={96} height={120} className="h-[120px] w-24 object-cover" />
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-2">
                    <div>
                      <p className="font-medium">{i.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {t("shop.size")}: {i.size}
                      </p>
                    </div>
                    <button
                      onClick={() => remove(i.key)}
                      aria-label={t("cart.remove")}
                      className="h-8 p-1 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center border border-border">
                      <button onClick={() => setQty(i.key, i.qty - 1)} aria-label="-" className="p-2">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-sm">{i.qty}</span>
                      <button onClick={() => setQty(i.key, i.qty + 1)} aria-label="+" className="p-2">
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-sm">{formatPrice(i.price * i.qty, lang)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <aside className="pro h-fit space-y-3 bg-surface p-6">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("cart.subtotal")}</span>
              <span>{formatPrice(subtotal, lang)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("cart.shipping")}</span>
              <span>{t("cart.free")}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base">
              <span>{t("cart.total")}</span>
              <span>{formatPrice(subtotal, lang)}</span>
            </div>
            <button
              onClick={() => setSoon(true)}
              className="enamel mt-4 h-12 w-full border border-ring/30 font-medium transition-all hover:-translate-y-0.5"
            >
              {t("cart.checkout")}
            </button>
            <div className="pt-4">
              <PaymentSoon />
            </div>
          </aside>
        </div>
      )}

      {soon && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-6 backdrop-blur-sm animate-in fade-in"
        >
          <div className="max-w-md border border-border bg-surface p-8">
            <h2 className="text-3xl">{t("cart.soonTitle")}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{t("cart.soon")}</p>
            <button
              onClick={() => setSoon(false)}
              className="enamel mt-6 h-11 w-full border border-ring/30 text-xs uppercase tracking-[0.2em]"
            >
              {t("cart.ok")}
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}

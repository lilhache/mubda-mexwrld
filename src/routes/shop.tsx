import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useLang, type TKey } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { products, formatPrice, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";
import { Layout } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Nu te koop — MEXWRLD" },
      { name: "description", content: "Drop 01: hoodies, cargobroeken, T-shirts en accessoires van MEXWRLD." },
      { property: "og:title", content: "Nu te koop — MEXWRLD" },
      { property: "og:description", content: "Hoodies, cargo's, tees en accessoires in kleine oplages." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

const filters: { id: "all" | Product["category"]; k: TKey }[] = [
  { id: "all", k: "shop.all" },
  { id: "hoodies", k: "cat.hoodies" },
  { id: "cargo", k: "cat.cargo" },
  { id: "tees", k: "cat.tees" },
  { id: "acc", k: "cat.acc" },
];

function Shop() {
  const { t } = useLang();
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const list = filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <Layout index="02" title={t("shop.title")} intro={t("shop.intro")}>
      <div className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={cn(
              "border px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors",
              filter === f.id
                ? "enamel border-ring/40 text-foreground"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {t(f.k)}
          </button>
        ))}
      </div>
      <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 80}>
            <ProductCard p={p} />
          </Reveal>
        ))}
      </div>
    </Layout>
  );
}

function ProductCard({ p }: { p: Product }) {
  const { t, lang } = useLang();
  const { add } = useCart();
  const [size, setSize] = useState(p.sizes[0] ?? "");
  const [added, setAdded] = useState(false);

  return (
    <article className="group">
      <div className="overflow-hidden bg-surface">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          width={896}
          height={1152}
          className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h2 className="font-sans text-base font-medium">{p.name}</h2>
        <span className="text-sm">{formatPrice(p.price, lang)}</span>
      </div>
      <p className="pro mt-1 text-sm text-foreground/75">{p.desc[lang]}</p>
      <div className="mt-4 flex items-center gap-2">
        <label className="sr-only" htmlFor={`size-${p.id}`}>
          {t("shop.size")}
        </label>
        <select
          id={`size-${p.id}`}
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="h-10 border border-border bg-surface px-3 text-sm"
        >
          {p.sizes.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button
          onClick={() => {
            add({ productId: p.id, name: p.name, price: p.price, size, image: p.image });
            setAdded(true);
            setTimeout(() => setAdded(false), 1500);
          }}
          className="enamel h-10 flex-1 border border-ring/30 text-xs uppercase tracking-[0.18em] transition-all hover:-translate-y-0.5 hover:border-ring/60"
        >
          {t(added ? "shop.added" : "shop.add")}
        </button>
      </div>
    </article>
  );
}

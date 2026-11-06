import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { images } from "@/lib/products";
import { Layout } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/toekomst")({
  head: () => ({
    meta: [
      { title: "Toekomstige projecten — MEXWRLD" },
      { name: "description", content: "Komende drops en samenwerkingen van MEXWRLD." },
      { property: "og:title", content: "Toekomstige projecten — MEXWRLD" },
      { property: "og:description", content: "Komende drops en samenwerkingen van MEXWRLD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Future,
});

const projects = [
  {
    code: "DROP 02",
    name: "Ondergronds",
    date: "Q1 2027",
    img: images.cargo,
    nl: "Waterafstotende shells en modulaire cargo's, getest in de Rotterdamse metro.",
    en: "Water-repellent shells and modular cargos, tested in the Rotterdam metro.",
  },
  {
    code: "COLLAB",
    name: "Bunker × MEXWRLD",
    date: "Q2 2027",
    img: images.tee,
    nl: "Capsule met een techno-collectief: merch voor de dansvloer om 05:00.",
    en: "Capsule with a techno collective: merch for the 05:00 dance floor.",
  },
  {
    code: "OBJECT",
    name: "Beton Line",
    date: "2027",
    img: images.accessories,
    nl: "Tassen en hardware in recycled nylon en geanodiseerd aluminium.",
    en: "Bags and hardware in recycled nylon and anodised aluminium.",
  },
];

function Future() {
  const { t, lang } = useLang();
  return (
    <Layout index="01" title={t("future.title")} intro={t("future.intro")}>
      <div className="space-y-20 md:space-y-28">
        {projects.map((p, i) => (
          <Reveal key={p.name}>
            <article
              className={`grid items-center gap-8 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="overflow-hidden bg-surface">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  width={896}
                  height={1152}
                  className="aspect-[4/5] w-full object-cover grayscale"
                />
              </div>
              <div>
                <p className="label-tech">
                  {p.code} — {p.date}
                </p>
                <h2 className="title-section mt-3 text-3xl md:text-5xl">{p.name}</h2>
                <p className="mt-4 max-w-md text-muted-foreground">{lang === "nl" ? p.nl : p.en}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Layout>
  );
}

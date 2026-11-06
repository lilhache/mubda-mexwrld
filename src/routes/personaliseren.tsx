import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useLang } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { formatPrice, images } from "@/lib/products";
import { sendRequest } from "@/lib/forms.functions";
import { cn } from "@/lib/utils";
import { Layout } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { PaymentSoon } from "@/components/site/PaymentSoon";

export const Route = createFileRoute("/personaliseren")({
  head: () => ({
    meta: [
      { title: "Personaliseer je kleding — MEXWRLD" },
      { name: "description", content: "Ontwerp je eigen MEXWRLD hoodie, tee of cap en stuur je aanvraag." },
      { property: "og:title", content: "Personaliseer je kleding — MEXWRLD" },
      { property: "og:description", content: "Ontwerp je eigen MEXWRLD stuk." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Customise,
});

const garments = [
  { id: "hoodie", nl: "Hoodie", en: "Hoodie", price: 139 },
  { id: "tee", nl: "T-shirt", en: "T-shirt", price: 69 },
  { id: "cap", nl: "Cap", en: "Cap", price: 49 },
] as const;

// Fabric swatches: these are product colours, shown as-is.
const colors = [
  { id: "zwart", label: "Zwart", v: "#0A0A0A" },
  { id: "grafiet", label: "Grafiet", v: "#2B2E33" },
  { id: "asfalt", label: "Asfalt", v: "#4A4D52" },
  { id: "bot", label: "Bot", v: "#D9D6CF" },
] as const;

const graphics = ["MEXWRLD", "†", "05:00", "NONE"] as const;

function Customise() {
  const { t, lang } = useLang();
  const cart = useCart();
  const send = useServerFn(sendRequest);
  const [garment, setGarment] = useState<(typeof garments)[number]>(garments[0]);
  const [color, setColor] = useState<(typeof colors)[number]>(colors[0]);
  const [graphic, setGraphic] = useState<(typeof graphics)[number]>(graphics[0]);
  const [text, setText] = useState("");
  const [placement, setPlacement] = useState<"chest" | "back">("chest");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [added, setAdded] = useState(false);
  const light = color.id === "bot";

  return (
    <Layout index="03" title={t("custom.title")} intro={t("custom.intro")}>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <div className="grain sticky top-28 flex aspect-square items-center justify-center bg-surface">
            <div
              className={cn(
                "garment-edge relative flex items-center justify-center transition-colors duration-500",
                garment.id === "cap"
                  ? "h-1/3 w-1/2 rounded-t-full"
                  : garment.id === "tee"
                    ? "h-3/5 w-1/2"
                    : "h-2/3 w-1/2 rounded-t-[40%]",
              )}
              style={{ backgroundColor: color.v }}
            >
              <div
                className={cn(
                  "flex flex-col items-center gap-1",
                  light ? "text-primary-foreground" : "text-foreground",
                  placement === "back" && garment.id !== "cap" ? "opacity-60" : "",
                )}
              >
                {graphic !== "NONE" && <span className="font-display text-2xl md:text-4xl">{graphic}</span>}
                {text && <span className="text-[10px] uppercase tracking-[0.3em]">{text}</span>}
              </div>
            </div>
            <span className="label-tech absolute bottom-4 left-4">
              {garment[lang]} / {color.label} / {t(placement === "chest" ? "custom.chest" : "custom.back")}
            </span>
            <span className="absolute bottom-4 right-4 text-sm">
              {t("custom.from")} {formatPrice(garment.price, lang)}
            </span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="space-y-8">
            <Group label={t("custom.garment")}>
              {garments.map((g) => (
                <Choice key={g.id} on={garment.id === g.id} onClick={() => setGarment(g)}>
                  {g[lang]}
                </Choice>
              ))}
            </Group>

            <Group label={t("custom.color")}>
              {colors.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setColor(c)}
                  aria-label={c.label}
                  aria-pressed={color.id === c.id}
                  className={cn(
                    "h-10 w-10 border transition-transform hover:-translate-y-0.5",
                    color.id === c.id ? "border-foreground" : "border-border",
                  )}
                  style={{ backgroundColor: c.v }}
                />
              ))}
            </Group>

            <Group label={t("custom.graphic")}>
              {graphics.map((g) => (
                <Choice key={g} on={graphic === g} onClick={() => setGraphic(g)}>
                  {g}
                </Choice>
              ))}
            </Group>

            <Group label={t("custom.placement")}>
              <Choice on={placement === "chest"} onClick={() => setPlacement("chest")}>
                {t("custom.chest")}
              </Choice>
              <Choice on={placement === "back"} onClick={() => setPlacement("back")}>
                {t("custom.back")}
              </Choice>
            </Group>

            <div>
              <label className="label-tech mb-3 block" htmlFor="ctext">
                {t("custom.text")}
              </label>
              <input
                id="ctext"
                maxLength={14}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="h-11 w-full border border-border bg-surface px-3 text-sm"
              />
            </div>

            <div className="pro space-y-4 border-t border-border pt-8">
              <div className="flex items-baseline justify-between">
                <span className="font-medium">
                  {garment[lang]} — {color.label}
                  {graphic === "NONE" ? "" : ` / ${graphic}`}
                </span>
                <span className="font-semibold">{formatPrice(garment.price, lang)}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  cart.add({
                    productId: `custom-${garment.id}-${color.id}-${graphic}-${placement}-${text}`,
                    name: `Custom ${garment[lang]} (${color.label}${text ? `, "${text}"` : ""})`,
                    price: garment.price,
                    size: t(placement === "chest" ? "custom.chest" : "custom.back"),
                    image: images.hoodie,
                  });
                  setAdded(true);
                }}
                className="enamel h-12 w-full border border-ring/30 font-medium transition-all hover:-translate-y-0.5"
              >
                {added
                  ? lang === "nl"
                    ? "Toegevoegd aan winkelmand ✓"
                    : "Added to cart ✓"
                  : lang === "nl"
                    ? "In winkelmand"
                    : "Add to cart"}
              </button>
              <PaymentSoon />
            </div>

            <form
              className="pro space-y-4 border-t border-border pt-8"
              onSubmit={async (e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                setState("sending");
                try {
                  await send({
                    data: {
                      kind: "custom",
                      name: String(fd.get("name")),
                      email: String(fd.get("email")),
                      notes: String(fd.get("notes") || ""),
                      garment: garment.nl,
                      color: color.label,
                      graphic,
                      text,
                      placement: placement === "chest" ? "Borst" : "Rug",
                    },
                  });
                  setState("sent");
                } catch {
                  setState("error");
                }
              }}
            >
              <p className="font-medium">
                {lang === "nl"
                  ? "Liever eerst overleggen? Stuur je ontwerp als aanvraag."
                  : "Prefer to discuss first? Send your design as a request."}
              </p>
              {state === "sent" ? (
                <p role="status" className="enamel border border-ring/30 p-4">
                  {t("custom.sent")}
                </p>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="cn" name="name" label={t("custom.name")} />
                    <Field id="ce" name="email" label={t("custom.email")} type="email" />
                  </div>
                  <div>
                    <label className="mb-2 block" htmlFor="cnotes">
                      {t("custom.notes")}
                    </label>
                    <textarea
                      id="cnotes"
                      name="notes"
                      rows={4}
                      maxLength={2000}
                      className="w-full border border-border bg-surface p-3"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {lang === "nl"
                      ? "Referentiebeelden? Stuur ze na bevestiging per e-mail naar ons."
                      : "Reference images? Email them to us after we confirm."}
                  </p>
                  {state === "error" && (
                    <p role="alert" className="text-sm text-destructive">
                      {lang === "nl" ? "Verzenden mislukt. Probeer het opnieuw." : "Sending failed. Please try again."}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="h-12 w-full border border-border font-medium transition-colors hover:bg-surface disabled:opacity-60"
                  >
                    {state === "sending" ? "…" : t("custom.request")}
                  </button>
                </>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </Layout>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="label-tech mb-3">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Choice({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "h-10 border px-4 text-sm transition-colors",
        on ? "enamel border-ring/40" : "border-border text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function Field({ id, name, label, type = "text" }: { id: string; name: string; label: string; type?: string }) {
  return (
    <div>
      <label className="mb-2 block" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required
        maxLength={255}
        className="h-11 w-full border border-border bg-surface px-3"
      />
    </div>
  );
}

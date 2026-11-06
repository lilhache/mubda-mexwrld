import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { Layout } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Juridisch — MEXWRLD" },
      { name: "description", content: "Algemene voorwaarden, privacy, verzending en retouren van MEXWRLD." },
      { property: "og:title", content: "Juridisch — MEXWRLD" },
      { property: "og:description", content: "Voorwaarden, privacy en retouren van MEXWRLD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Legal,
});

const content = {
  nl: [
    [
      "Algemene voorwaarden",
      "Deze voorwaarden gelden voor alle bestellingen bij MEXWRLD. Prijzen zijn in euro's inclusief 21% btw. Custom stukken worden op bestelling gemaakt en zijn uitgesloten van herroeping.",
    ],
    [
      "Verzending",
      "Gratis verzending binnen Nederland en België. Voorraadartikelen worden binnen 2 werkdagen verzonden; custom stukken binnen 3 weken.",
    ],
    [
      "Retouren",
      "Je hebt 14 dagen bedenktijd na ontvangst. Artikelen moeten ongedragen en met labels worden teruggestuurd.",
    ],
    [
      "Privacy",
      "We verwerken alleen gegevens die nodig zijn voor je bestelling of aanvraag, conform de AVG. We verkopen nooit data aan derden.",
    ],
    ["Bedrijfsgegevens", "MEXWRLD — Keileweg 18, 3029 BS Rotterdam. KvK 00000000 (voorbeeld)."],
  ],
  en: [
    [
      "Terms & conditions",
      "These terms apply to all MEXWRLD orders. Prices are in euros including 21% VAT. Custom pieces are made to order and excluded from the right of withdrawal.",
    ],
    [
      "Shipping",
      "Free shipping within the Netherlands and Belgium. Stock items ship within 2 business days; custom pieces within 3 weeks.",
    ],
    ["Returns", "You have 14 days after receipt to return. Items must be unworn with tags attached."],
    [
      "Privacy",
      "We only process data needed for your order or request, in line with the GDPR. We never sell data to third parties.",
    ],
    ["Company details", "MEXWRLD — Keileweg 18, 3029 BS Rotterdam. Chamber of Commerce 00000000 (example)."],
  ],
} as const;

function Legal() {
  const { t, lang } = useLang();
  return (
    <Layout index="05" title={t("legal.title")}>
      <div className="pro max-w-2xl space-y-10">
        {content[lang].map(([h, p]) => (
          <Reveal key={h}>
            <h2 className="font-pro text-xl font-semibold">{h}</h2>
            <p className="mt-2 text-foreground/80">{p}</p>
          </Reveal>
        ))}
      </div>
    </Layout>
  );
}

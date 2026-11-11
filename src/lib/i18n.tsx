import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "nl" | "en";

const dict = {
  nl: {
    "nav.future": "Toekomstige projecten",
    "nav.shop": "Nu te koop",
    "nav.custom": "Personaliseer je kleding",
    "nav.contact": "Contact",
    "nav.legal": "Juridisch",
    "nav.cart": "Winkelmand",
    "nav.open": "Menu openen",
    "nav.close": "Menu sluiten",
    "home.tagline": "Nachtkleding voor de stad. Ontworpen in de schaduw.",
    "home.enter": "Tik op het logo",
    "shop.title": "Nu te koop",
    "shop.intro": "Drop 01 — zwaar katoen, technische stoffen, kleine oplages.",
    "shop.all": "Alles",
    "shop.add": "In winkelmand",
    "shop.added": "Toegevoegd",
    "shop.size": "Maat",
    "shop.prev": "Vorige foto",
    "shop.next": "Volgende foto",
    "shop.photo": "Foto",
    "cat.hoodies": "Hoodies",
    "cat.cargo": "Cargobroeken",
    "cat.tees": "T-shirts",
    "cat.acc": "Accessoires",
    "future.title": "Toekomstige projecten",
    "future.intro": "Wat we in de nacht aan het bouwen zijn. Data onder voorbehoud.",
    "custom.title": "Personaliseer je kleding",
    "custom.intro": "Kies een basis, een kleur en je eigen tekst. Wij maken het in Rotterdam.",
    "custom.garment": "Kledingstuk",
    "custom.color": "Kleur",
    "custom.graphic": "Grafiek",
    "custom.text": "Eigen tekst (max. 14)",
    "custom.placement": "Plaatsing",
    "custom.chest": "Borst",
    "custom.back": "Rug",
    "custom.request": "Verstuur als aanvraag",
    "custom.name": "Naam",
    "custom.email": "E-mail",
    "custom.notes": "Beschrijf je idee",
    "custom.sent": "Aanvraag ontvangen. We reageren binnen 2 werkdagen.",
    "custom.from": "Vanaf",
    "contact.title": "Contact",
    "contact.intro": "Vragen over maten, bestellingen of samenwerkingen? Schrijf ons.",
    "contact.message": "Bericht",
    "contact.send": "Verstuur",
    "contact.sent": "Bedankt. We nemen snel contact op.",
    "legal.title": "Juridisch",
    "cart.title": "Winkelmand",
    "cart.empty": "Je winkelmand is leeg.",
    "cart.continue": "Verder winkelen",
    "cart.subtotal": "Subtotaal",
    "cart.shipping": "Verzending",
    "cart.free": "Gratis",
    "cart.total": "Totaal",
    "cart.checkout": "Afrekenen",
    "cart.remove": "Verwijderen",
    "cart.soonTitle": "Afrekenen komt binnenkort",
    "cart.soon":
      "Online betalen is nog niet actief. Je bestelling is bewaard — we laten je weten zodra de shop live gaat.",
    "cart.ok": "Begrepen",
    "footer.rights": "Alle rechten voorbehouden.",
  },
  en: {
    "nav.future": "Future projects",
    "nav.shop": "On sale now",
    "nav.custom": "Customise your clothes",
    "nav.contact": "Contact",
    "nav.legal": "Legal",
    "nav.cart": "Cart",
    "nav.open": "Open menu",
    "nav.close": "Close menu",
    "home.tagline": "Night wear for the city. Designed in the shadows.",
    "home.enter": "Tap the logo",
    "shop.title": "On sale now",
    "shop.intro": "Drop 01 — heavyweight cotton, technical fabrics, small runs.",
    "shop.all": "All",
    "shop.add": "Add to cart",
    "shop.added": "Added",
    "shop.size": "Size",
    "shop.prev": "Previous photo",
    "shop.next": "Next photo",
    "shop.photo": "Photo",
    "cat.hoodies": "Hoodies",
    "cat.cargo": "Cargo pants",
    "cat.tees": "T-shirts",
    "cat.acc": "Accessories",
    "future.title": "Future projects",
    "future.intro": "What we are building at night. Dates subject to change.",
    "custom.title": "Customise your clothes",
    "custom.intro": "Pick a base, a colour and your own text. Made by us in Rotterdam.",
    "custom.garment": "Garment",
    "custom.color": "Colour",
    "custom.graphic": "Graphic",
    "custom.text": "Custom text (max. 14)",
    "custom.placement": "Placement",
    "custom.chest": "Chest",
    "custom.back": "Back",
    "custom.request": "Send as request",
    "custom.name": "Name",
    "custom.email": "Email",
    "custom.notes": "Describe your idea",
    "custom.sent": "Request received. We reply within 2 business days.",
    "custom.from": "From",
    "contact.title": "Contact",
    "contact.intro": "Questions about sizing, orders or collaborations? Write to us.",
    "contact.message": "Message",
    "contact.send": "Send",
    "contact.sent": "Thanks. We'll be in touch soon.",
    "legal.title": "Legal",
    "cart.title": "Cart",
    "cart.empty": "Your cart is empty.",
    "cart.continue": "Continue shopping",
    "cart.subtotal": "Subtotal",
    "cart.shipping": "Shipping",
    "cart.free": "Free",
    "cart.total": "Total",
    "cart.checkout": "Checkout",
    "cart.remove": "Remove",
    "cart.soonTitle": "Checkout coming soon",
    "cart.soon":
      "Online payment is not active yet. Your order is saved — we'll let you know when the shop goes live.",
    "cart.ok": "Got it",
    "footer.rights": "All rights reserved.",
  },
} as const;

export type TKey = keyof (typeof dict)["nl"];

type LangCtx = { lang: Lang; setLang: (l: Lang) => void; t: (k: TKey) => string };

const Ctx = createContext<LangCtx>({ lang: "nl", setLang: () => {}, t: (k) => dict.nl[k] });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("nl");

  useEffect(() => {
    const saved = localStorage.getItem("mex-lang");
    if (saved === "nl" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("mex-lang", l);
  };

  return <Ctx.Provider value={{ lang, setLang, t: (k) => dict[lang][k] }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

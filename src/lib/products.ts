import hoodie from "@/assets/hoodie.jpg.asset.json";
import cargo from "@/assets/cargo.jpg.asset.json";
import tee from "@/assets/tee.jpg.asset.json";
import accessories from "@/assets/accessories.jpg.asset.json";
import type { Lang } from "./i18n";

export const images = {
  hoodie: hoodie.url,
  cargo: cargo.url,
  tee: tee.url,
  accessories: accessories.url,
};

export type Product = {
  id: string;
  name: string;
  category: "hoodies" | "cargo" | "tees" | "acc";
  price: number;
  /** Photos of this listing, in display order. The first one is the cover. */
  images: string[];
  sizes: string[];
  desc: Record<Lang, string>;
};

// Placeholder galleries: replace each `images` list with the real photos of that item.
export const products: Product[] = [
  {
    id: "nocturne-hoodie",
    name: "Nocturne Hoodie",
    category: "hoodies",
    price: 119,
    images: [images.hoodie, images.tee, images.accessories],
    sizes: ["S", "M", "L", "XL"],
    desc: { nl: "480 g/m² katoen, oversized, tonal borduursel.", en: "480 gsm cotton, oversized, tonal embroidery." },
  },
  {
    id: "parkeerlaag-cargo",
    name: "B3 Cargo",
    category: "cargo",
    price: 149,
    images: [images.cargo, images.accessories, images.hoodie],
    sizes: ["28", "30", "32", "34"],
    desc: { nl: "Ripstop nylon, afneembare straps, 8 zakken.", en: "Ripstop nylon, detachable straps, 8 pockets." },
  },
  {
    id: "tunnel-tee",
    name: "Tunnel Tee",
    category: "tees",
    price: 59,
    images: [images.tee, images.hoodie, images.cargo],
    sizes: ["S", "M", "L", "XL"],
    desc: { nl: "Washed black, boxy fit, gotisch borstlogo.", en: "Washed black, boxy fit, gothic chest logo." },
  },
  {
    id: "beton-set",
    name: "Beton Cap + Sling",
    category: "acc",
    price: 89,
    images: [images.accessories, images.cargo, images.tee],
    sizes: ["OS"],
    desc: { nl: "Zes-panel cap en crossbody bag in nylon.", en: "Six-panel cap and nylon crossbody bag." },
  },
  {
    id: "afterhours-hoodie",
    name: "Afterhours Zip",
    category: "hoodies",
    price: 129,
    images: [images.hoodie, images.accessories, images.cargo],
    sizes: ["S", "M", "L", "XL"],
    desc: { nl: "Dubbele rits, geborsteld binnenwerk.", en: "Two-way zip, brushed interior." },
  },
  {
    id: "static-tee",
    name: "Static Tee",
    category: "tees",
    price: 55,
    images: [images.tee, images.cargo, images.accessories],
    sizes: ["S", "M", "L", "XL"],
    desc: { nl: "Zwaar jersey, rugprint in grafiet.", en: "Heavy jersey, graphite back print." },
  },
];

export const formatPrice = (value: number, lang: Lang) =>
  new Intl.NumberFormat(lang === "nl" ? "nl-NL" : "en-GB", { style: "currency", currency: "EUR" }).format(value);

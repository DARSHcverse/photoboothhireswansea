/**
 * Every location page, in one list. The footer's "Areas we cover" column,
 * the /photo-booth-hire-south-wales hub, related links and the homepage
 * area links all read from here.
 *
 * To add a location page: build it, add it to STATIC_PAGES in app/sitemap.ts,
 * then add one entry below.
 */

export interface AreaPage {
  href: string;
  /** Footer link text and card heading. */
  title: string;
  /** Short name for cards and link rows, e.g. "Gower & Mumbles". */
  name: string;
  /** Hub card text. */
  short: string;
  /** Places for the Service schema's areaServed. */
  areaServed: string[];
}

export const HUB_HREF = "/photo-booth-hire-south-wales";
export const CARDIFF_SITE_URL = "https://www.photoboothhirecardiff.co.uk";

export const AREA_PAGES: AreaPage[] = [
  {
    href: "/photo-booth-hire-gower",
    title: "Photo Booth Hire Gower & Mumbles",
    name: "Gower & Mumbles",
    short: "Country house hotels, clifftop venues, barns and golf clubs from Mumbles to Rhossili. Free travel.",
    areaServed: ["Gower", "Mumbles", "Langland", "Caswell", "Bishopston", "Pennard", "Oxwich", "Port Eynon", "Reynoldston", "Rhossili", "Llanrhidian", "Three Crosses"],
  },
  {
    href: "/photo-booth-hire-neath-port-talbot",
    title: "Photo Booth Hire Neath & Port Talbot",
    name: "Neath & Port Talbot",
    short: "Rugby and social clubs, hotels and community halls from Aberavon to the top of the Neath valley. Free travel.",
    areaServed: ["Neath", "Port Talbot", "Briton Ferry", "Skewen", "Bryncoch", "Aberavon", "Baglan", "Margam", "Pontardawe", "Glynneath", "Seven Sisters", "Resolven"],
  },
  {
    href: "/photo-booth-hire-llanelli",
    title: "Photo Booth Hire Llanelli & Carmarthenshire",
    name: "Llanelli & Carmarthenshire",
    short: "Llanelli, Burry Port, Ammanford and the rest of Carmarthenshire. Free travel to Llanelli and Ammanford.",
    areaServed: ["Llanelli", "Burry Port", "Pembrey", "Kidwelly", "Llangennech", "Pontarddulais", "Ammanford", "Carmarthen", "Carmarthenshire"],
  },
  {
    href: "/photo-booth-hire-bridgend",
    title: "Photo Booth Hire Bridgend",
    name: "Bridgend, Porthcawl & Maesteg",
    short: "Bridgend, Porthcawl, Maesteg and Pyle, with the Garw and Ogmore valleys quoted. Free travel to most towns.",
    areaServed: ["Bridgend", "Porthcawl", "Maesteg", "Pencoed", "Pyle", "Kenfig Hill", "Garw Valley", "Ogmore Valley"],
  },
];

export function areaByHref(href: string): AreaPage | undefined {
  return AREA_PAGES.find((a) => a.href === href);
}

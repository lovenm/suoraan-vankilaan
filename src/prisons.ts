import type { Coordinates } from "./geo";

export type Prison = Readonly<{
  id: string;
  name: string;
  address: string;
  coordinates: Coordinates;
  sourceUrl: string;
}>;

const basePrisonPage = "https://www.rikosseuraamus.fi/yhteystiedot/vankilat";

const prisonPage = (slug: string) => `${basePrisonPage}/${slug}/`;

/**
 * Prison data.
 *
 * This has been manually scrapped from {@link basePrisonPage} and google maps.
 * Coordinates are rounded to 4 decimals for convenience.
 */
export const prisons: readonly Prison[] = [
  {
    id: "helsinki",
    name: "Helsingin vankila",
    address: "Ristikkokatu 8, 00580 Helsinki",
    coordinates: { latitude: 60.1942, longitude: 24.9694 },
    sourceUrl: prisonPage("helsingin-vankila"),
  },
  {
    id: "huittinen",
    name: "Huittisten vankila",
    address: "Toivarintie 581, 32700 Huittinen",
    coordinates: { latitude: 61.2059, longitude: 22.5729 },
    sourceUrl: prisonPage("huittisten-vankila"),
  },
  {
    id: "hameenlinna",
    name: "Hämeenlinnan vankila",
    address: "Pikku-Parolantie 7, 13100 Hämeenlinna",
    coordinates: { latitude: 61.0195, longitude: 24.4008 },
    sourceUrl: prisonPage("hameenlinnan-vankila"),
  },
  {
    id: "jokela",
    name: "Jokelan vankila",
    address: "Tikuntekijäntie 1, 05400 Jokela",
    coordinates: { latitude: 60.5504, longitude: 24.9769 },
    sourceUrl: prisonPage("jokelan-vankila"),
  },
  {
    id: "juuka",
    name: "Juuan vankila",
    address: "Vanhatie 51, 83900 Juuka",
    coordinates: { latitude: 63.2452, longitude: 29.2492 },
    sourceUrl: prisonPage("juuan-vankila"),
  },
  {
    id: "jyvaskyla",
    name: "Jyväskylän vankila",
    address: "Ramoninkatu 4, 40100 Jyväskylä",
    coordinates: { latitude: 62.2466, longitude: 25.7623 },
    sourceUrl: prisonPage("jyvaskylan-vankila"),
  },
  {
    id: "kerava",
    name: "Keravan vankila",
    address: "Lahdentie 711, 04250 Kerava",
    coordinates: { latitude: 60.4235, longitude: 25.1301 },
    sourceUrl: prisonPage("keravan-vankila"),
  },
  {
    id: "kestila",
    name: "Kestilän vankila",
    address: "Vankilantie 1, 92700 Kestilä",
    coordinates: { latitude: 64.3409, longitude: 26.2817 },
    sourceUrl: prisonPage("kestilan-vankila"),
  },
  {
    id: "kuopio",
    name: "Kuopion vankila",
    address: "Vankilakatu 3, 70100 Kuopio",
    coordinates: { latitude: 62.8962, longitude: 27.6929 },
    sourceUrl: prisonPage("kuopion-vankila"),
  },
  {
    id: "kylmakoski",
    name: "Kylmäkosken vankila",
    address: "Vanhamaantie 26, 37911 Akaa",
    coordinates: { latitude: 61.1729, longitude: 23.7147 },
    sourceUrl: prisonPage("kylmakosken-vankila"),
  },
  {
    id: "kayra",
    name: "Käyrän vankila",
    address: "Käyräntie 125, 21370 Aura",
    coordinates: { latitude: 60.6064, longitude: 22.5456 },
    sourceUrl: prisonPage("kayran-vankila"),
  },
  {
    id: "koylio",
    name: "Köyliön vankila",
    address: "Vankilantie 515, 27750 Säkylä",
    coordinates: { latitude: 61.099, longitude: 22.468 },
    sourceUrl: prisonPage("koylion-vankila"),
  },
  {
    id: "mikkeli",
    name: "Mikkelin vankila",
    address: "Linnankatu 8, 50100 Mikkeli",
    coordinates: { latitude: 61.6841, longitude: 27.2712 },
    sourceUrl: prisonPage("mikkelin-vankila"),
  },
  {
    id: "naarajarvi",
    name: "Naarajärven vankila",
    address: "Vankilantie 100, 76850 Naarajärvi",
    coordinates: { latitude: 62.2923, longitude: 27.0234 },
    sourceUrl: prisonPage("naarajarven-vankila"),
  },
  {
    id: "oulu",
    name: "Oulun vankila",
    address: "Johdintie 15, 90620 Oulu",
    coordinates: { latitude: 65.059, longitude: 25.587 },
    sourceUrl: prisonPage("oulun-vankila"),
  },
  {
    id: "pyhaselka",
    name: "Pyhäselän vankila",
    address: "Paavontie 6, 82201 Hammaslahti",
    coordinates: { latitude: 62.4416, longitude: 29.9646 },
    sourceUrl: prisonPage("pyhaselan-vankila"),
  },
  {
    id: "riihimaki",
    name: "Riihimäen vankila",
    address: "Kormuntie 258, 11120 Riihimäki",
    coordinates: { latitude: 60.7636, longitude: 24.7874 },
    sourceUrl: prisonPage("riihimaen-vankila"),
  },
  {
    id: "sukeva",
    name: "Sukevan vankila",
    address: "Ristikkotie 10, 74345 Kalliosuo",
    coordinates: { latitude: 63.9081, longitude: 27.4988 },
    sourceUrl: prisonPage("sukevan-vankila"),
  },
  {
    id: "sulkava",
    name: "Sulkavan vankila",
    address: "Vankilantie 2, 58700 Sulkava",
    coordinates: { latitude: 61.7799, longitude: 28.314 },
    sourceUrl: prisonPage("sulkavan-vankila"),
  },
  {
    id: "suomenlinna",
    name: "Suomenlinnan vankila",
    address: "Suomenlinna C 86, 00190 Helsinki",
    coordinates: { latitude: 60.145, longitude: 24.992 },
    sourceUrl: prisonPage("suomenlinnan-vankila"),
  },
  {
    id: "turku",
    name: "Turun vankila",
    address: "Mathilda Wreden katu 1, 20360 Turku",
    coordinates: { latitude: 60.4942, longitude: 22.3164 },
    sourceUrl: prisonPage("turun-vankila"),
  },
  {
    id: "vaala",
    name: "Vaalan vankila",
    address: "Vaalantie 600, 91700 Vaala",
    coordinates: { latitude: 64.5714, longitude: 26.8353 },
    sourceUrl: prisonPage("vaalan-vankila"),
  },
  {
    id: "vaasa",
    name: "Vaasan vankila",
    address: "Rantakatu 16, 65100 Vaasa",
    coordinates: { latitude: 63.0893, longitude: 21.6091 },
    sourceUrl: prisonPage("vaasan-vankila"),
  },
  {
    id: "vanaja",
    name: "Vanajan ja Ojoisten vankila: Vanajan toimipaikka",
    address: "Ylänneentie 26 13430 Hämeenlinna",
    coordinates: { latitude: 60.9449, longitude: 24.5282 },
    sourceUrl: prisonPage("vanajan-ja-ojoisten-vankila-vanajan-toimipaikka"),
  },
  {
    id: "ojoinen",
    name: "Vanajan ja Ojoisten vankila: Ojoisten toimipaikka",
    address: "Tampereentie 29 13600 Hämeenlinna",
    coordinates: { latitude: 61.0052, longitude: 24.4493 },
    sourceUrl: prisonPage("vanajan-ja-ojoisten-vankila-ojoisten-toimipaikka"),
  },
  {
    id: "vantaa",
    name: "Vantaan vankila",
    address: "Siltaniitynkuja 2, 01260 Vantaa",
    coordinates: { latitude: 60.2884, longitude: 25.0976 },
    sourceUrl: prisonPage("vantaan-vankila"),
  },
  {
    id: "vilppula",
    name: "Vilppulan vankila",
    address: "Kotiniementie 67, 35700 Vilppula",
    coordinates: { latitude: 62.0406, longitude: 24.448 },
    sourceUrl: prisonPage("vilppulan-vankila"),
  },
  {
    id: "ylitornio",
    name: "Ylitornion vankila",
    address: "Alkkulanraitti 11, 95600 Ylitornio",
    coordinates: { latitude: 66.2914, longitude: 23.7107 },
    sourceUrl: prisonPage("ylitornion-vankila"),
  },
];

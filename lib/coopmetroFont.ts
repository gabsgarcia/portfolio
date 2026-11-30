import { Overpass } from "next/font/google";

// Overpass descends from Highway Gothic, the lettering of road signs. It carries the
// whole page: the road-sign hero, the headings and the reading text.
export const coopSans = Overpass({
  subsets: ["latin"],
  weight: ["400", "600", "800", "900"],
  variable: "--font-coop",
  display: "swap",
});

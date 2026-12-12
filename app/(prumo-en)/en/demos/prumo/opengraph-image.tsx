import { copy } from "@/content/prumo";
import { ogSize } from "@/lib/og";
import { renderPrumoOg } from "@/lib/prumoOg";

export const size = ogSize;
export const contentType = "image/png";
export const alt = copy.en.metaDescription;

export default function Image() {
  return renderPrumoOg("en");
}

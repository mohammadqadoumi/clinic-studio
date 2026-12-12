import { notFound } from "next/navigation";

// Catches any address that doesn't match a real page (e.g. /en/abc)
// and shows the "page not found" screen inside the normal layout.
export default function CatchAll() {
  notFound();
}

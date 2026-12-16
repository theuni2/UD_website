import { notFound } from "next/navigation";

// Catches unknown addresses under /thailand/{locale} so they show the localized 404.
export const dynamicParams = true;

export default function Page() {
  notFound();
}

import { redirect } from "next/navigation";
import { DEFAULT_LOCALE, href } from "@/thailand/config";

export default function Page() {
  redirect(href(DEFAULT_LOCALE));
}

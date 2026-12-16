"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getDictionary, href } from "@/thailand/config";

export default function NotFound() {
  const { locale } = useParams();
  const { notFound: t } = getDictionary(locale);

  return (
    <section className="pagehead wrap">
      <span className="sun pagehead__sun" aria-hidden="true" />
      <h1 className="display">{t.title}</h1>
      <p className="lede">{t.body}</p>
      <Link className="btn btn--gold" href={href(locale)}>{t.button}</Link>
    </section>
  );
}

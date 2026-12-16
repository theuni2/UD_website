import { buildMetadata, getDictionary } from "@/thailand/config";

// Draft wording: needs review under Thailand's PDPA before launch, so keep it out of search.
export async function generateMetadata({ params }) {
  return { ...buildMetadata((await params).locale, "privacy", "/privacy"), robots: { index: false, follow: true } };
}

export default async function PrivacyPage({ params }) {
  const { privacyPage: p } = getDictionary((await params).locale);

  return (
    <article className="legal wrap">
      <h1 className="display">{p.title}</h1>
      {p.sections.map(({ h, p: text }) => (
        <section key={h}><h2>{h}</h2><p>{text}</p></section>
      ))}
    </article>
  );
}

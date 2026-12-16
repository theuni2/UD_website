import ContactForm from "@/thailand/components/ContactForm";
import { CONTACT, buildMetadata, getDictionary } from "@/thailand/config";

export async function generateMetadata({ params }) {
  return buildMetadata((await params).locale, "contact", "/contact");
}

export default async function ContactPage({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale);
  const p = t.contactPage;
  const services = [...t.services.items, ...t.programmes.items].map(({ id, name }) => [id, name]);

  return (
    <section className="contact wrap">
      <div className="contact__intro">
        <span className="sun contact__sun" aria-hidden="true" />
        <h1 className="display">{p.title}</h1>
        <p className="lede">{p.intro}</p>
        <div className="contact__direct">
          <h2>{p.direct}</h2>
          <p>{p.email}<a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
          <p>{p.phone}<a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p>
          <a className="link" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">{p.community}</a>
        </div>
      </div>
      <ContactForm locale={locale} t={p.form} services={services} />
    </section>
  );
}

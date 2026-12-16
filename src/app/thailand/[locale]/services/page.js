import Image from "next/image";
import Link from "next/link";
import Cta from "@/thailand/components/Cta";
import { buildMetadata, getDictionary, href } from "@/thailand/config";

const PHOTOS = {
  counselling: "/images/conselling.jpg",
  profile: "/images/profilebuilding.jpg",
  tests: "/images/service_3.jpg",
  psychometric: "/images/four.png",
  essays: "/images/five.png",
  interview: "/images/six.png",
};

export async function generateMetadata({ params }) {
  return buildMetadata((await params).locale, "services", "/services");
}

export default async function ServicesPage({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale);
  const p = t.servicesPage;

  return (
    <>
      <section className="pagehead wrap">
        <span className="sun pagehead__sun" aria-hidden="true" />
        <h1 className="display">{p.title}</h1>
        <p className="lede">{p.intro}</p>
      </section>

      <div className="offer wrap">
        {t.services.items.map(({ id, name, text }, index) => (
          <article key={id} id={id}>
            <div className="offer__photo reveal">
              <Image src={PHOTOS[id]} alt="" fill priority={index === 0} sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="offer__text">
              <h2 className="title">{name}</h2>
              <p className="lede">{text}</p>
              <Link className="link" href={href(locale, `/contact?service=${id}`)}>
                {t.services.enquire}<span className="sr-only">: {name}</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <section className="postgrad">
        <div className="wrap">
          <div>
            <h2 className="title">{p.postgradTitle}</h2>
            <p>{p.postgradBody}</p>
          </div>
          <dl>
            {p.postgrad.map(({ name, text }) => (
              <div key={name}><dt className="display">{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="process wrap">
        <h2 className="title">{p.processTitle}</h2>
        <ol>
          {p.process.map(({ name, text }) => (
            <li key={name} className="reveal"><h3>{name}</h3><p>{text}</p></li>
          ))}
        </ol>
      </section>

      <section className="faq wrap">
        <h2 className="title">{p.faqTitle}</h2>
        <div>
          {p.faq.map(({ q, a }) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <Cta locale={locale} t={t.cta} />
    </>
  );
}

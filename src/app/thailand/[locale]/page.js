import Image from "next/image";
import Link from "next/link";
import Cta from "@/thailand/components/Cta";
import Destinations from "@/thailand/components/Destinations";
import { buildMetadata, getDictionary, href } from "@/thailand/config";

export async function generateMetadata({ params }) {
  return buildMetadata((await params).locale, "home");
}

export default async function HomePage({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale);

  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <h1 className="display">{t.hero.title}</h1>
          <p className="lede">{t.hero.body}</p>
          <div className="actions">
            <Link className="btn btn--gold" href={href(locale, "/contact")}>{t.hero.primary}</Link>
            <Link className="link" href={href(locale, "/services")}>{t.hero.secondary}</Link>
          </div>
        </div>
        <div className="hero__art">
          <span className="sun hero__sun" aria-hidden="true" />
          <div className="hero__main">
            <Image src="/thailand/oxford.jpg" alt={t.hero.altMain} fill priority sizes="(max-width: 900px) 100vw, 55vw" />
          </div>
          <div className="hero__small">
            <Image src="/thailand/bangkok.jpg" alt={t.hero.altSmall} fill priority sizes="(max-width: 900px) 45vw, 20vw" />
          </div>
        </div>
      </section>

      <section className="admits wrap">
        <h2>{t.admits.title}</h2>
        <ul lang="en">{t.admits.list.map((name) => <li key={name}>{name}</li>)}</ul>
      </section>

      <section className="threecs wrap">
        <div className="threecs__intro">
          <h2 className="title">{t.threeCs.title}</h2>
          <p className="lede">{t.threeCs.body}</p>
        </div>
        <dl className="threecs__list">
          {t.threeCs.items.map(({ name, text }) => (
            <div key={name} className="reveal">
              <dt className="display">{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="services">
        <div className="services__photo">
          <div>
            <Image src="/images/four.png" alt={t.services.imageAlt} fill sizes="(max-width: 900px) 100vw, 45vw" />
          </div>
        </div>
        <div className="services__text">
          <h2 className="title">{t.services.title}</h2>
          <ul>
            {t.services.items.map(({ id, name, short }) => (
              <li key={id}>
                <Link href={href(locale, `/services#${id}`)}>
                  <strong>{name}</strong>
                  <span>{short}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="link" href={href(locale, "/services")}>{t.services.all}</Link>
        </div>
      </section>

      <section className="promise">
        <div className="wrap reveal">
          <h2 className="display">{t.promise.title}</h2>
          <p>{t.promise.body}</p>
        </div>
      </section>

      <section className="programmes wrap" id="programmes">
        <div className="programmes__head">
          <h2 className="title">{t.programmes.title}</h2>
          <p className="lede">{t.programmes.body}</p>
        </div>
        <div className="programmes__photo">
          <Image src="/thailand/library.jpg" alt={t.programmes.imageAlt} fill sizes="(max-width: 900px) 100vw, 36vw" />
        </div>
        <div className="programmes__list">
          {t.programmes.items.map(({ id, name, text }) => (
            <article key={id} className="reveal">
              <h3 lang="en">{name}</h3>
              <p>{text}</p>
              <Link className="link" href={href(locale, `/contact?service=${id}`)}>
                {t.programmes.enquire}<span className="sr-only"> {name}</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="founder">
        <div className="wrap founder__grid">
          <p className="founder__name display" aria-hidden="true">Ananya</p>
          <div className="founder__photo">
            <Image src="/images/founderpic.webp" alt={t.founder.alt} width={2400} height={3600} sizes="(max-width: 900px) 90vw, 42vw" />
          </div>
          <div className="founder__text">
            <h2 className="title">{t.founder.title}</h2>
            <p>{t.founder.body}</p>
            <p className="founder__sign"><strong>{t.founder.name}</strong>{t.founder.role}</p>
            <Link className="link" href={href(locale, "/about")}>{t.founder.link}</Link>
          </div>
        </div>
      </section>

      <Destinations t={t.destinations} />

      <section className="quotes wrap">
        <h2 className="title">{t.quotes.title}</h2>
        <div className="quotes__grid">
          {t.quotes.items.map(({ text, by }) => (
            <figure key={by} className="reveal">
              <blockquote>{text}</blockquote>
              <figcaption>{by}</figcaption>
            </figure>
          ))}
        </div>
        <p className="quotes__note">{t.quotes.note}</p>
      </section>

      <Cta locale={locale} t={t.cta} />
    </>
  );
}

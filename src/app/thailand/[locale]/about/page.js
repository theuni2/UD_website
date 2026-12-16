import Image from "next/image";
import Cta from "@/thailand/components/Cta";
import { buildMetadata, getDictionary } from "@/thailand/config";

const PORTRAITS = ["/images/headshot.jpg", "/images/Ishita.png", "/images/spencer.png"];

export async function generateMetadata({ params }) {
  return buildMetadata((await params).locale, "about", "/about");
}

export default async function AboutPage({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale);
  const p = t.aboutPage;

  return (
    <>
      <section className="pagehead wrap">
        <span className="sun pagehead__sun" aria-hidden="true" />
        <h1 className="display">{p.title}</h1>
        <p className="lede">{p.intro}</p>
      </section>

      <div className="aboutphoto">
        <Image src="/thailand/graduates.jpg" alt="" fill priority sizes="100vw" />
      </div>

      <section className="figures wrap">
        {p.figures.map(({ value, text }) => (
          <p key={value}><strong className="display">{value}</strong>{text}</p>
        ))}
      </section>

      <section className="team wrap">
        <h2 className="title">{p.teamTitle}</h2>
        <div className="team__grid">
          {p.team.map(({ name, role, text }, index) => (
            <article key={name} className="reveal">
              <div><Image src={PORTRAITS[index]} alt={name} fill sizes="(max-width: 700px) 100vw, 33vw" /></div>
              <h3 lang="en">{name}</h3>
              <p className="team__role">{role}</p>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="values">
        <div className="wrap">
          <h2 className="title">{p.valuesTitle}</h2>
          <dl>
            {p.values.map(({ name, text }) => (
              <div key={name}><dt className="display">{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <Cta locale={locale} t={t.cta} />
    </>
  );
}

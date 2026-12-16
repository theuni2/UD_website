import Image from "next/image";
import Link from "next/link";
import { href } from "../config";

export default function Cta({ locale, t }) {
  return (
    <section className="cta">
      <Image src="/thailand/lake.jpg" alt="" fill sizes="100vw" className="cta__img" />
      <div className="wrap cta__inner">
        <h2 className="display">{t.title}</h2>
        <p>{t.body}</p>
        <Link className="btn btn--gold" href={href(locale, "/contact")}>{t.button}</Link>
      </div>
    </section>
  );
}

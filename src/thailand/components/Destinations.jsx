"use client";

import Image from "next/image";
import { useState } from "react";

export default function Destinations({ t }) {
  const [active, setActive] = useState(0);
  // Photographs are only requested once their country has been chosen.
  const [seen, setSeen] = useState([0]);

  const show = (index) => {
    setActive(index);
    setSeen((prev) => (prev.includes(index) ? prev : [...prev, index]));
  };

  return (
    <section className="destinations wrap" id="destinations">
      <div className="destinations__stage">
        {seen.map((index) => {
          const { id, alt } = t.list[index];
          return (
            <Image
              key={id}
              src={`/thailand/${id}.jpg`}
              alt={index === active ? alt : ""}
              aria-hidden={index !== active}
              fill
              sizes="(max-width: 900px) 100vw, 55vw"
              className={index === active ? "is-active" : ""}
            />
          );
        })}
      </div>
      <div className="destinations__text">
        <h2 className="title">{t.title}</h2>
        <p className="lede">{t.body}</p>
        <ul>
          {t.list.map(({ id, name }, index) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={index === active}
                onClick={() => show(index)}
                onFocus={() => show(index)}
                onPointerEnter={(e) => e.pointerType === "mouse" && show(index)}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

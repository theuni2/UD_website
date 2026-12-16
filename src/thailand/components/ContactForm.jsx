"use client";

import emailjs from "@emailjs/browser";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { href } from "../config";

// Values sent to the CRM stay in English and match the options used by the main site.
const CRM_SERVICE = {
  counselling: "College Admissions",
  profile: "Profile Building",
  tests: "Test Preparation",
  psychometric: "Psychometric Test",
  essays: "College Admissions",
  interview: "College Admissions",
  passion: "Passion Project Accelerator",
  research: "Research Accelerator",
  shadowship: "Shadowship",
  writing: "Writing Competition",
  boarding: "Boarding School Admissions",
  postgrad: "College Admissions",
  other: "Other",
};

const CRM_STAGE = {
  lower: "Lower secondary (M.1-M.3)",
  upper: "Upper secondary (M.4-M.6)",
  uni: "University student",
  work: "Graduate / working professional",
};

// Same public Zoho web-to-lead and EmailJS identifiers as the main site's contact form.
const ZOHO_URL = "https://crm.zoho.in/crm/WebToLeadForm";
const ZOHO_KEYS = {
  xnQsjsdp: "700024531e8bd49eeda61842c35ade4a3f32c8cb97adeb74c03e50b09bf95327",
  xmIwtLD: "f930a1a23f5cf33381249dddf1fc60174c3c29e053c313e792d26550746d4daebf906ad47d4b0104446d4bf6100f10c5",
  actionType: "TGVhZHM=",
  returnURL: "null",
};

async function sendLead(v, locale) {
  const source = `Thailand website (${locale.toUpperCase()})`;
  const isPostgrad = v.stage === "uni" || v.stage === "work";

  const lead = new FormData();
  Object.entries({
    ...ZOHO_KEYS,
    Company: "Uni Discovery",
    "Lead Status": "New Lead",
    "Lead Source": source,
    "First Name": v.firstName,
    "Last Name": v.lastName,
    Email: v.email,
    Phone: v.phone,
    LEADCF4: v.school,
    LEADCF3: CRM_STAGE[v.stage],
    LEADCF2: CRM_SERVICE[v.service],
  }).forEach(([key, value]) => lead.append(key, value));

  // Zoho does not send CORS headers, so its response cannot be read. EmailJS is
  // the delivery we can confirm, and it decides whether the visitor sees success.
  const crm = fetch(ZOHO_URL, { method: "POST", mode: "no-cors", body: lead }).catch((error) =>
    console.warn("Zoho lead was not delivered", error)
  );
  const email = emailjs.send(
    "service_dss4hbr",
    "template_vgt8laj",
    {
      first_name: v.firstName,
      last_name: v.lastName,
      email: v.email,
      phone: v.phone,
      school: v.school,
      undergrad_grade: isPostgrad ? "N/A" : CRM_STAGE[v.stage],
      masters_work_ex: isPostgrad ? CRM_STAGE[v.stage] : "N/A",
      service: `${CRM_SERVICE[v.service]} [${v.service}] via ${source}`,
    },
    "pKw9md76NO9BmXPcI"
  );
  await Promise.all([email, crm]);
}

function validate(v, e) {
  const errors = {};
  for (const name of ["firstName", "lastName", "school"]) if (!v[name]) errors[name] = e.required;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) errors.email = e.email;
  if (!/^\+[1-9]\d{7,14}$/.test(v.phone)) errors.phone = e.phone;
  if (!v.stage) errors.stage = e.select;
  if (!v.service) errors.service = e.select;
  if (!v.consent) errors.consent = e.consent;
  return errors;
}

export default function ContactForm({ locale, t, services }) {
  const form = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  // Arriving from "Ask about this" preselects that service.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (wanted in CRM_SERVICE && form.current) form.current.elements.service.value = wanted;
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const values = Object.fromEntries(new FormData(form.current));
    for (const key in values) values[key] = values[key].trim();
    // Accept Thai local numbers such as 081 234 5678 as well as +66.
    values.phone = values.phone.replace(/[\s().-]/g, "").replace(/^0(?=[689]\d{8}$)/, "+66").replace(/^\+660/, "+66");

    const found = validate(values, t.errors);
    setErrors(found);
    const first = Object.keys(found).length
      ? [...form.current.elements].find((field) => found[field.name])
      : null;
    if (first) return first.focus();

    setStatus("sending");
    try {
      await sendLead(values, locale);
      setStatus("sent");
    } catch (error) {
      console.warn("Contact request failed", error);
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="form__done" role="status">
        <h2 className="title">{t.successTitle}</h2>
        <p className="lede">{t.successBody}</p>
        <button type="button" className="link" onClick={() => setStatus("idle")}>{t.again}</button>
      </div>
    );
  }

  const aria = (name) => ({
    id: name,
    name,
    "aria-required": true,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: () => errors[name] && setErrors(({ [name]: _, ...rest }) => rest),
  });
  const error = (name) => errors[name] && <p className="field__error" id={`${name}-error`}>{errors[name]}</p>;
  const input = (name, props) => (
    <div className="field">
      <label htmlFor={name}>{t[name]}</label>
      <input {...aria(name)} {...props} />
      {error(name)}
    </div>
  );
  const select = (name, options) => (
    <div className="field">
      <label htmlFor={name}>{t[name]}</label>
      <select {...aria(name)} defaultValue="">
        <option value="" disabled>{t.choose}</option>
        {options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      {error(name)}
    </div>
  );

  return (
    <form ref={form} className="form" onSubmit={onSubmit} noValidate>
      {input("firstName", { autoComplete: "given-name" })}
      {input("lastName", { autoComplete: "family-name" })}
      {input("email", { type: "email", autoComplete: "email" })}
      {input("phone", { type: "tel", autoComplete: "tel", placeholder: "+66 81 234 5678" })}
      {input("school", { autoComplete: "organization" })}
      {select("stage", Object.entries(t.stages))}
      {select("service", [...services, ["boarding", t.boarding], ["postgrad", t.postgrad], ["other", t.other]])}
      <div className="field field--consent">
        <label>
          <input type="checkbox" {...aria("consent")} />
          <span>
            {t.consentBefore}{" "}
            <Link href={href(locale, "/privacy")} target="_blank">{t.consentLink}</Link>
            {t.consentAfter}
          </span>
        </label>
        {error("consent")}
      </div>
      <div className="form__submit">
        <button type="submit" className="btn btn--gold" aria-disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.submit}
        </button>
        <p role="alert" className="field__error">{status === "failed" ? t.failure : ""}</p>
      </div>
    </form>
  );
}

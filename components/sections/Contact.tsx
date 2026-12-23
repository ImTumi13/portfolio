"use client";

import { useState } from "react";
import { Arrow } from "../Marks";

import { email, socials } from "@/data/contact";

export default function Contact() {
  const [status, setStatus] = useState("");
  function prepareEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(fields.get("service")));
    const body = [
      "Dear Lase,",
      "",
      fields.get("message"),
      fields.get("date") && `Preferred date: ${fields.get("date")}`,
      "",
      fields.get("name"),
      `Reply to: ${fields.get("email")}`,
    ].filter(line => line !== null).join("\r\n");
    window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied!");
    } catch {
      setStatus("Select the address to copy it");
    }
    setTimeout(() => setStatus(""), 2800);
  }
  return (
    <section className="chapter contact" id="contact">
      <p className="chapter-label">Contact</p>
      <h2>Let’s <em>talk.</em></h2>
      <form className="letter paper" onSubmit={prepareEmail} aria-label="Email enquiry">
        <p>Dear Lase,</p>
        <label>My name<input name="name" autoComplete="name" maxLength={80} required /></label>
        <label>My email<input name="email" type="email" autoComplete="email" required /></label>
        <label>I’m interested in
          <select name="service" required defaultValue="">
            <option disabled value="">Choose a service</option>
            <option>Nail enquiry</option>
            <option>App design</option>
            <option>Website design</option>
            <option>Brand identity</option>
            <option>Dashboard design</option>
            <option>Something else</option>
          </select>
        </label>
        <label>Preferred date (optional)<input name="date" type="date" /></label>
        <label className="message">My message<textarea name="message" rows={3} maxLength={750} required /></label>
        <small>Review and send the draft in your email app. You can also email me directly below.</small>
        <button className="button solid" type="submit">Open email draft <Arrow /></button>
        <div className="seal" aria-hidden="true">L</div>
      </form>
      <div className="sign-off">
        <div className="email-line">
          <a href={`mailto:${email}`}>{email}</a>
          <button aria-label="Copy email address" onClick={copyEmail} title="Copy email address">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <rect x="8" y="8" width="12" height="13" rx="2.5"/><path d="M15 5q0-2-2-2H5q-2 0-2 2v9q0 2 2 2"/>
            </svg>
          </button>
          <span role="status">{status}</span>
        </div>
        <ul>
          {socials.map(({ name, href }) => (
            <li key={name}><a className="inline-link" href={href} target="_blank" rel="noreferrer">{name} <Arrow /></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

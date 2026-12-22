"use client";

import { useState } from "react";
import { Arrow } from "../Marks";

const email = "tumininu1305@gmail.com";

export default function Contact() {
  const [status, setStatus] = useState("");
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
      <h2>Let’s make something<br/><em>worth using.</em></h2>
      <a className="button solid" href={`mailto:${email}`}>Say hi to ImLase <Arrow /></a>
      <div className="sign-off">
        <div className="email-line">
          <span>{email}</span>
          <button aria-label="Copy email address" onClick={copyEmail} title="Copy email address">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <rect x="8" y="8" width="12" height="13" rx="2.5"/><path d="M15 5q0-2-2-2H5q-2 0-2 2v9q0 2 2 2"/>
            </svg>
          </button>
          <span role="status">{status}</span>
        </div>
        <a className="inline-link" href="https://github.com/ImTumi13" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
      </div>
      <div className="seal" aria-hidden="true">I</div>
    </section>
  );
}

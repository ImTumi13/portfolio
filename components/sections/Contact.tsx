"use client";

import { useState, type FormEvent } from "react";

const CONTACT_LINKS = [
  {
    label: "tumininu1305@gmail.com",
    href: "mailto:tumininu1305@gmail.com",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate a send — wire to your API/Email service here.
    await new Promise((r) => setTimeout(r, 700));
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left: Heading + contact methods */}
          <div>
            <p className="eyebrow">Get In Touch</p>
            <h2 className="font-serif-display text-[48px] md:text-[64px] leading-[1.02] mt-4">
              Let&apos;s work <br />
              <span className="italic">together.</span>
            </h2>
            <p className="text-muted text-[15.5px] leading-[1.75] max-w-md mt-6">
              Have a project in mind or just want to say hi? Drop me a message
              and I&apos;ll get back to you within 24 hours.
            </p>

            <div className="mt-8 space-y-3">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="flex items-center gap-3 text-[14px] text-white hover:text-accent transition-colors group"
                >
                  <span className="w-9 h-9 rounded-full border border-line-strong flex items-center justify-center group-hover:border-accent transition-colors">
                    {link.icon}
                  </span>
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            <Field
              label="Your Name"
              name="name"
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
            />
            <Field
              label="Your Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />
            <Field
              label="Message"
              name="message"
              rows={5}
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={handleChange}
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full pill pill-primary !py-4 !text-[15px] justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" ? (
                "Sending..."
              ) : status === "sent" ? (
                "Message Sent ✓"
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  Send Message
                </>
              )}
            </button>

            {status === "sent" && (
              <p className="text-[13px] text-muted text-center">
                Thanks — I&apos;ll reply within 24 hours.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  placeholder?: string;
  rows?: number;
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  rows,
}: FieldProps) {
  const isTextarea = typeof rows === "number";
  const sharedClass =
    "w-full bg-transparent border-b border-line py-3 text-white placeholder:text-muted-3 focus:border-white outline-none transition-colors resize-none";

  return (
    <div>
      <label
        htmlFor={name}
        className="block text-[11px] uppercase tracking-[0.22em] text-muted font-mono mb-3"
      >
        {label}
      </label>
      {isTextarea ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          required
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={sharedClass}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={sharedClass}
        />
      )}
    </div>
  );
}
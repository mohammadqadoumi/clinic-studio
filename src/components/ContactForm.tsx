"use client";

// The contact form. It does NOT send data to a server:
// it opens WhatsApp with the visitor's message already written,
// so nothing is stored and no backend is needed.
import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

type Labels = {
  name: string;
  clinic: string;
  message: string;
  send: string;
  note: string;
  messageIntro: string;
};

export default function ContactForm({ labels }: { labels: Labels }) {
  const [name, setName] = useState("");
  const [clinic, setClinic] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = [labels.messageIntro, "", `${labels.name}: ${name}`, `${labels.clinic}: ${clinic}`, "", message].join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  const input =
    "mt-1.5 w-full rounded-xl border border-brand-100 px-4 py-2.5 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block text-sm font-medium text-brand-900">
        {labels.name}
        <input required value={name} onChange={(e) => setName(e.target.value)} className={input} autoComplete="name" />
      </label>
      <label className="block text-sm font-medium text-brand-900">
        {labels.clinic}
        <input required value={clinic} onChange={(e) => setClinic(e.target.value)} className={input} />
      </label>
      <label className="block text-sm font-medium text-brand-900">
        {labels.message}
        <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className={input} />
      </label>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white hover:brightness-95"
      >
        <WhatsAppIcon />
        {labels.send}
      </button>
      <p className="text-xs text-muted">{labels.note}</p>
    </form>
  );
}

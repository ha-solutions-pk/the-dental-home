"use client";

import { useRef, useState } from "react";
import { CheckCircleIcon, ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";
import { clinic, serviceGroups } from "@/lib/content";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function buildWhatsAppUrl(
  name: string,
  phone: string,
  service: string,
  day: string,
  message: string,
): string {
  const lines = [
    "Assalam-o-Alaikum, I'd like to book an appointment at The Dental Home.",
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Treatment: ${service}`,
    `Preferred day: ${day}`,
  ];
  if (message.trim().length > 0) lines.push(`Details: ${message.trim()}`);
  return `https://wa.me/923042727277?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function BookForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(serviceGroups[0].title);
  const [day, setDay] = useState("Monday");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [done, setDone] = useState(false);
  const [waUrl, setWaUrl] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (phone.replace(/\D/g, "").length < 10)
      next.phone = "Please enter a phone number we can reach you on.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      // Focus the first field with an error, so keyboard users land on it.
      if (next.name) nameRef.current?.focus();
      else phoneRef.current?.focus();
      return;
    }
    const url = buildWhatsAppUrl(name, phone, service, day, message);
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setDone(true);
  };

  if (done) {
    return (
      <div
        className="rounded-2xl border border-plum-200 bg-plum-50 p-6 sm:p-8"
        role="status"
      >
        <CheckCircleIcon
          className="h-10 w-10 text-plum-700"
          aria-hidden="true"
        />
        <h3 className="mt-3 text-xl font-bold text-plum-800">
          Thanks, {name.trim()} — your request is ready in WhatsApp.
        </h3>
        <p className="mt-2 text-slate-600">
          We opened WhatsApp with your appointment details filled in — a{" "}
          {day.toLowerCase()} appointment for {service.toLowerCase()}. Press
          send in WhatsApp and the clinic will confirm your time. If the
          WhatsApp window did not open, use the button below.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-3 font-bold text-white transition-colors hover:bg-[#1eb856]"
          >
            <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
            Open WhatsApp again
          </a>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setName("");
              setPhone("");
              setMessage("");
            }}
            className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-plum-800 px-6 py-3 font-bold text-plum-800 transition-colors hover:bg-plum-50"
          >
            Make another request
          </button>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Preview site — the form opens WhatsApp on your phone; nothing is
          stored on this website.
        </p>
      </div>
    );
  }

  const inputCls =
    "mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-ink placeholder:text-slate-400 focus:border-plum-700 focus:outline-none focus:ring-2 focus:ring-plum-700/30";
  const labelCls = "block text-sm font-semibold text-ink";

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-name" className={labelCls}>
            Your name
          </label>
          <input
            id="bk-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ayesha Khan…"
            value={name}
            onChange={(e) => setName(e.target.value)}
            ref={nameRef}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "bk-name-err" : undefined}
            className={inputCls}
          />
          {errors.name && (
            <p id="bk-name-err" className="mt-1.5 text-sm font-medium text-honey-dark">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="bk-phone" className={labelCls}>
            Phone number
          </label>
          <input
            id="bk-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="03XX XXXXXXX…"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            ref={phoneRef}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "bk-phone-err" : undefined}
            className={inputCls}
          />
          {errors.phone && (
            <p id="bk-phone-err" className="mt-1.5 text-sm font-medium text-honey-dark">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-service" className={labelCls}>
            What do you need?
          </label>
          <select
            id="bk-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={`${inputCls} bg-white`}
          >
            {serviceGroups.map((g) => (
              <option key={g.title} value={g.title}>
                {g.title}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet — I need advice</option>
          </select>
        </div>
        <div>
          <label htmlFor="bk-day" className={labelCls}>
            Preferred day
          </label>
          <select
            id="bk-day"
            name="day"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className={`${inputCls} bg-white`}
          >
            {DAYS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="bk-message" className={labelCls}>
          Anything we should know? <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <textarea
          id="bk-message"
          name="message"
          rows={3}
          placeholder="e.g. Toothache on the upper left, nervous about the dentist…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputCls}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-honey px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-honey-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2"
        >
          Request my appointment
        </button>
        <a
          href={clinic.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-plum-800 px-6 py-3 font-bold text-plum-800 transition-colors hover:bg-plum-50"
        >
          <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
          Or WhatsApp {clinic.phoneDisplay}
        </a>
      </div>
      <p className="text-sm text-slate-500">
        No payment needed to book. Your request opens in WhatsApp — the
        clinic confirms your time there.
      </p>
    </form>
  );
}

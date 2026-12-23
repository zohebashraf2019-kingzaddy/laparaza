"use client";
import { useEffect, useRef, useState } from "react";
import type { Locale, Messages } from "@/lib/i18n";
import { rules, validate, type FieldError, type Kind } from "@/lib/inquiry";

type Labels = Messages["form"];

export function InquiryForm({ kind, locale, t }: { kind: Kind; locale: Locale; t: Labels }) {
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, FieldError>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "notConfigured" | "rate" | "failed">("idle");
  useEffect(() => { if (state === "sent") done.current?.focus(); }, [state]);

  const read = () => Object.fromEntries(new FormData(form.current!).entries()) as Record<string, string>;
  const show = (e: Record<string, FieldError>) => {
    setErrors(e);
    const first = Object.keys(rules[kind]).find((k) => e[k]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (state === "sending") return;
    const data = read();
    const e = validate(kind, data);
    setState("idle");
    show(e);
    if (Object.keys(e).length) return;
    setState("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, kind, locale }),
      });
      const out = (await res.json().catch(() => ({}))) as { code?: string; errors?: Record<string, FieldError> };
      if (res.ok && out.code === "ok") return setState("sent");
      if (out.code === "invalid" && out.errors) { setState("idle"); return show(out.errors); }
      setState(out.code === "notConfigured" || out.code === "rate" ? out.code : "failed");
    } catch { setState("failed"); }
  }

  if (state === "sent")
    return (
      <div ref={done} tabIndex={-1} role="status" className="border-l-8 border-agave bg-ivory p-7">
        <h3 className="h-md">{t.sentTitle}</h3><p className="mt-2">{kind === "catering" ? t.sentRequest : t.sent}</p>
      </div>
    );

  const field = (name: string, label: string, el: "input" | "textarea" | "select" = "input", extra: Record<string, unknown> = {}, options?: Record<string, string>) => {
    const err = errors[name], id = `${kind}-${name}`, required = rules[kind][name].required;
    const props = {
      id, name, className: "field", "aria-invalid": err ? true : undefined, "aria-required": required || undefined,
      "aria-describedby": err ? `${id}-e` : undefined,
      onChange: () => { if (err) setErrors(({ [name]: _, ...rest }) => rest); }, ...extra,
    };
    return (
      <div className={el === "textarea" ? "sm:col-span-2" : ""}>
        <label htmlFor={id} className="mb-1.5 block font-bold">{label}{!required && <span className="font-normal text-walnut"> ({t.optional})</span>}</label>
        {el === "textarea" ? <textarea rows={4} {...props} />
          : el === "select" ? <select defaultValue="" {...props}><option value="" disabled>{t.choose}</option>{Object.entries(options!).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
          : <input type="text" {...props} />}
        {err && <p id={`${id}-e`} className="mt-1.5 font-bold text-[#a11431]">{t.errors[err]}</p>}
      </div>
    );
  };
  const problem = state === "notConfigured" || state === "rate" || state === "failed" ? t[state] : Object.keys(errors).length ? t.summary : null;

  return (
    <form ref={form} onSubmit={submit} noValidate className="on-light grid gap-x-6 gap-y-5 sm:grid-cols-2">
      {field("name", t.name, "input", { autoComplete: "name" })}
      {field("email", t.email, "input", { type: "email", autoComplete: "email" })}
      {field("phone", t.phone, "input", { type: "tel", autoComplete: "tel" })}
      {kind === "contact" ? field("message", t.message, "textarea") : <>
        {field("eventType", t.eventType)}
        {field("eventDate", t.eventDate, "input", { type: "date" })}
        {field("guests", t.guests, "input", { type: "number", min: 1, inputMode: "numeric" })}
        {field("service", t.service, "select", {}, t.serviceOptions)}
        {field("location", t.location)}
        {field("contactBy", t.contactBy, "select", {}, t.contactOptions)}
        {field("budget", t.budget)}
        {field("dietary", t.dietary, "textarea", { rows: 2 })}
        {field("details", t.details, "textarea")}
      </>}
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2">
        <p role="alert" className={problem ? "mb-4 border-l-8 border-rosa bg-ivory p-4 font-bold" : ""}>{problem}</p>
        <button type="submit" className="btn btn-rosa w-full sm:w-auto">{state === "sending" ? t.sending : kind === "catering" ? t.sendRequest : t.sendMessage}</button>
      </div>
    </form>
  );
}

"use client";

import { useId, useState, type FormEvent } from "react";
import type { Dictionary } from "@/lib/dictionaries/pt";
import { FORMSPREE_ENDPOINT } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ArrowRight, CheckIcon } from "@/components/ui/icons";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "peer w-full rounded-none border-0 border-b border-white/12 bg-transparent px-0 pt-2 pb-3 text-base text-fg placeholder:text-fg-faint transition-colors focus:border-violet-bright focus:outline-none focus-visible:outline-none";

export function ContactForm({ labels }: { labels: Dictionary["contact"]["form"] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [topic, setTopic] = useState(labels.topics[0]);
  const id = useId();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setTopic(labels.topics[0]);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="panel-in flex min-h-[420px] flex-col items-start justify-center" role="status">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-mint/12 text-mint">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="mt-6 text-3xl font-medium tracking-[-0.035em]">{labels.successTitle}</h3>
        <p className="mt-3 max-w-sm leading-relaxed text-fg-muted">{labels.successText}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 text-sm text-fg-muted underline decoration-white/20 underline-offset-4 transition-colors hover:text-fg"
        >
          {labels.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-8" aria-describedby={`${id}-privacy`}>
      <h3 className="text-xl font-medium tracking-[-0.02em]">{labels.title}</h3>

      <fieldset>
        <legend className="eyebrow mb-3">{labels.topic}</legend>
        <div className="flex flex-wrap gap-2">
          {labels.topics.map((option) => (
            <label key={option} className="cursor-pointer">
              <input
                type="radio"
                name="assunto"
                value={option}
                checked={topic === option}
                onChange={() => setTopic(option)}
                className="peer sr-only"
              />
              <span className="inline-flex rounded-full border border-white/12 px-3.5 py-1.5 text-sm text-fg-muted transition-colors peer-checked:border-violet-bright peer-checked:bg-violet peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-violet-soft hover:text-fg">
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="eyebrow">
            {labels.name}
          </label>
          <input id={`${id}-name`} name="nome" required autoComplete="name" placeholder={labels.namePlaceholder} className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="eyebrow">
            {labels.email}
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={labels.emailPlaceholder}
            className={field}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="eyebrow">
          {labels.message}
        </label>
        <textarea
          id={`${id}-message`}
          name="mensagem"
          required
          rows={5}
          placeholder={labels.messagePlaceholder}
          className={cn(field, "resize-none")}
          data-lenis-prevent=""
        />
      </div>

      {/* Honeypot for bots (Formspree convention). */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${id}-privacy`} className="max-w-xs text-xs leading-relaxed text-fg-subtle">
          {labels.privacy}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-fg pr-5 pl-6 text-[0.9375rem] font-medium text-ink-950 transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? labels.sending : labels.submit}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </div>

      {status === "error" ? (
        <p role="alert" className="rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-sm text-red-200">
          {labels.error}
        </p>
      ) : null}
    </form>
  );
}

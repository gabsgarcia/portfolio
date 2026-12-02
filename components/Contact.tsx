"use client";

// The contact pop-up. Every "talk to me" button on the site opens it with a message that fits
// where the visitor was (home, a case study, a Lab experiment), so WhatsApp opens with the text
// already typed. Same pattern as the Coopmetro concept (a native <dialog> with two choices),
// dressed in the portfolio's own colours.
//
// Email has a second step: a plain mailto link does nothing on a computer with no email app set
// up (most people use Gmail or Outlook in the browser), so the visitor picks where they write from.
//
// Buttons are real links to the contact section, so without JavaScript (or with a middle click)
// they still land somewhere useful.

import { useEffect, useId, useRef, useState } from "react";
import {
  dict,
  EMAIL,
  gmailHref,
  homePath,
  mailHref,
  outlookHref,
  WHATSAPP_DISPLAY,
  whatsappHref,
  type Lang,
} from "@/lib/i18n";

const OPEN_EVENT = "gg-contact";

type Step = "choose" | "email";
type Topic = { message: string; subject: string; step: Step };

export function ContactButton({
  lang,
  message,
  subject,
  start = "choose",
  className,
  children,
}: {
  lang: Lang;
  message?: string;
  subject?: string;
  /** "email" opens straight on the email choices (for buttons that already say "email"). */
  start?: Step;
  className?: string;
  children: React.ReactNode;
}) {
  const t = dict[lang].talk;
  const detail: Topic = { message: message ?? t.message, subject: subject ?? t.subject, step: start };
  return (
    <a
      href={start === "email" ? mailHref(detail.subject, detail.message) : `${homePath(lang)}#contato`}
      className={className}
      aria-haspopup="dialog"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail }));
      }}
    >
      {children}
    </a>
  );
}

export function ContactDialog({ lang }: { lang: Lang }) {
  const t = dict[lang].talk;
  const ref = useRef<HTMLDialogElement>(null);
  const firstRef = useRef<HTMLAnchorElement>(null);
  const [topic, setTopic] = useState<Topic>({ message: t.message, subject: t.subject, step: "choose" });
  const [step, setStep] = useState<Step>("choose");
  const [copied, setCopied] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<Topic>).detail;
      setTopic(detail);
      setStep(detail.step);
      setCopied(false);
      const dialog = ref.current;
      if (!dialog || dialog.open) return;
      dialog.showModal();
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  // Each step starts with focus on its first choice.
  useEffect(() => {
    if (ref.current?.open) firstRef.current?.focus();
  }, [step, topic]);

  const close = () => ref.current?.close();

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // No clipboard (old browser, no permission): the address is on screen to copy by hand.
      setCopied(false);
    }
  }

  const whatsapp = (
    <a
      key="wa"
      ref={lang === "pt" ? firstRef : undefined}
      className={`btn ${lang === "pt" ? "btn--accent" : "btn--ghost"} talk-choice`}
      href={whatsappHref(topic.message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={close}
    >
      {t.whatsapp}
      <span className="talk-choice__detail">{WHATSAPP_DISPLAY[lang]}</span>
    </a>
  );
  const email = (
    <a
      key="mail"
      ref={lang === "en" ? firstRef : undefined}
      className={`btn ${lang === "en" ? "btn--accent" : "btn--ghost"} talk-choice`}
      href={mailHref(topic.subject, topic.message)}
      onClick={(e) => {
        e.preventDefault();
        setStep("email");
      }}
    >
      {t.email}
      <span className="talk-choice__detail">{EMAIL}</span>
    </a>
  );

  return (
    <dialog
      ref={ref}
      className="talk"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === ref.current) close(); // click on the backdrop
      }}
    >
      <div className="talk__body">
        <header className="talk__head">
          <span className="avail__avatar" aria-hidden="true">GG</span>
          <h2 id={titleId}>{step === "email" ? t.emailTitle : t.title}</h2>
          <button type="button" className="talk__close" onClick={close} aria-label={t.close}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        {step === "choose" && (
          <>
            <p className="talk__text">{t.text}</p>
            <div className="talk__choices">{lang === "pt" ? [whatsapp, email] : [email, whatsapp]}</div>
          </>
        )}

        {step === "email" && (
          <>
            <p className="talk__text">{t.emailText}</p>
            <div className="talk__choices talk__choices--grid">
              <a ref={firstRef} className="btn btn--ghost talk-choice" href={gmailHref(topic.subject, topic.message)} target="_blank" rel="noopener noreferrer" onClick={close}>
                {t.gmail}
              </a>
              <a className="btn btn--ghost talk-choice" href={outlookHref(topic.subject, topic.message)} target="_blank" rel="noopener noreferrer" onClick={close}>
                {t.outlook}
              </a>
              <a className="btn btn--ghost talk-choice" href={mailHref(topic.subject, topic.message)} onClick={close}>
                {t.app}
              </a>
              <button type="button" className="btn btn--ghost talk-choice" onClick={copy}>
                {copied ? t.copied : t.copy}
                <span className="talk-choice__detail">{EMAIL}</span>
              </button>
            </div>
            <p className="talk__status" role="status">{copied ? t.copied : ""}</p>
            <button type="button" className="text-link talk__back" onClick={() => setStep("choose")}>
              <span aria-hidden="true">←</span> {t.back}
            </button>
          </>
        )}

        <p className="talk__ready">
          <span>{t.ready}:</span> {topic.message}
        </p>
      </div>
    </dialog>
  );
}

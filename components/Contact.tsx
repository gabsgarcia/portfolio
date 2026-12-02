"use client";

// The contact pop-up. Every "talk to me" button on the site opens it with a message that fits
// where the visitor was (home, a case study, a Lab experiment), so WhatsApp opens with the text
// already typed. Same pattern as the Coopmetro concept (a native <dialog> with two choices),
// dressed in the portfolio's own colours.
//
// Buttons are real links to the contact section, so without JavaScript (or with a middle click)
// they still land somewhere useful.

import { useEffect, useId, useRef, useState } from "react";
import { dict, EMAIL, homePath, mailHref, WHATSAPP_DISPLAY, whatsappHref, type Lang } from "@/lib/i18n";

const OPEN_EVENT = "gg-contact";

type Topic = { message: string; subject: string };

export function ContactButton({
  lang,
  message,
  subject,
  className,
  children,
}: {
  lang: Lang;
  message?: string;
  subject?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const t = dict[lang].talk;
  const detail: Topic = { message: message ?? t.message, subject: subject ?? t.subject };
  return (
    <a
      href={`${homePath(lang)}#contato`}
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
  const [topic, setTopic] = useState<Topic>({ message: t.message, subject: t.subject });
  const titleId = useId();

  useEffect(() => {
    const onOpen = (e: Event) => {
      setTopic((e as CustomEvent<Topic>).detail);
      const dialog = ref.current;
      if (!dialog || dialog.open) return;
      dialog.showModal();
      firstRef.current?.focus();
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const close = () => ref.current?.close();

  const whatsapp = (
    <a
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
      ref={lang === "en" ? firstRef : undefined}
      className={`btn ${lang === "en" ? "btn--accent" : "btn--ghost"} talk-choice`}
      href={mailHref(topic.subject)}
      onClick={close}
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
          <h2 id={titleId}>{t.title}</h2>
          <button type="button" className="talk__close" onClick={close} aria-label={t.close}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>
        <p className="talk__text">{t.text}</p>
        <div className="talk__choices">
          {lang === "pt" ? (
            <>
              {whatsapp}
              {email}
            </>
          ) : (
            <>
              {email}
              {whatsapp}
            </>
          )}
        </div>
        <p className="talk__ready">
          <span>{t.ready}:</span> {topic.message}
        </p>
      </div>
    </dialog>
  );
}

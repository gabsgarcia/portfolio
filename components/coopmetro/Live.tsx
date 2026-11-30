"use client";

// The parts of the Coopmetro concept that stand in for real links. Nothing here leaves
// the page or sends data: on the real site these become the WhatsApp of the central,
// the portal and the forms. Each one says so, next to the button that was pressed.

import { useEffect, useId, useRef, useState } from "react";
import { ContactForm } from "./ContactForm";

/* ---------- Demo note, next to the button ---------- */

type ToastDetail = { message: string; rect: DOMRect };

export function demoNote(message: string, el: Element) {
  window.dispatchEvent(new CustomEvent<ToastDetail>("cm-toast", { detail: { message, rect: el.getBoundingClientRect() } }));
}

export function DemoLink({ message, className, children }: { message: string; className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={(e) => demoNote(message, e.currentTarget)}>
      {children}
    </button>
  );
}

type ToastState = { message: string; n: number; style?: React.CSSProperties };

export function Toaster() {
  const [toast, setToast] = useState<ToastState>({ message: "", n: 0 });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    const hide = () => setToast((t) => (t.message ? { ...t, message: "" } : t));
    const onToast = (e: Event) => {
      const { message, rect } = (e as CustomEvent<ToastDetail>).detail;
      const vw = window.innerWidth;
      const half = Math.min(220, vw / 2 - 16);
      const left = Math.min(Math.max(rect.left + rect.width / 2, 16 + half), vw - 16 - half);
      const above = rect.bottom + 140 > window.innerHeight;
      const style: React.CSSProperties = above
        ? { left, top: rect.top - 12, transform: "translate(-50%, -100%)" }
        : { left, top: rect.bottom + 12, transform: "translateX(-50%)" };
      setToast((t) => ({ message, n: t.n + 1, style }));
      clearTimeout(timer.current);
      timer.current = setTimeout(hide, 5000);
    };
    window.addEventListener("cm-toast", onToast);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      window.removeEventListener("cm-toast", onToast);
      window.removeEventListener("scroll", hide);
      clearTimeout(timer.current);
    };
  }, []);
  return (
    <div className="cm-toast-region" role="status" aria-live="polite">
      {toast.message && (
        <div className="cm-toast-anchor" style={toast.style}>
          <p className="cm-toast" key={toast.n}>
            {toast.message}
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------- Contact panel: WhatsApp or a short form ---------- */

export type ContactKind = "cooperar" | "cotacao" | "central";

const PANELS: Record<ContactKind, { title: string; text: string; whatsapp: string; form: string; sent: string }> = {
  cooperar: {
    title: "Quero me cooperar",
    text: "Escolha como prefere começar. A equipe de novos cooperados retorna para conferir a documentação.",
    whatsapp: "No site real, abre o WhatsApp da central com a mensagem “Quero me cooperar” pronta.",
    form: "Fazer o pré-cadastro aqui",
    sent: "Pré-cadastro recebido. No site real, ele chega organizado para a equipe, que entra em contato.",
  },
  cotacao: {
    title: "Pedir uma cotação",
    text: "Conte o básico da carga e da rota. O comercial responde com preço e prazo.",
    whatsapp: "No site real, abre o WhatsApp do comercial com a mensagem “Quero uma cotação” pronta.",
    form: "Preencher o pedido de cotação",
    sent: "Pedido recebido. No site real, ele chega ao comercial com origem, destino e tipo de carga.",
  },
  central: {
    title: "Falar com a central",
    text: "Atendimento pela central de relacionamento, (31) 3408-8300.",
    whatsapp: "No site real, abre o WhatsApp da central com o resumo da conversa do assistente.",
    form: "Deixar uma mensagem",
    sent: "Mensagem recebida. No site real, a central responde pelo telefone ou e-mail informado.",
  },
};

const OPEN_EVENT = "cm-contact";

export function openContact(kind: ContactKind) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: kind }));
}

export function ContactButton({ kind, className, children }: { kind: ContactKind; className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => openContact(kind)}>
      {children}
    </button>
  );
}

export function ContactPanel() {
  const ref = useRef<HTMLDialogElement>(null);
  const [kind, setKind] = useState<ContactKind>("cooperar");
  const [step, setStep] = useState<"choose" | "form" | "sent">("choose");
  const [waNote, setWaNote] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const onOpen = (e: Event) => {
      setKind((e as CustomEvent<ContactKind>).detail);
      setStep("choose");
      setWaNote(false);
      ref.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const p = PANELS[kind];
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="cm-panel"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === ref.current) close(); // click on the backdrop
      }}
    >
      <div className="cm-panel-body">
        <header className="cm-panel-head">
          <h2 id={titleId}>{p.title}</h2>
          <button type="button" className="cm-close" onClick={close} aria-label="Fechar">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </header>

        {step === "choose" && (
          <>
            <p className="cm-panel-text">{p.text}</p>
            <div className="cm-panel-choices">
              <button type="button" className="cm-btn" onClick={() => setWaNote(true)}>
                Conversar pelo WhatsApp
              </button>
              <button type="button" className="cm-btn cm-btn--line" onClick={() => setStep("form")}>
                {p.form}
              </button>
            </div>
            {/* The page's notes can't show above a modal, so this one lives in the panel. */}
            <p className="cm-toast cm-toast--inline" role="status" hidden={!waNote}>
              {p.whatsapp}
            </p>
          </>
        )}

        {step === "form" && <ContactForm kind={kind} onSent={() => setStep("sent")} onBack={() => setStep("choose")} />}

        {step === "sent" && (
          <>
            <p className="cm-panel-text">{p.sent}</p>
            <div className="cm-panel-choices">
              <button type="button" className="cm-btn" onClick={close}>Fechar</button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

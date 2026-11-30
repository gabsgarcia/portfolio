"use client";

// The assistant on the Coopmetro concept. It starts open in the hero, can be closed, and
// stays at hand: once the hero scrolls away, a button in the corner opens it as a floating
// panel. It answers from the cooperative's own public information and always leaves a
// next step, either a section of this page or a person at the central.

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { openContact } from "./Live";

type Msg = { role: "user" | "assistant"; content: string; error?: boolean; done?: boolean };

const SUGGESTIONS = ["Como faço para me cooperar?", "O que é o PAV?", "Quero transportar uma carga"];

const ERRORS: Record<string, string> = {
  network: "Não consegui responder agora. Confira sua conexão e tente de novo.",
  limit: "Você chegou ao limite de perguntas de hoje nesta demonstração. Amanhã libera de novo.",
  offline: "O assistente está desligado nesta versão de teste.",
  busy: "Muita gente perguntando ao mesmo tempo. Tente de novo em um minuto.",
  tooLong: "Sua pergunta ficou longa demais. Tente resumir em poucas linhas.",
  bad: "Não consegui ler sua pergunta. Tente escrever de novo.",
};

// Cooperar jumps to the steps on the page; a quote and the central open the contact panel.
const NEXT: Record<string, { label: string; href?: string; panel?: "cotacao" | "central" }> = {
  cooperar: { label: "Ver como se cooperar", href: "#cooperar" },
  cotacao: { label: "Pedir uma cotação", panel: "cotacao" },
  central: { label: "Falar com a central", panel: "central" },
};

function readAnswer(raw: string) {
  const mark = (raw.match(/\[\[(cooperar|cotacao|central|erro)\]\]/) ?? [])[1];
  const text = raw
    .replace(/\[\[(cooperar|cotacao|central|erro)\]\]/g, "")
    .replace(/\[\[?[a-z]*\]?$/, "") // a marker still arriving
    .trim();
  return { text, mark };
}

export function Assistant() {
  const slot = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const [inHero, setInHero] = useState(true);
  const [closed, setClosed] = useState(false);
  const [floatOpen, setFloatOpen] = useState(false);
  const [slotHeight, setSlotHeight] = useState<number | undefined>(undefined);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs]);

  // Is the hero spot on screen? Inside it the panel sits in the page; outside, it floats.
  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setInHero(e.isIntersecting);
      if (e.isIntersecting) setFloatOpen(false);
    }, { rootMargin: "-80px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const inline = inHero && !closed;
  const floating = !inline && floatOpen;

  // Keep the hero spot the same height when the panel leaves it, so the page doesn't jump.
  useLayoutEffect(() => {
    if (inline && panel.current) setSlotHeight(panel.current.offsetHeight);
  }, [inline, msgs]);

  const close = () => {
    if (floating) setFloatOpen(false);
    else setClosed(true);
    requestAnimationFrame(() => launcher.current?.focus());
  };
  const reopen = () => {
    if (inHero) setClosed(false);
    else setFloatOpen(true);
    requestAnimationFrame(() => field.current?.focus());
  };

  const fit = useCallback(() => {
    const el = field.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`;
  }, []);

  const send = useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question || busy) return;
      const history: Msg[] = [...msgs.filter((m) => !m.error), { role: "user", content: question }];
      setMsgs([...history, { role: "assistant", content: "" }]);
      setInput("");
      requestAnimationFrame(fit);
      setBusy(true);
      const controller = new AbortController();
      abort.current = controller;
      const finish = (patch: Partial<Msg>) =>
        setMsgs((list) => {
          const copy = [...list];
          copy[copy.length - 1] = { ...copy[copy.length - 1], ...patch };
          return copy;
        });
      try {
        const res = await fetch("/api/coopmetro/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
          signal: controller.signal,
        });
        if (!res.ok || !res.body) {
          const { error } = (await res.json().catch(() => ({}))) as { error?: string };
          finish({ content: ERRORS[error ?? ""] ?? ERRORS.network, error: true, done: true });
          return;
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let raw = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          raw += decoder.decode(value, { stream: true });
          finish({ content: raw });
        }
        const a = readAnswer(raw);
        if (a.mark === "erro" && !a.text) finish({ content: ERRORS.busy, error: true, done: true });
        else finish({ done: true });
      } catch (err) {
        if ((err as Error).name === "AbortError") finish({ done: true });
        else finish({ content: ERRORS.network, error: true, done: true });
      } finally {
        setBusy(false);
        abort.current = null;
      }
    },
    [busy, msgs, fit],
  );

  const shown = inline || floating;

  return (
    <div className="cm-chat-slot" ref={slot} style={!inline && inHero ? undefined : !inline ? { height: slotHeight } : undefined}>
    <section
      ref={panel}
      id="cm-chat"
      className={`cm-chat${floating ? " is-floating" : ""}`}
      aria-labelledby="cm-chat-title"
      hidden={!shown}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <header className="cm-chat-head">
        <span className="cm-chat-dot" aria-hidden="true" />
        <div>
          <h2 id="cm-chat-title">Assistente Coopmetro</h2>
          <p>Responde com as informações oficiais da cooperativa</p>
        </div>
        <button type="button" className="cm-close" onClick={close} aria-label="Fechar o assistente">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </header>

      <div className="cm-chat-log" ref={log} aria-live="polite" aria-busy={busy}>
        <p className="cm-msg cm-msg--bot">Oi! Tiro dúvidas sobre como se cooperar, transporte de cargas e o portal do cooperado.</p>
        {msgs.length === 0 && (
          <ul className="cm-suggest" aria-label="Perguntas comuns">
            {SUGGESTIONS.map((s) => (
              <li key={s}>
                <button type="button" onClick={() => send(s)}>
                  {s}
                </button>
              </li>
            ))}
          </ul>
        )}
        {msgs.map((m, i) => {
          if (m.role === "user") return <p key={i} className="cm-msg cm-msg--you">{m.content}</p>;
          if (m.error) return <p key={i} className="cm-msg cm-msg--bot cm-msg--error">{m.content}</p>;
          const a = readAnswer(m.content);
          const next = NEXT[a.mark && a.mark !== "erro" ? a.mark : "central"];
          return (
            <div key={i} className="cm-msg cm-msg--bot">
              {a.text ? a.text.split(/\n+/).map((line, j) => <p key={j}>{line}</p>) : <p className="cm-thinking">Procurando a resposta…</p>}
              {m.done && a.text && (
                <div className="cm-next">
                  {next.href ? (
                    <a href={next.href} className="cm-btn cm-btn--small">
                      {next.label}
                    </a>
                  ) : (
                    <button
                      type="button"
                      className={next.panel === "central" ? "cm-btn cm-btn--small cm-btn--line" : "cm-btn cm-btn--small"}
                      onClick={() => openContact(next.panel ?? "central")}
                    >
                      {next.label}
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <form
        className="cm-chat-form"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor="cm-chat-input" className="cm-sr">
          Sua pergunta
        </label>
        <textarea
          id="cm-chat-input"
          ref={field}
          rows={1}
          value={input}
          placeholder="Escreva sua dúvida"
          maxLength={800}
          onChange={(e) => {
            setInput(e.target.value);
            fit();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send(input);
            }
          }}
        />
        {busy ? (
          <button type="button" className="cm-icon-btn" onClick={() => abort.current?.abort()} aria-label="Parar a resposta">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.5" /></svg>
          </button>
        ) : (
          <button type="submit" className="cm-icon-btn" disabled={!input.trim()} aria-label="Enviar pergunta">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          </button>
        )}
      </form>
      <p className="cm-chat-foot">Demonstração com IA. Para cotas, valores e prazos, a central confirma.</p>
    </section>
    {!shown && (
      <button ref={launcher} type="button" className="cm-launch" aria-controls="cm-chat" aria-expanded={false} onClick={reopen}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v10H9l-5 4z" /></svg>
        Tirar uma dúvida
      </button>
    )}
    </div>
  );
}

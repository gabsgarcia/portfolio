"use client";

// The short forms inside the contact panel, with friendly checks: each field says what's
// wrong right under it, in plain words, when the person leaves it or tries to send.
// Nothing is sent anywhere: this is a concept.

import { useState } from "react";
import type { ContactKind } from "./Live";

const UFS = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];
// Brazilian area codes in use (DDD).
const DDDS = new Set([11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99]);

/** (31) 98765-4321 as the person types. */
function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const letters = /^[\p{L}][\p{L}' .-]*$/u;

type Rule = (v: string) => string | null;

const rules: Record<string, Rule> = {
  nome: (v) => {
    const t = v.trim().replace(/\s+/g, " ");
    if (!t) return "Escreva seu nome.";
    if (!letters.test(t)) return "Use só letras no nome.";
    if (t.replace(/[^\p{L}]/gu, "").length < 3) return "Esse nome parece curto demais. Escreva como está no documento.";
    if (t.split(" ").length < 2) return "Escreva nome e sobrenome.";
    return null;
  },
  empresa: (v) => (v.trim().length < 2 ? "Escreva o nome da empresa." : null),
  telefone: (v) => {
    const d = v.replace(/\D/g, "");
    if (!d) return "Escreva um telefone para a equipe retornar.";
    if (d.length < 10) return "Faltam números. Use DDD + número, como (31) 98765-4321.";
    if (!DDDS.has(Number(d.slice(0, 2)))) return "Esse DDD não existe. Confira os dois primeiros números.";
    if (d.length === 11 && d[2] !== "9") return "Celular com 11 números começa com 9 depois do DDD.";
    if (/^(\d)\1+$/.test(d.slice(2))) return "Esse número não parece um telefone de verdade.";
    return null;
  },
  cidade: (v) => {
    const t = v.trim();
    if (!t) return "Escreva sua cidade.";
    if (t.length < 3 || !letters.test(t)) return "Confira o nome da cidade, só com letras.";
    return null;
  },
  uf: (v) => (!v ? "Escolha o estado." : null),
  veiculo: (v) => (!v ? "Escolha o tipo de caminhão." : null),
  carga: (v) => (!v ? "Escolha o tipo de carga." : null),
  origem: (v) => (v.trim().length < 3 ? "Escreva a cidade de origem." : null),
  destino: (v) => (v.trim().length < 3 ? "Escreva a cidade de destino." : null),
  mensagem: (v) => (v.trim().length < 10 ? "Conte um pouco mais, em pelo menos uma frase." : null),
};

const FIELDS: Record<ContactKind, string[]> = {
  cooperar: ["nome", "telefone", "cidade", "uf", "veiculo", "carga"],
  cotacao: ["nome", "empresa", "telefone", "origem", "destino", "carga"],
  central: ["nome", "telefone", "mensagem"],
};

export function ContactForm({ kind, onSent, onBack }: { kind: ContactKind; onSent: () => void; onBack: () => void }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const fields = FIELDS[kind];

  const set = (name: string, value: string) => {
    const v = name === "telefone" ? maskPhone(value) : value;
    setValues((s) => ({ ...s, [name]: v }));
    // Once a field has shown an error, clear it as soon as it's fixed.
    if (errors[name]) setErrors((e) => ({ ...e, [name]: rules[name](v) }));
  };
  const check = (name: string) => setErrors((e) => ({ ...e, [name]: rules[name](values[name] ?? "") }));

  const field = (name: string) => ({
    id: `cm-f-${name}`,
    name,
    value: values[name] ?? "",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cm-f-${name}-err` : undefined,
    onBlur: () => check(name),
  });
  const err = (name: string) =>
    errors[name] ? (
      <span className="cm-err" id={`cm-f-${name}-err`}>
        {errors[name]}
      </span>
    ) : null;

  const select = (name: string, label: string, options: string[]) => (
    <label htmlFor={`cm-f-${name}`}>
      {label}
      <select {...field(name)} onChange={(e) => set(name, e.target.value)}>
        <option value="">Escolha</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      {err(name)}
    </label>
  );

  return (
    <form
      className="cm-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (e.currentTarget.querySelector<HTMLInputElement>("[name=site]")?.value) return; // honeypot
        const found = Object.fromEntries(fields.map((f) => [f, rules[f](values[f] ?? "")]));
        setErrors(found);
        const first = fields.find((f) => found[f]);
        if (first) {
          document.getElementById(`cm-f-${first}`)?.focus();
          return;
        }
        onSent();
      }}
    >
      <label htmlFor="cm-f-nome">
        Nome completo
        <input {...field("nome")} autoComplete="name" onChange={(e) => set("nome", e.target.value)} />
        {err("nome")}
      </label>
      {kind === "cotacao" && (
        <label htmlFor="cm-f-empresa">
          Empresa
          <input {...field("empresa")} autoComplete="organization" onChange={(e) => set("empresa", e.target.value)} />
          {err("empresa")}
        </label>
      )}
      <label htmlFor="cm-f-telefone">
        Telefone ou WhatsApp
        <input
          {...field("telefone")}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="(31) 98765-4321"
          onChange={(e) => set("telefone", e.target.value)}
        />
        {err("telefone")}
      </label>

      {kind === "cooperar" && (
        <>
          <div className="cm-form-row cm-form-row--city">
            <label htmlFor="cm-f-cidade">
              Cidade
              <input {...field("cidade")} autoComplete="address-level2" onChange={(e) => set("cidade", e.target.value)} />
              {err("cidade")}
            </label>
            {select("uf", "Estado", UFS)}
          </div>
          {select("veiculo", "Tipo de caminhão", ["Caminhão 3/4", "Toco", "Truck", "Bitruck"])}
          {select("carga", "Tipo de carga", ["Seca", "Refrigerada", "Tanque"])}
        </>
      )}

      {kind === "cotacao" && (
        <>
          <div className="cm-form-row">
            <label htmlFor="cm-f-origem">
              Origem
              <input {...field("origem")} placeholder="Cidade, UF" onChange={(e) => set("origem", e.target.value)} />
              {err("origem")}
            </label>
            <label htmlFor="cm-f-destino">
              Destino
              <input {...field("destino")} placeholder="Cidade, UF" onChange={(e) => set("destino", e.target.value)} />
              {err("destino")}
            </label>
          </div>
          {select("carga", "Tipo de carga", ["Carga seca", "Carga refrigerada", "E-commerce", "Leite in natura", "Outra"])}
        </>
      )}

      {kind === "central" && (
        <label htmlFor="cm-f-mensagem">
          Mensagem
          <textarea {...field("mensagem")} rows={3} onChange={(e) => set("mensagem", e.target.value)} />
          {err("mensagem")}
        </label>
      )}

      <label className="cm-hp" aria-hidden="true">
        Site
        <input name="site" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="cm-panel-choices">
        <button type="submit" className="cm-btn">
          Enviar
        </button>
        <button type="button" className="cm-btn cm-btn--line" onClick={onBack}>
          Voltar
        </button>
      </div>
      <p className="cm-panel-fine">Conceito de demonstração: nada é enviado nem guardado.</p>
    </form>
  );
}

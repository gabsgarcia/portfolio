"use client";

// The member portal in the same visual identity as the new site: a sign-in that checks the
// CPF for real (the check digits), then a home with what a cooperado looks for first.
// Nothing leaves the browser: the "account" is a made-up cooperado with example numbers.

import { useEffect, useRef, useState } from "react";
import { news } from "@/content/coopmetro";
import { ContactButton, demoNote } from "./Live";

function maskCpf(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  return d
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d{1,2})$/, ".$1-$2");
}

/** The two check digits of a CPF, the same test any real system runs. */
function validCpf(v: string) {
  const d = v.replace(/\D/g, "");
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const digit = (len: number) => {
    let sum = 0;
    for (let i = 0; i < len; i++) sum += Number(d[i]) * (len + 1 - i);
    const r = (sum * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return digit(9) === Number(d[9]) && digit(10) === Number(d[10]);
}

function cpfError(v: string) {
  const d = v.replace(/\D/g, "");
  if (!d) return "Escreva seu CPF.";
  if (d.length < 11) return "O CPF tem 11 números. Confira se faltou algum.";
  if (!validCpf(d)) return "Esse CPF não existe. Confira os números.";
  return null;
}

const passError = (v: string) => (!v ? "Escreva sua senha." : null);

// A CPF made only for tests (valid check digits, belongs to no one).
const EXAMPLE_CPF = "529.982.247-25";

const trips = [
  { route: "Belo Horizonte (MG) → Uberlândia (MG)", load: "Carga refrigerada", status: "Em viagem", date: "30/11" },
  { route: "Contagem (MG) → Vitória (ES)", load: "Carga seca", status: "Agendada", date: "03/12" },
  { route: "Betim (MG) → Goiânia (GO)", load: "Distribuição fracionada", status: "Concluída", date: "26/11" },
];

const shortcuts = [
  { title: "Extrato e repasses", note: "No portal real, abre o extrato completo do cooperado." },
  { title: "Meus documentos", note: "No portal real, abre CNH, CRLV e contratos para baixar." },
  { title: "Postos com desconto", note: "No portal real, abre o mapa de postos conveniados perto de você." },
  { title: "PAV, renovação de frota", note: "No portal real, abre a simulação do PAV para o seu veículo." },
];

export function Portal() {
  const [user, setUser] = useState<string | null>(null);
  const leave = () => {
    setUser(null);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return user ? <Home name={user} onLeave={leave} /> : <SignIn onEnter={setUser} />;
}

function SignIn({ onEnter }: { onEnter: (name: string) => void }) {
  const [who, setWho] = useState<"cooperado" | "colaborador">("cooperado");
  const [cpf, setCpf] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [errs, setErrs] = useState<{ cpf?: string | null; pass?: string | null }>({});
  const cpfRef = useRef<HTMLInputElement>(null);
  const passRef = useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = { cpf: cpfError(cpf), pass: passError(pass) };
    setErrs(next);
    if (next.cpf) return cpfRef.current?.focus();
    if (next.pass) return passRef.current?.focus();
    onEnter(who === "cooperado" ? "José Antônio" : "Mariana");
  };

  return (
    <div className="cm-portal-in">
      <div className="cm-portal-intro">
        <p className="cm-kicker">Meu portal</p>
        <h1>Tudo da sua vida de cooperado num lugar só.</h1>
        <ul>
          <li>Suas viagens e repasses, atualizados</li>
          <li>Documentos para baixar quando precisar</li>
          <li>Postos, pontos de apoio e benefícios perto de você</li>
        </ul>
      </div>

      <form className="cm-form cm-portal-card" onSubmit={submit} noValidate>
        <div className="cm-tabs" role="radiogroup" aria-label="Entrar como">
          {(["cooperado", "colaborador"] as const).map((w) => (
            <button key={w} type="button" role="radio" aria-checked={who === w} onClick={() => setWho(w)}>
              Sou {w}
            </button>
          ))}
        </div>

        <p className="cm-portal-demo">
          Demonstração: não use seus dados reais. Nada sai do seu navegador.{" "}
          <button
            type="button"
            className="cm-linkbtn"
            onClick={() => {
              setCpf(EXAMPLE_CPF);
              setPass("exemplo");
              setErrs({});
            }}
          >
            Preencher com um exemplo
          </button>
        </p>

        <label>
          CPF
          <input
            ref={cpfRef}
            value={cpf}
            inputMode="numeric"
            autoComplete="off"
            placeholder="000.000.000-00"
            aria-invalid={!!errs.cpf}
            aria-describedby={errs.cpf ? "cm-cpf-err" : undefined}
            onChange={(e) => {
              setCpf(maskCpf(e.target.value));
              if (errs.cpf) setErrs((x) => ({ ...x, cpf: cpfError(maskCpf(e.target.value)) }));
            }}
            onBlur={() => cpf && setErrs((x) => ({ ...x, cpf: cpfError(cpf) }))}
          />
          {errs.cpf && (
            <span className="cm-err" id="cm-cpf-err">
              {errs.cpf}
            </span>
          )}
        </label>

        <label>
          Senha
          <span className="cm-pass">
            <input
              ref={passRef}
              value={pass}
              type={show ? "text" : "password"}
              autoComplete="off"
              aria-invalid={!!errs.pass}
              aria-describedby={errs.pass ? "cm-pass-err" : undefined}
              onChange={(e) => {
                setPass(e.target.value);
                if (errs.pass) setErrs((x) => ({ ...x, pass: passError(e.target.value) }));
              }}
            />
            <button type="button" onClick={() => setShow((s) => !s)} aria-pressed={show}>
              {show ? "Esconder" : "Mostrar"}
            </button>
          </span>
          {errs.pass && (
            <span className="cm-err" id="cm-pass-err">
              {errs.pass}
            </span>
          )}
        </label>

        <button type="submit" className="cm-btn">
          Entrar
        </button>
        <button type="button" className="cm-linkbtn" onClick={(e) => demoNote("No portal real, envia um link para criar uma senha nova.", e.currentTarget)}>
          Esqueci minha senha
        </button>
      </form>
    </div>
  );
}

function Home({ name, onLeave }: { name: string; onLeave: () => void }) {
  const hello = useRef<HTMLHeadingElement>(null);
  // Like a real sign-in: the member's home opens at the top, on their name.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    hello.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div className="cm-portal-home">
      <div className="cm-portal-hello">
        <div>
          <p className="cm-kicker">Cooperado de exemplo</p>
          <h1 ref={hello} tabIndex={-1}>Olá, {name}.</h1>
        </div>
        <button type="button" className="cm-btn cm-btn--line cm-btn--small" onClick={onLeave}>
          Sair
        </button>
      </div>

      <div className="cm-dash">
        <section className="cm-dash-card cm-dash-pay" aria-labelledby="cm-pay">
          <h2 id="cm-pay">Próximo repasse</h2>
          <p className="cm-dash-big">R$ 8.430,00</p>
          <p>Previsto para 05/12. Valores de exemplo.</p>
        </section>

        <section className="cm-dash-card cm-dash-trips" aria-labelledby="cm-trips">
          <h2 id="cm-trips">Minhas viagens</h2>
          <ul>
            {trips.map((t) => (
              <li key={t.route}>
                <span>
                  <b>{t.route}</b>
                  <small>
                    {t.load}, {t.date}
                  </small>
                </span>
                <em data-s={t.status}>{t.status}</em>
              </li>
            ))}
          </ul>
        </section>

        <section className="cm-dash-card" aria-labelledby="cm-docs">
          <h2 id="cm-docs">Documentos</h2>
          <ul className="cm-docs">
            <li>
              CRLV do veículo <em data-s="Em dia">Em dia</em>
            </li>
            <li>
              CNH <em data-s="Vence logo">Vence em 40 dias</em>
            </li>
          </ul>
        </section>

        <section className="cm-dash-card" aria-labelledby="cm-short">
          <h2 id="cm-short">Atalhos</h2>
          <ul className="cm-short">
            {shortcuts.map((s) => (
              <li key={s.title}>
                <button type="button" onClick={(e) => demoNote(s.note, e.currentTarget)}>
                  {s.title}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="cm-dash-card cm-dash-news" aria-labelledby="cm-news">
          <h2 id="cm-news">Da cooperativa</h2>
          <p>
            <time>{news[0].date}</time> {news[0].title}
          </p>
          <ContactButton kind="central" className="cm-btn cm-btn--small">
            Falar com a central
          </ContactButton>
        </section>
      </div>
    </div>
  );
}

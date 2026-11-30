// The Coopmetro concept home page. One bold idea: the hero is a road sign with one exit
// per visitor (new member, client company, current member), because the current site
// hides those three paths. Everything else stays calm.

import { Assistant } from "./Assistant";
import { ContactButton, ContactPanel, DemoLink, Toaster } from "./Live";
import { coopPath, news } from "@/content/coopmetro";
import { ConceptBar, CoopFooter, CoopHeader } from "./Chrome";

function Arrow() {
  return (
    <svg className="cm-arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

const exits = [
  { href: "#cooperar", title: "Sou transportador, quero me cooperar", note: "Benefícios, PAV e pré-cadastro" },
  { href: "#empresas", title: "Preciso transportar uma carga", note: "Serviços e cotação com o comercial" },
  { href: "#cooperado", title: "Já sou cooperado", note: "Portal, pontos de apoio e postos" },
];

const benefits = [
  { title: "Mais rentabilidade", text: "Parcerias negociadas pela cooperativa para o transportador ganhar mais com o mesmo caminhão." },
  { title: "Descontos em produtos e seguros", text: "Condições de grupo que um transportador sozinho não consegue." },
  { title: "Abastecimento com desconto", text: "Rede de postos de abastecimento e pontos de apoio na estrada." },
  { title: "PAV, renovação de frota", text: "Caminhão novo alugado com opção de compra, com treinamento e suporte técnico." },
];

const services = [
  "Carga seca",
  "Carga refrigerada",
  "E-commerce com frota dedicada",
  "Leite in natura e amostras de qualidade do leite",
  "Distribuição fracionada e venda direta",
  "Delivery",
  "Cross docking",
];

const memberLinks = [
  { title: "Meu portal", text: "Área do cooperado e do colaborador", href: `${coopPath}/portal` },
  { title: "Pontos de apoio", text: "Onde parar e ser atendido na estrada", demo: "No site real, abre a lista de pontos de apoio com mapa." },
  { title: "Postos de abastecimento", text: "Postos com desconto para cooperados", demo: "No site real, abre a lista de postos conveniados." },
  { title: "CoopNews", text: "O informativo mensal da cooperativa", demo: "No site real, abre a edição mais recente do CoopNews." },
];

export function CoopPage() {
  return (
    <div className="cm" id="topo">
      <ConceptBar />

      <CoopHeader />

      <main>
        <section className="cm-hero">
          <div className="cm-hero-main">
            <h1>O futuro da logística é coop.</h1>
            <nav className="cm-sign" aria-label="Escolha o seu caminho">
              {exits.map((e) => (
                <a key={e.href} href={e.href}>
                  <span>
                    {e.title}
                    <small>{e.note}</small>
                  </span>
                  <Arrow />
                </a>
              ))}
            </nav>
          </div>
          <Assistant />
          <div className="cm-road" aria-hidden="true" />
        </section>

        <section className="cm-section cm-about" id="quem-somos">
          <div className="cm-about-text">
            <p className="cm-kicker">Quem somos</p>
            <h2>A maior cooperativa de transporte do Brasil começou com 22 transportadores.</h2>
            <p>
              Em 1999, 22 transportadores de Belo Horizonte se uniram para trabalhar sem atravessador. Deu certo: hoje são mais de 5.000 famílias
              rodando juntas, donas do próprio negócio.
            </p>
          </div>
          <ul className="cm-facts">
            <li>
              <b>1999</b>
              <span>o ano em que tudo começou, em BH</span>
            </li>
            <li>
              <b>5.000+</b>
              <span>famílias de cooperados</span>
            </li>
            <li>
              <b>Brasil todo</b>
              <span>da sede em BH às filiais e pontos de apoio</span>
            </li>
          </ul>
        </section>

        <section className="cm-section" id="cooperar">
          <div className="cm-head cm-head--cta">
            <div>
              <p className="cm-kicker">Para transportadores</p>
              <h2>Seja um cooperado</h2>
              <p>Aqui o transportador é dono do negócio junto com os outros cooperados. A cooperativa negocia em grupo e devolve em estrutura.</p>
            </div>
            <ContactButton kind="cooperar" className="cm-btn">
              Quero me cooperar
            </ContactButton>
          </div>
          <ul className="cm-benefits">
            {benefits.map((b) => (
              <li key={b.title}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
          <div className="cm-steps">
            <h3>Como entrar</h3>
            <ol>
              <li>Faça o pré-cadastro com os dados da sua CNH e do veículo.</li>
              <li>A equipe da Coopmetro entra em contato e confere a documentação.</li>
              <li>Com tudo certo, você começa a rodar como cooperado.</li>
            </ol>
            <ContactButton kind="cooperar" className="cm-btn cm-btn--line">
              Fazer o pré-cadastro
            </ContactButton>
          </div>
        </section>

        <section className="cm-section cm-section--dark" id="empresas">
          <div className="cm-head">
            <h2>Para a sua empresa</h2>
            <p>Transporte e logística em todo o território nacional, com uma rede de transportadores cooperados.</p>
          </div>
          <ul className="cm-services">
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <ContactButton kind="cotacao" className="cm-btn cm-btn--sun">
            Pedir uma cotação
          </ContactButton>
        </section>

        <section className="cm-section" id="cooperado">
          <div className="cm-head">
            <h2>Para quem já é cooperado</h2>
          </div>
          <ul className="cm-links">
            {memberLinks.map((l) => (
              <li key={l.title}>
                {"href" in l ? (
                  <a href={l.href}>
                    <span>
                      {l.title}
                      <small>{l.text}</small>
                    </span>
                    <Arrow />
                  </a>
                ) : (
                  <DemoLink message={l.demo}>
                    <span>
                      {l.title}
                      <small>{l.text}</small>
                    </span>
                    <Arrow />
                  </DemoLink>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="cm-section" id="noticias">
          <div className="cm-head">
            <h2>Notícias</h2>
          </div>
          <ul className="cm-news">
            {news.map((n) => (
              <li key={n.title}>
                <time>{n.date}</time>
                <DemoLink message="No site real, abre a notícia completa.">{n.title}</DemoLink>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <CoopFooter />
      <ContactPanel />
      <Toaster />
    </div>
  );
}

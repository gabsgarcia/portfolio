// The Coopmetro concept home page. One bold idea: the hero is a road sign with one exit
// per visitor (new member, client company, current member), because the current site
// hides those three paths. Everything else stays calm.

import { Assistant } from "./Assistant";
import { news, officialSite } from "@/content/coopmetro";

const PORTFOLIO = "https://portfolio-gabigarcia.vercel.app";

function Arrow() {
  return (
    <svg className="cm-arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

/** Stand-in for the official logo until the file from their brand folder is added. */
function Logo() {
  return (
    <a className="cm-logo" href="#topo" aria-label="Coopmetro, início">
      <svg viewBox="0 0 30 38" aria-hidden="true">
        <path d="M4 36C14 30 26 20 22 8c6 6 6 18-18 28z" fill="#f2c318" />
        <circle cx="24" cy="5" r="4" fill="#f2c318" />
        <path d="M12 6 5 24h5v6h3v-6h5z" fill="#0b6b3a" />
        <path d="M8 14 2 28h4v5h2.5v-5H13z" fill="#1b8a3e" />
      </svg>
      <span>
        <b>COOPMETRO</b>
        <small>soluções em logística</small>
      </span>
    </a>
  );
}

const exits = [
  { href: "#cooperar", title: "Sou caminhoneiro, quero me cooperar", note: "Benefícios, PAV e pré-cadastro" },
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
  { title: "Meu portal", text: "Área do cooperado e do colaborador" },
  { title: "Pontos de apoio", text: "Onde parar e ser atendido na estrada" },
  { title: "Postos de abastecimento", text: "Postos com desconto para cooperados" },
  { title: "CoopNews", text: "O informativo mensal da cooperativa" },
];

export function CoopPage() {
  return (
    <div className="cm" id="topo">
      <p className="cm-concept">
        Conceito de redesenho feito por <a href={PORTFOLIO}>Gabi Garcia</a>. Não é o site oficial da Coopmetro.
      </p>

      <header className="cm-top">
        <Logo />
        <nav aria-label="Principal">
          <a href="#quem-somos">Quem somos</a>
          <a href="#empresas">Serviços</a>
          <a href="#cooperar">Benefícios</a>
          <a href="#noticias">Notícias</a>
          <a className="cm-portal" href="#cooperado">
            Meu portal
          </a>
        </nav>
      </header>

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

        <section className="cm-facts" id="quem-somos" aria-label="Quem somos">
          <div>
            <b>1999</b>
            <p>22 transportadores se uniram em Belo Horizonte para competir no mercado sem intermediários.</p>
          </div>
          <div>
            <b>5.000+</b>
            <p>famílias fazem parte hoje desse movimento de ajuda mútua.</p>
          </div>
          <div>
            <b>Brasil todo</b>
            <p>atuação nacional, da sede em BH às filiais e pontos de apoio.</p>
          </div>
        </section>

        <section className="cm-section" id="cooperar">
          <div className="cm-head">
            <h2>Para quem quer se cooperar</h2>
            <p>Na Coopmetro o caminhoneiro é dono do negócio junto com os outros cooperados. A cooperativa negocia em grupo e devolve em estrutura.</p>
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
              <li>Faça o pré-cadastro com os dados da sua CNH e do caminhão.</li>
              <li>A equipe da Coopmetro entra em contato e confere a documentação.</li>
              <li>Com tudo certo, você começa a rodar como cooperado.</li>
            </ol>
            <a className="cm-btn" href={`${officialSite}quero-me-cooperar/`}>
              Fazer meu pré-cadastro
            </a>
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
          <a className="cm-btn cm-btn--sun" href={`${officialSite}seja-nosso-cliente`}>
            Pedir uma cotação
          </a>
        </section>

        <section className="cm-section" id="cooperado">
          <div className="cm-head">
            <h2>Para quem já é cooperado</h2>
          </div>
          <ul className="cm-links">
            {memberLinks.map((l) => (
              <li key={l.title}>
                <a href={officialSite}>
                  <span>
                    {l.title}
                    <small>{l.text}</small>
                  </span>
                  <Arrow />
                </a>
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
                <a href={`${officialSite}noticias/`}>{n.title}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="cm-foot">
        <div>
          <p className="cm-foot-motto">O futuro da logística é coop.</p>
          <p>
            Av. Del Rey, 111, 3º andar, Alto Caiçaras, Belo Horizonte (MG)
            <br />
            (31) 3408-8300
          </p>
        </div>
        <p className="cm-foot-credit">
          Este é um conceito não oficial, feito por <a href={PORTFOLIO}>Gabi Garcia</a> para apresentar uma proposta à Coopmetro. Marca, textos e informações
          pertencem à Coopmetro e foram tirados do <a href={officialSite}>site oficial</a> em 30/11/2026.
        </p>
      </footer>
    </div>
  );
}

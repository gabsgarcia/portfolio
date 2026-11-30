// The parts every Coopmetro concept page shares: the "not official" bar, the sticky
// header with the official logo, and the footer with the credit.

import { coopPath, officialSite } from "@/content/coopmetro";

const PORTFOLIO = "https://portfolio-gabigarcia.vercel.app";

export function ConceptBar() {
  return (
    <p className="cm-concept">
      Conceito de redesenho feito por <a href={PORTFOLIO}>Gabi Garcia</a>. Não é o site oficial da Coopmetro.
    </p>
  );
}

/** On the home page the menu scrolls; on other pages it goes back to the home sections. */
export function CoopHeader({ onHome = true }: { onHome?: boolean }) {
  const to = (hash: string) => (onHome ? hash : `${coopPath}${hash}`);
  return (
    <header className="cm-top">
      <a className="cm-logo" href={onHome ? "#topo" : coopPath}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/demos/coopmetro/logo-colorida.webp" width={177} height={52} alt="Coopmetro, soluções em logística" />
      </a>
      <nav aria-label="Principal">
        <a href={to("#quem-somos")}>Quem somos</a>
        <a href={to("#empresas")}>Serviços</a>
        <a href={to("#cooperar")}>Benefícios</a>
        <a href={to("#noticias")}>Notícias</a>
        <a className="cm-portal" href={`${coopPath}/portal`} aria-current={onHome ? undefined : "page"}>
          Meu portal
        </a>
      </nav>
    </header>
  );
}

export function CoopFooter() {
  return (
    <footer className="cm-foot">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cm-foot-logo" src="/demos/coopmetro/logo-branca.webp" width={177} height={52} alt="Coopmetro" />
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
  );
}

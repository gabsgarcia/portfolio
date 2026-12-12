import Link from "next/link";
import { Footer, Header } from "./Chrome";
import { homePath, type Lang } from "@/lib/i18n";

const copy: Record<Lang, { title: string; lead: string; work: string; home: string; other: string; otherLink: string }> = {
  pt: {
    title: "Essa página não existe.",
    lead: "O link pode estar errado ou a página mudou de endereço. Os projetos continuam todos aqui.",
    work: "Ver os projetos",
    home: "Ir para o início",
    other: "Looking for the English version?",
    otherLink: "Go to the home page",
  },
  en: {
    title: "This page doesn't exist.",
    lead: "The link may be wrong, or the page has moved. All the projects are still here.",
    work: "See the projects",
    home: "Go to the home page",
    other: "Procurando a versão em português?",
    otherLink: "Ir para o início",
  },
};

/** The site's own 404, in the portfolio's look. Used for unknown cases and for any URL that matches nothing. */
export function NotFoundPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const other: Lang = lang === "pt" ? "en" : "pt";
  const home = homePath(lang);
  return (
    <>
      <Header lang={lang} otherHref={homePath(other)} />
      <main id="conteudo" className="band hero not-found">
        <div className="wrap">
          <h1 className="not-found__title">{t.title}</h1>
          <p className="not-found__lead">{t.lead}</p>
          <div className="not-found__actions">
            <a className="btn btn--primary" href={`${home}#projetos`}>
              {t.work}
            </a>
            <Link className="btn btn--ghost" href={home}>
              {t.home}
            </Link>
          </div>
          <p className="not-found__other" lang={other === "pt" ? "pt-BR" : "en"}>
            {t.other}{" "}
            <Link className="text-link" href={homePath(other)} hrefLang={other === "pt" ? "pt-BR" : "en"}>
              {t.otherLink}
            </Link>
          </p>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}

import Link from "next/link";
import { ContactButton, ContactDialog } from "./Contact";
import { ThemeToggle } from "./ThemeToggle";
import { dict, EMAIL, GITHUB, LINKEDIN, WHATSAPP_DISPLAY, homePath, labPath, whatsappHref, type Lang } from "@/lib/i18n";

export function Header({ lang, otherHref }: { lang: Lang; otherHref: string }) {
  const t = dict[lang];
  const home = homePath(lang);
  return (
    <header className="site-header band">
      <div className="wrap header-row">
        <Link href={home} className="logo">
          Gabi Garcia
        </Link>
        <nav aria-label={lang === "pt" ? "Principal" : "Main"}>
          <a href={`${home}#projetos`}>{t.nav.work}</a>
          <a href={`${home}#metodo`}>{t.nav.method}</a>
          <Link href={labPath(lang)} className="nav-lab">{t.nav.lab}</Link>
          <a href={`${home}#contato`}>{t.nav.contact}</a>
          <a target="_blank" rel="noopener noreferrer" href={t.nav.cvHref}>{t.nav.cv}</a>
          <a href={otherHref} hrefLang={lang === "pt" ? "en" : "pt-BR"} aria-label={t.nav.otherLangLabel} className="lang-switch">
            {t.nav.otherLang}
          </a>
          <ThemeToggle lang={lang} />
        </nav>
      </div>
    </header>
  );
}

/** The floating "available" bar. It also holds the page's contact pop-up, so every page that
 *  shows the bar can open it. `message`/`subject` tune the ready-made text to the page. */
export function AvailabilityBar({ lang, message, subject }: { lang: Lang; message?: string; subject?: string }) {
  const t = dict[lang].avail;
  return (
    <>
    <aside className="avail" aria-label={t.long}>
      <span className="avail__avatar" aria-hidden="true">
        GG
      </span>
      <span className="avail__dot" aria-hidden="true" />
      <span className="avail__text">
        <span className="avail__long">{t.long}</span>
        <span className="avail__short">{t.short}</span>
      </span>
      <ContactButton lang={lang} message={message} subject={subject} className="btn btn--accent btn--sm">
        {t.button}
      </ContactButton>
    </aside>
    <ContactDialog lang={lang} />
    </>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <footer className="site-footer band">
      <div className="wrap footer-row">
        <span>Gabriella Garcia. {t.footer}</span>
        <span className="footer-links">
          <a target="_blank" rel="noopener noreferrer" href={LINKEDIN}>LinkedIn</a>
          <a target="_blank" rel="noopener noreferrer" href={GITHUB}>GitHub</a>
          <a target="_blank" rel="noopener noreferrer" href={t.nav.cvHref}>{t.nav.cv} (PDF)</a>
          <a target="_blank" rel="noopener noreferrer" href={whatsappHref(t.talk.message)}>WhatsApp {WHATSAPP_DISPLAY[lang]}</a>
          <ContactButton lang={lang} start="email">{EMAIL}</ContactButton>
        </span>
      </div>
    </footer>
  );
}

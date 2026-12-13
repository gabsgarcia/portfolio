import Image from "next/image";
import Link from "next/link";
import { liveHref, projects, type Project } from "@/content/projects";
import { CaseClip } from "./CaseClip";
import { dict, homePath, projectPath, type Lang } from "@/lib/i18n";
import { Cover } from "./Cover";

export function CaseStudy({ project, lang }: { project: Project; lang: Lang }) {
  const t = dict[lang];
  const cs = project.caseStudy!;
  const l = t.caseLabels;
  const suffix = lang === "en" ? "-en" : "";
  const media = `/cases/${project.slug}`;
  const cases = projects.filter((p) => p.caseStudy);
  const next = cases[(cases.findIndex((p) => p.slug === project.slug) + 1) % cases.length];
  const nextHref = projectPath(lang, next.slug);

  return (
    <main>
      <section className="band case-hero">
        <div className="wrap">
          <Link href={homePath(lang)} className="text-link back-link">
            <span aria-hidden="true">←</span> {t.back}
          </Link>
          <span className="tag">{project.tag[lang]}</span>
          <h1 className={project.title.length > 10 ? "case-title case-title--long" : "case-title"}>{project.title}</h1>
          <p className="case-lead">{cs.lead[lang]}</p>
          <p className="case-role">
            <strong>{l.role}:</strong> {cs.role[lang]}
          </p>
          {cs.showcase ? (
            <Image
              className="case-shot"
              src={`${media}/vitrine${suffix}.webp`}
              alt={cs.showcase.alt[lang]}
              width={2400}
              height={1500}
              sizes="(min-width: 1400px) 1300px, 92vw"
              priority
            />
          ) : (
            <div className="case-cover">
              <Cover kind={project.cover} lang={lang} />
            </div>
          )}
        </div>
      </section>

      {cs.clips && cs.clips.length > 0 && (
        <section className="band case-motion" aria-labelledby="motion">
          <div className="wrap">
            <div className="section-head">
              <h2 id="motion">{l.motion}</h2>
              <p>{l.motionLead}</p>
            </div>
            <div className={`case-clips case-clips--${clipLayout(cs.clips)}`}>
              {cs.clips.map((c) => (
                <CaseClip
                  key={c.name}
                  base={`${media}/${c.name}${c.oneVersion ? "" : suffix}`}
                  aspect={c.aspect}
                  device={c.device}
                  caption={c.caption[lang]}
                  labels={{ play: l.play, pause: l.pause }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band" aria-labelledby="problem">
        <div className="wrap two-col">
          <h2 id="problem">{l.problem}</h2>
          <div className="prose">
            {cs.problem[lang].map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--tint" aria-labelledby="solution">
        <div className="wrap two-col">
          <h2 id="solution">{l.solution}</h2>
          <div className="prose">
            {cs.solution[lang].map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="decisions">
        <div className="wrap">
          <h2 id="decisions" className="section-head">
            {l.decisions}
          </h2>
          <ul className="decision-grid">
            {cs.decisions[lang].map((d) => (
              <li key={d.name}>
                <h3>{d.name}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band contact" aria-labelledby="links">
        <div className="wrap contact-grid">
          <div>
            <h2 id="links">{l.stack}</h2>
            <p className="case-stack">{project.stack.join(", ")}</p>
          </div>
          <div className="contact-actions">
            {project.live && (
              <a target="_blank" rel="noopener noreferrer" className="btn btn--accent" href={liveHref(project, lang)}>
                {t.work.liveLink}
              </a>
            )}
            {project.code ? (
              <a target="_blank" rel="noopener noreferrer" className="btn btn--ghost-deep" href={project.code}>
                {t.work.codeLink}
              </a>
            ) : (
              <p className="contact-email">{l.codePrivate}</p>
            )}
          </div>
        </div>
        <div className="wrap case-end">
          <Link href={`${homePath(lang)}#projetos`} className="btn btn--ghost-deep">
            <span aria-hidden="true">←</span> {t.backToWork}
          </Link>
          {next.slug !== project.slug && (
            <Link href={nextHref} className="case-next">
              <span className="case-next__label">{l.next}</span>
              <span className="case-next__title">
                {next.title} <span aria-hidden="true">→</span>
              </span>
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}

/** One clip: full width. A tall clip next to a wide one: wide + narrow column. Two wide ones: side by side. */
function clipLayout(clips: { device: string }[]) {
  if (clips.length < 2) return "1";
  return clips.some((c) => c.device !== "desktop") ? "2" : "pair";
}

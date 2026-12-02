import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/CaseStudy";
import { AvailabilityBar, Footer, Header } from "@/components/Chrome";
import { getProject, projects } from "@/content/projects";
import { dict, projectPath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";

export function generateStaticParams() {
  return projects.filter((p) => p.caseStudy).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    lang: "en",
    path: projectPath("en", slug),
    altPath: projectPath("pt", slug),
    title: project.title,
    description: project.summary.en,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.caseStudy) notFound();
  return (
    <>
      <Header lang="en" otherHref={projectPath("pt", slug)} />
      <CaseStudy project={project} lang="en" />
      <Footer lang="en" />
      <AvailabilityBar
        lang="en"
        message={dict.en.talk.caseMessage(project.title)}
        subject={dict.en.talk.caseSubject(project.title)}
      />
    </>
  );
}

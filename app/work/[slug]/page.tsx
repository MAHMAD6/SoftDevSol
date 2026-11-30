import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { ProjectCard, Section, SectionHeading } from "@/components/Sections";
import { PROJECTS } from "@/lib/site";
import { ACCENT } from "@/lib/motion";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) return {};
  return { title: `${project.name} Case Study`, description: project.summary };
}

export default function ProjectPage({ params }: Props) {
  const index = PROJECTS.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <>
      <SiteNav />
      <main>
        <div className="px-5 pt-8 sm:px-8 md:px-12">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest hover:opacity-60 md:text-sm"
          >
            <ArrowLeft size={16} /> All Work
          </Link>
        </div>

        <PageHeader eyebrow={`${project.industry} · ${project.year}`} words={[project.name]} intro={project.summary} />

        <div className="px-5 sm:px-8 md:px-12">
          <Reveal>
            <div
              className={`flex aspect-[16/9] items-center justify-center rounded-2xl bg-gradient-to-br md:aspect-[21/9] ${project.gradient}`}
            >
              <span className="uppercase text-white/90" style={{ fontSize: "clamp(2.5rem, 9vw, 8rem)" }}>
                {project.name}
              </span>
            </div>
          </Reveal>

          <Reveal className="mt-10 grid grid-cols-2 gap-8 border-b border-black/10 pb-10 text-xs uppercase tracking-widest md:grid-cols-4 md:text-sm">
            <div>
              <p className="text-black/40">Client</p>
              <p className="mt-2">{project.name}</p>
            </div>
            <div>
              <p className="text-black/40">Industry</p>
              <p className="mt-2">{project.industry}</p>
            </div>
            <div>
              <p className="text-black/40">Services</p>
              <ul className="mt-2 flex flex-col gap-1">
                {project.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-black/40">Stack</p>
              <ul className="mt-2 flex flex-col gap-1">
                {project.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <section className="grid gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:gap-20 md:px-12 md:py-28">
          {[
            { label: "The Challenge", text: project.challenge },
            { label: "Our Solution", text: project.solution },
          ].map((block, i) => (
            <Reveal key={block.label} delay={i * 0.1}>
              <p className="flex items-center gap-2 text-[10px] uppercase tracking-widest sm:text-xs md:text-sm">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: ACCENT }} />
                {block.label}
              </p>
              <p className="mt-5 text-lg leading-relaxed text-black/70 md:text-xl">{block.text}</p>
            </Reveal>
          ))}
        </section>

        <Section>
          <SectionHeading eyebrow="Results" title="The impact" />
          <div className="mt-12 grid gap-8 sm:grid-cols-3 md:mt-16">
            {project.results.map((r, i) => (
              <Reveal key={r.label} delay={i * 0.08} className="border-t-2 pt-6" >
                <p className="leading-none" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: ACCENT }}>
                  {r.value}
                </p>
                <p className="mt-3 text-xs uppercase tracking-widest md:text-sm">{r.label}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="Next Project" title={next.name} />
          <div className="mt-12 max-w-2xl md:mt-16">
            <ProjectCard project={next} index={0} />
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}

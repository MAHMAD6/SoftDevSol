import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";

export type LegalSection = { heading: string; body: string[] };

export default function LegalPage({
  words,
  updated,
  intro,
  sections,
}: {
  words: string[];
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <main>
        <PageHeader eyebrow={`Last updated ${updated}`} words={words} intro={intro} />
        <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-24">
          {sections.map((s, i) => (
            <section key={s.heading} className={i === 0 ? "" : "mt-12"}>
              <h2 className="text-lg uppercase tracking-wide md:text-xl">
                {String(i + 1).padStart(2, "0")}. {s.heading}
              </h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 text-base font-normal leading-relaxed text-black/75">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}

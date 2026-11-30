import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import Reveal from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Sections";
import { POSTS, formatDate } from "@/lib/posts";
import { ACCENT } from "@/lib/motion";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date },
  };
}

/** Split a title into 2–3 balanced lines for the hero heading. */
function splitTitle(title: string) {
  const words = title.split(" ");
  const lines = words.length > 6 ? 3 : 2;
  const per = Math.ceil(words.length / lines);
  return Array.from({ length: lines }, (_, i) => words.slice(i * per, (i + 1) * per).join(" ")).filter(Boolean);
}

export default function PostPage({ params }: Props) {
  const post = POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();
  const more = POSTS.filter((p) => p.slug !== post.slug);

  return (
    <>
      <main>
        <PageHeader
          eyebrow={`${post.category} · ${formatDate(post.date)} · ${post.readTime}`}
          words={splitTitle(post.title)}
          intro={post.excerpt}
          back={{ href: "/insights", label: "All Insights" }}
          compact
        />

        <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-24">
          {post.body.map((block, i) => (
            <Reveal key={i}>
              {block.type === "h2" && (
                <h2 className="mt-12 text-xl uppercase tracking-wide md:text-2xl">{block.text}</h2>
              )}
              {block.type === "p" && (
                <p className="mt-5 text-base font-normal leading-relaxed text-black/75 md:text-lg">{block.text}</p>
              )}
              {block.type === "ul" && (
                <ul className="mt-5 flex flex-col gap-3">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3 text-base font-normal leading-relaxed text-black/75 md:text-lg">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </article>

        <Section>
          <SectionHeading eyebrow="Keep Reading" title="More insights" action={{ label: "All Insights", href: "/insights" }} />
          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
            {more.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i} />
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}

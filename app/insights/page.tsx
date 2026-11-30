import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import { Section } from "@/components/Sections";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Insights",
  description: "Articles from the SoftDevSol team on product, engineering, design and AI.",
};

export default function InsightsPage() {
  return (
    <>
      <main>
        <PageHeader
          eyebrow="Insights"
          words={["Notes From", "The Studio"]}
          intro="Practical lessons on building products, choosing technology and shipping software that lasts."
        />
        <Section>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {POSTS.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}

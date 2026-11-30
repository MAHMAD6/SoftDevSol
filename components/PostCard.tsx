import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { formatDate, type Post } from "@/lib/posts";
import { ACCENT } from "@/lib/motion";

export default function PostCard({ post, index }: { post: Post; index: number }) {
  return (
    <Reveal delay={(index % 3) * 0.08}>
      <Link
        href={`/insights/${post.slug}`}
        className="group flex h-full flex-col justify-between rounded-2xl border border-black/10 p-6 transition-colors hover:border-black/30 md:p-8"
      >
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest sm:text-xs">
            <span style={{ color: ACCENT }}>{post.category}</span>
            <span className="text-black/50">{post.readTime}</span>
          </div>
          <h3 className="mt-6 text-xl uppercase leading-tight tracking-wide md:text-2xl">{post.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-black/60 md:text-base">{post.excerpt}</p>
        </div>
        <div className="mt-8 flex items-center justify-between text-xs uppercase tracking-widest text-black/50">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <ArrowUpRight
            size={18}
            className="text-black transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
      </Link>
    </Reveal>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import { ACCENT } from "@/lib/motion";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="flex flex-1 flex-col justify-center px-5 pb-20 uppercase sm:px-8 md:px-12">
        <p className="text-xs tracking-widest" style={{ color: ACCENT }}>
          Error 404
        </p>
        <h1 className="mt-4 leading-[0.88]" style={{ fontSize: "clamp(3rem, 14vw, 12rem)" }}>
          Page
          <br />
          Not Found
        </h1>
        <Link
          href="/"
          className="group mt-10 flex w-fit items-center gap-1 text-lg tracking-wide md:text-2xl"
          style={{ color: ACCENT }}
        >
          Back Home
          <ArrowUpRight size={22} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </main>
    </div>
  );
}

import { ACCENT } from "@/lib/motion";

export default function Logo({ withText = true }: { withText?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2"
        style={{ borderColor: ACCENT }}
      >
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: ACCENT }} />
      </span>
      {withText && <span className="text-sm font-semibold uppercase tracking-widest">SoftDevSol</span>}
    </span>
  );
}

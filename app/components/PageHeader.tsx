import { CheckCircle2 } from "lucide-react";

type Props = { eyebrow?: string; title: string; lead?: string; points?: string[]; children?: React.ReactNode };

/** Shared inner-page header: neutral background, one H1, optional key points. */
export default function PageHeader({ eyebrow, title, lead, points, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0f384e] via-[#154c69] to-[#1e6488] pb-16 pt-32 text-white md:pb-20 md:pt-40">
      <div className="container-narrow">
        <div className="max-w-3xl">
          {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#e6cf8b]">{eyebrow}</p>}
          <h1 className="mb-4 text-3xl font-bold leading-tight text-white md:text-5xl">{title}</h1>
          {lead && <p className="text-lg leading-relaxed text-white/85">{lead}</p>}
          {points?.length ? (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex gap-2 text-sm text-white/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d8be74]" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {children}
        </div>
      </div>
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full text-background md:h-10"
      >
        <path d="M0,0 Q720,48 1440,0 L1440,48 L0,48 Z" fill="currentColor" />
      </svg>
    </section>
  );
}

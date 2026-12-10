import { CheckCircle2 } from "lucide-react";

type Props = { eyebrow?: string; title: string; lead?: string; points?: string[]; children?: React.ReactNode };

/** Shared inner-page header: neutral background, one H1, optional key points. */
export default function PageHeader({ eyebrow, title, lead, points, children }: Props) {
  return (
    <section className="border-b border-border bg-muted/50 pb-12 pt-28 md:pb-16 md:pt-36">
      <div className="container-narrow">
        <div className="max-w-3xl">
          {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>}
          <h1 className="mb-4 text-3xl font-bold leading-tight text-foreground md:text-5xl">{title}</h1>
          {lead && <p className="text-lg leading-relaxed text-muted-foreground">{lead}</p>}
          {points?.length ? (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex gap-2 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}

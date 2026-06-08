import { trustedBy } from "@/lib/content"

export function TrustedBy() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <p className="text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Trusted by teams worldwide
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {trustedBy.map((name) => (
            <span
              key={name}
              className="text-lg font-semibold tracking-tight text-foreground/40 transition hover:text-foreground/70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

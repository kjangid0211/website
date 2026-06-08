import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const points = [
  "Strong foothold across the US, Canada, UK, Middle East, Africa, and Asia Pacific",
  "Versatile experience and prodigious skills in software development",
  "Committed to driving business value across every industry vertical",
]

export function AboutPreview() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div className="relative">
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/elearning.png"
              alt="An interactive learning management system built by West Elinor"
              width={680}
              height={520}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -right-4 -top-4 hidden rounded-xl bg-primary px-6 py-4 text-primary-foreground shadow-lg sm:block">
            <p className="text-2xl font-bold">12+</p>
            <p className="text-xs text-primary-foreground/80">Years in industry</p>
          </div>
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">About West Elinor</span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            We help companies leverage their performance
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            We are committed to driving business value across all industry verticals. We are proud to be part of a craft
            that improves execution, empowers change, and helps move humanity ahead toward a superior life.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-foreground">
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-8">
            <Link href="/about">
              Learn More About Us
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const highlights = ["12+ years of delivery", "Global client base", "End-to-end engineering"]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <Image
        src="/hero-bg.png"
        alt=""
        fill
        priority
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/80 to-primary" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-accent">
            IT Solutions &amp; eLearning Development
          </span>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Engineering software that moves business forward.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/80">
            West Elinor Technologies delivers software, web and mobile applications, eLearning, and digital marketing
            solutions to organizations of every size across the globe.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                Start a Project
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm text-primary-foreground/90">
                <CheckCircle2 className="size-4 text-accent" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden lg:block">
          <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <Image
              src="/team-collab.png"
              alt="West Elinor software development team collaborating in the office"
              width={720}
              height={540}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 rounded-xl border border-white/10 bg-background/95 p-5 text-foreground shadow-xl backdrop-blur">
            <p className="text-3xl font-bold text-primary">200+</p>
            <p className="text-sm text-muted-foreground">Clients across the globe</p>
          </div>
        </div>
      </div>
    </section>
  )
}

import type { Metadata } from "next"
import Image from "next/image"
import { Target, Eye, HeartHandshake, Globe2 } from "lucide-react"
import { PageHero, CtaBanner } from "@/components/cta-banner"
import { StatsCounter } from "@/components/home/stats-counter"
import { SectionHeading } from "@/components/section-heading"

export const metadata: Metadata = {
  title: "About | West Elinor Technologies",
  description:
    "Learn how West Elinor Technologies helps organizations worldwide flourish through versatile software development expertise and digital solutions.",
}

const values = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To accelerate business productivity and profitability, helping organizations flourish in today's fast-pacing world.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "To be a globally respected craft that improves execution, empowers change, and moves humanity toward a superior life.",
  },
  {
    icon: HeartHandshake,
    title: "Our Approach",
    text: "We deliver quality, efficiency, and sensitivity in the most cost-effective way, defining our service standards.",
  },
  {
    icon: Globe2,
    title: "Our Reach",
    text: "Clients drawn from the US, UK, Canada, Australia, Germany, Singapore, and India across various industry verticals.",
  },
]

const regions = ["United States", "United Kingdom", "Canada", "Australia", "Germany", "Singapore", "India", "Middle East"]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Versatile experience. Prodigious skills. Global impact."
        description="West Elinor aims to accelerate your business productivity and profitability, helping organizations flourish in today's fast-pacing world."
      />

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/team-collab.png"
              alt="The West Elinor Technologies team at work"
              width={680}
              height={520}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Who We Are</span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              A craft that improves execution and empowers change
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We deliver solutions that help companies leverage their performance. Our company has a very strong
              foothold and customer base in geographies like the United States, Canada, Middle East, Africa, the United
              Kingdom, and Asia Pacific.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Our team has versatile experience and prodigious skills in the area of software development. We create
              digital solutions for international corporations, small businesses, and many other organizations.
            </p>
          </div>
        </div>
      </section>

      <StatsCounter />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <SectionHeading
            eyebrow="Why Us"
            title="What sets West Elinor apart"
            description="We combine deep technical expertise with a genuine commitment to the success of every client we serve."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-card p-7">
                <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
                  <v.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Serving clients around the world</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Today, we represent various industrial verticals across continents.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {regions.map((region) => (
              <span
                key={region}
                className="rounded-full border border-border bg-card px-5 py-2 text-sm font-medium text-foreground"
              >
                {region}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}

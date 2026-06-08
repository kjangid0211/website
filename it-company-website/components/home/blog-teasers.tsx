import { ArrowUpRight } from "lucide-react"
import { blogs } from "@/lib/content"
import { SectionHeading } from "@/components/section-heading"

export function BlogTeasers() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          eyebrow="Our Blogs"
          title="Insights from our team"
          description="Stay ahead with perspectives on technology, eLearning, and the trends shaping how organizations operate."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {blogs.map((post) => (
            <article
              key={post.title}
              className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="inline-flex w-fit rounded-full bg-secondary px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
                {post.tag}
              </span>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">{post.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Read more
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

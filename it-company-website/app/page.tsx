import { Hero } from "@/components/home/hero"
import { TrustedBy } from "@/components/home/trusted-by"
import { AboutPreview } from "@/components/home/about-preview"
import { SolutionsGrid } from "@/components/home/solutions-grid"
import { StatsCounter } from "@/components/home/stats-counter"
import { Testimonials } from "@/components/home/testimonials"
import { BlogTeasers } from "@/components/home/blog-teasers"
import { CtaBanner } from "@/components/cta-banner"

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <AboutPreview />
      <SolutionsGrid />
      <StatsCounter />
      <Testimonials />
      <BlogTeasers />
      <CtaBanner />
    </>
  )
}
